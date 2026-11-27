package com.eatpay.persistence;

import com.eatpay.application.dtos.TableDTO;
import com.eatpay.domain.Table;
import org.simpleflatmapper.jdbc.spring.JdbcTemplateMapperFactory;
import org.simpleflatmapper.jdbc.spring.ResultSetExtractorImpl;
import org.simpleflatmapper.jdbc.spring.RowMapperImpl;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class TableDAO implements com.eatpay.application.daosInterface.TableDAO {

    private JdbcTemplate jdbcTemplate;

    RowMapperImpl<TableDTO> tableRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newRowMapper(TableDTO.class);
    ResultSetExtractorImpl<TableDTO> tablesRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newResultSetExtractor(TableDTO.class);

    public TableDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    @Override
    public void createTable(Table table) {
        final var insertUser="INSERT INTO `table`(number_table,capacity,capacity_occupied,state,restaurant_id) VALUES(?,?,?,?,?)";
        this.jdbcTemplate.update(insertUser,table.getNumber_table(),table.getCapacity(),table.getCapacity_occupied(),table.getState(),table.getRestaurant_id());
    }

    @Override
    public void addUserToTable(String table, int capacityOccupied, String state) {
        final var updateSql = "UPDATE `table` SET capacity_occupied=?,state=? WHERE id=?";
        jdbcTemplate.update(updateSql, capacityOccupied,state, table);
    }

    @Override
    public TableDTO getTableByNumber(String tableNumber,String restaurantId) {
        final var getSql = "SELECT * FROM `table` WHERE number_table=? AND restaurant_id=?";
        return jdbcTemplate.queryForObject(getSql, tableRowMapper,tableNumber,restaurantId);
    }


    @Override
    public TableDTO getTableById(String tableId) {

        final var getSql = "SELECT * FROM `table` WHERE id=?";
        return jdbcTemplate.queryForObject(getSql, tableRowMapper,tableId);
    }



    @Override
    public void setCapacityOcuppiedAndState(String tableId, int capacityOccupied, String state) {
        final var updateSql = "UPDATE `table` SET capacity_occupied=?,state=? WHERE id=?";
        jdbcTemplate.update(updateSql, capacityOccupied,state, tableId);
    }

    @Override
    public void setCapacityOcuppied(String tableId, int capacityOccupied) {
        final var updateSql = "UPDATE `table` SET capacity_occupied=? WHERE id=?";
        jdbcTemplate.update(updateSql, capacityOccupied, tableId);
    }

    @Override
    public List<TableDTO> getAllRestaurantTablesByState(String restaurantId,String state) {
        final var getSql = "SELECT * FROM `table` WHERE restaurant_id=? AND state=?";
        return jdbcTemplate.query(getSql, tablesRowMapper,restaurantId,state);    }
}
