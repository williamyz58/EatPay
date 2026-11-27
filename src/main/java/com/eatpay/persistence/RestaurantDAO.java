package com.eatpay.persistence;

import com.eatpay.application.dtos.RestaurantDTO;
import com.eatpay.domain.Restaurant;
import org.simpleflatmapper.jdbc.spring.JdbcTemplateMapperFactory;
import org.simpleflatmapper.jdbc.spring.ResultSetExtractorImpl;
import org.simpleflatmapper.jdbc.spring.RowMapperImpl;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class RestaurantDAO implements com.eatpay.application.daosInterface.RestaurantDAO {
    private JdbcTemplate jdbcTemplate;
    RowMapperImpl<RestaurantDTO> restaurantRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newRowMapper(RestaurantDTO.class);
    ResultSetExtractorImpl<RestaurantDTO> restaurantsRowMapper =
            JdbcTemplateMapperFactory
                    .newInstance()
                    .addKeys("id")
                    .newResultSetExtractor(RestaurantDTO.class);

    public RestaurantDAO(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void createRestaurant(Restaurant restaurant) {
        final var insertUser="INSERT INTO restaurant(name,direction,phone,description,code) VALUES(?,?,?,?,?)";
        this.jdbcTemplate.update(insertUser,restaurant.getName(),restaurant.getDirection(),restaurant.getPhone(),restaurant.getDescription(),restaurant.getCode());
    }

    @Override
    public void createRestaurantUsers(String userId, String restaurantId) {
        final var insertUser="INSERT INTO restaurant_user(restaurant_id,user_id) VALUES(?,?)";
        this.jdbcTemplate.update(insertUser,restaurantId,userId);
    }

    @Override
    public RestaurantDTO getRestaurantByNameAndCode(String name, int code) {
        try{
            final var getSql = "SELECT * FROM restaurant WHERE name=? AND code=?";
            return jdbcTemplate.queryForObject(getSql, restaurantRowMapper,name,code);
        }catch (Exception e) {
            return null;
        }
    }

    @Override
    public List<RestaurantDTO> getAllRestaurants() {
        final var getSql = "SELECT * FROM restaurant";
        return jdbcTemplate.query(getSql, restaurantsRowMapper);
    }

    @Override
    public RestaurantDTO getRestaurantById(int restaurantId) {
        final var getSql = "SELECT * FROM restaurant WHERE id=?";
        return jdbcTemplate.queryForObject(getSql, restaurantRowMapper,restaurantId);
    }

    @Override
    public String getRestaurantIdFromUserId(int userId) {
        final var getSql = "SELECT restaurant_id FROM restaurant_user WHERE user_id=?";
        return jdbcTemplate.queryForObject(getSql, String.class,userId);
    }


}
