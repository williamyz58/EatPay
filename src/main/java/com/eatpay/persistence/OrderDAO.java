package com.eatpay.persistence;

import com.eatpay.application.dtos.OrderDTO;
import com.eatpay.domain.Order;
import org.simpleflatmapper.jdbc.spring.JdbcTemplateMapperFactory;
import org.simpleflatmapper.jdbc.spring.ResultSetExtractorImpl;
import org.simpleflatmapper.jdbc.spring.RowMapperImpl;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.Calendar;
import java.util.List;

@Repository
public class OrderDAO implements com.eatpay.application.daosInterface.OrderDAO {
    private JdbcTemplate jdbcTemplate;
    RowMapperImpl<OrderDTO> orderRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newRowMapper(OrderDTO.class);

    ResultSetExtractorImpl<OrderDTO> ordersRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newResultSetExtractor(OrderDTO.class);

    public OrderDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void createOrder(Order order) {
        final var insertOrder="INSERT INTO `order`(id,price, table_id, restaurant_id, user_id,state,date) VALUES(?,?,?,?,?,?,?)";
        java.sql.Timestamp ourJavaDateObject = new java.sql.Timestamp(Calendar.getInstance().getTime().getTime());
        this.jdbcTemplate.update(insertOrder,order.getId(),order.getPrice(),order.getTable().getId(),order.getRestaurant().getId(),order.getUser().getId(),order.getState(),String.valueOf(ourJavaDateObject));

    }

    @Override
    public void insertPlateOrder(Order order, String plate_id, String qty, String price) {
        final var insertOrderPlates="INSERT INTO plate_order (order_id,table_id,restaurant_id, user_id,plate_id,state,qty,item_price) VALUES(?,?,?,?,?,?,?,?)";
        this.jdbcTemplate.update(insertOrderPlates,order.getId(),order.getTable().getId(),order.getRestaurant().getId(),order.getUser().getId(),plate_id,"NEW",qty,price);
    }

    @Override
    public List<OrderDTO> getAllOrdersByUserId(String userId) {
        final var getSql = "SELECT * FROM `order` WHERE user_id=?";
        return jdbcTemplate.query(getSql, ordersRowMapper,userId);

    }

    @Override
    public List<OrderDTO> getAllOrderByUserIdAndRestaurant(String userId, String restaurantId) {
        final var getSql = "SELECT * FROM `order` WHERE user_id=? AND restaurant_id=? AND state=?";
        return jdbcTemplate.query(getSql, ordersRowMapper,userId,restaurantId,"NEW");
    }

    @Override
    public List<OrderDTO> getAllOrderOfTable(String tableId, String restaurantId) {
        final var getSql = "SELECT * FROM `order` WHERE table_id=? AND restaurant_id=? AND state=?";
        return jdbcTemplate.query(getSql, ordersRowMapper,tableId,restaurantId,"NEW");
    }

    @Override
    public void changeOrderState(String id, String state) {
        final var updateSql = "UPDATE `order` SET state=? WHERE id=?";
        jdbcTemplate.update(updateSql, state,id);
    }

    @Override
    public List<OrderDTO> getAllNewOrdersByRestaurant(String restaurantId) {
        final var getSql = "SELECT * FROM `order` WHERE  restaurant_id=? AND state=?";
        return jdbcTemplate.query(getSql, ordersRowMapper,restaurantId,"NEW");
    }


}
