package com.eatpay.application.daosInterface;


import com.eatpay.application.dtos.RestaurantDTO;
import com.eatpay.domain.Restaurant;

import java.util.List;


public interface RestaurantDAO {

    public void createRestaurant(Restaurant restaurant);
    public void createRestaurantUsers(String user,String restaurant);
    RestaurantDTO getRestaurantByNameAndCode(String name, int code);
    public List<RestaurantDTO> getAllRestaurants();

    RestaurantDTO getRestaurantById(int restaurantId);

    String getRestaurantIdFromUserId(int userId);
}
