package com.eatpay.domain;

import com.eatpay.application.dtos.OrderDTO;
import com.eatpay.application.dtos.PlateOrderDTO;

import java.util.ArrayList;
import java.util.List;

public class Order {
    private String id;
    private String price;
    private Table table;
    private Restaurant restaurant;
    private User user;
    private String state;
    private String date;
    private List<PlateOrder> plates;

    public Order(String id, String price, Table table, Restaurant restaurant, User user, String state, String date, List<PlateOrder> plates) {
        this.id = id;
        this.price = price;
        this.table = table;
        this.restaurant = restaurant;
        this.user = user;
        this.state = state;
        this.date = date;
        this.plates = plates;
    }

    public Order(OrderDTO orderDTO) {
        this.id = orderDTO.getId();
        this.price = orderDTO.getPrice();
        this.table = orderDTO.getTable();
        this.restaurant = orderDTO.getRestaurant();
        this.user = orderDTO.getUser();
        this.state = orderDTO.getState();
        this.plates = new ArrayList<PlateOrder>();
        for (PlateOrderDTO plateDTO : orderDTO.getPlates()) {

            this.plates.add(new PlateOrder(plateDTO));
        }
        this.date=orderDTO.getDate();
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

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }
}
