package com.eatpay.application.dtos;

import com.eatpay.domain.Restaurant;
import com.eatpay.domain.Table;
import com.eatpay.domain.User;
import com.tfg.eatpay.domain.*;

import java.util.List;
import java.util.UUID;

public class OrderDTO {
    private String id;
    private String price;
    private Table table;
    private Restaurant restaurant;
    private User user;
    private String state;
    private String date;

    private List<PlateOrderDTO> plates;

    public OrderDTO() {
        this.id = UUID.randomUUID().toString();
    }


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public Table getTable() {
        return table;
    }

    public void setTable(Table table) {
        this.table = table;
    }

    public Restaurant getRestaurant() {
        return restaurant;
    }

    public void setRestaurant(Restaurant restaurant) {
        this.restaurant = restaurant;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public List<PlateOrderDTO> getPlates() {
        return plates;
    }

    public void setPlates(List<PlateOrderDTO> plates) {
        this.plates = plates;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }
}
