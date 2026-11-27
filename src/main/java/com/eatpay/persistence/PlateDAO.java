package com.eatpay.persistence;

import com.eatpay.application.dtos.OrderPlateDTO;
import com.eatpay.application.dtos.PlateDTO;
import com.eatpay.domain.Plate;
import org.simpleflatmapper.jdbc.spring.JdbcTemplateMapperFactory;
import org.simpleflatmapper.jdbc.spring.ResultSetExtractorImpl;
import org.simpleflatmapper.jdbc.spring.RowMapperImpl;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class PlateDAO implements com.eatpay.application.daosInterface.PlateDAO {
    private JdbcTemplate jdbcTemplate;
    RowMapperImpl<PlateDTO> plateRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newRowMapper(PlateDTO.class);
    ResultSetExtractorImpl<PlateDTO> platesRowMapper = JdbcTemplateMapperFactory.newInstance().addKeys("id")
            .newResultSetExtractor(PlateDTO.class);
    ResultSetExtractorImpl<OrderPlateDTO> orderPlatesRowMapper = JdbcTemplateMapperFactory.newInstance().addKeys("id")
            .newResultSetExtractor(OrderPlateDTO.class);
    RowMapperImpl<OrderPlateDTO> orderPlateRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newRowMapper(OrderPlateDTO.class);



    public PlateDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public PlateDTO createPlate(Plate plate) {
        final var insertUser="INSERT INTO plate(name,description,price,discount,category_id,menu_id,restaurant_id) VALUES(?,?,?,?,?,?,?)";
        this.jdbcTemplate.update(insertUser,plate.getName(),plate.getDescription(),
                plate.getPrice(),plate.getDiscount(),plate.getCategory_id(),plate.getMenu_id(),plate.getRestaurant_id());
        return new PlateDTO(plate);
    }

    @Override
    public PlateDTO getPlateById(String id) {
        final var plate = "SELECT * FROM plate WHERE id=?";
        return jdbcTemplate.queryForObject(plate, plateRowMapper, id);
    }

    @Override
    public List<PlateDTO> getAllPlatesByRestaurantId(String restaurantId) {
        final var plate = "SELECT * FROM plate WHERE restaurant_id=?";
        return jdbcTemplate.query(plate, platesRowMapper, restaurantId);
    }

    @Override
    public List<OrderPlateDTO> getAllOrderPlateByOrderId(String orderId) {
        final var plate = "SELECT * FROM plate_order WHERE order_id=?  ";
        return jdbcTemplate.query(plate, orderPlatesRowMapper, orderId );
    }

    @Override
    public List<OrderPlateDTO> getAllOrderPlateByUserId(String userId, String restaurantId, String tableId) {
        final var plate = "SELECT * FROM plate_order WHERE user_id=? AND restaurant_id=? AND table_id=? AND state=?";
        return jdbcTemplate.query(plate, orderPlatesRowMapper, userId,restaurantId,tableId,"NEW");
    }

    @Override
    public List<OrderPlateDTO> getAllTableOrderPlates(  String tableId) {
        final var plate = "SELECT * FROM plate_order WHERE  table_id=? AND state=?";
        return jdbcTemplate.query(plate, orderPlatesRowMapper ,tableId,"NEW");
    }

    @Override
    public void changePayUser(String plateOrderId, String o) {
        final var updateSql = "UPDATE `plate_order` SET user_pay=? WHERE id=?";
        if (o.equals("null")) jdbcTemplate.update(updateSql, null,plateOrderId);
        else jdbcTemplate.update(updateSql, o,plateOrderId);
    }

    @Override
    public void changePlateState(String id, String state) {
        final var updateSql = "UPDATE `plate_order` SET state=? WHERE id=?";
        jdbcTemplate.update(updateSql, state,id);
    }

    @Override
    public OrderPlateDTO getOrderPlateById(String plateOrderId) {
        final var plate = "SELECT * FROM plate_order WHERE id=?";
        return jdbcTemplate.queryForObject(plate, orderPlateRowMapper, plateOrderId);
    }

    @Override
    public void setDatePayment(String id, String date) {
        final var updateSql = "UPDATE `plate_order` SET date_payment=? WHERE id=?";
        jdbcTemplate.update(updateSql, date,id);
    }

    @Override
    public String getMenuIdByRestaurantId(String restaurant_id) {
        final var getSql = "SELECT id FROM menu WHERE restaurant_id=?";
        return jdbcTemplate.queryForObject(getSql, String.class,restaurant_id);
    }

    @Override
    public String getCategoryIdByRestaurantId(String restaurant_id) {
        final var getSql = "SELECT id FROM category WHERE restaurant_id=?";
        return jdbcTemplate.queryForObject(getSql, String.class,restaurant_id);
    }

    @Override
    public PlateDTO editPlate(Plate plate) {
        final var updateSql = "UPDATE `plate` SET name=?,description=?,price=? WHERE id=?";
        jdbcTemplate.update(updateSql, plate.getName(),plate.getDescription(),plate.getPrice(),plate.getId());
        return new PlateDTO(plate);
    }
}
