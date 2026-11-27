package com.eatpay.domain;

import com.eatpay.application.dtos.TableDTO;

public class Table {
    private String id;
    private String number_table;
    private int capacity;
    private int capacity_occupied;
    private String state;
    private String restaurant_id;

    public Table(TableDTO tableDTO) {
        this.id=tableDTO.getId();
        this.number_table=tableDTO.getNumber_table();
        this.capacity=tableDTO.getCapacity();
        this.capacity_occupied=tableDTO.getCapacity_occupied();
        this.state=tableDTO.getState();
        this.restaurant_id=tableDTO.getRestaurant_id();

    }

    public Table() {
    }

    public Table(String id, String number_table, int capacity, int capacity_occupied, String state, String restaurant_id) {
        this.id = id;
        this.number_table = number_table;
        this.capacity = capacity;
        this.capacity_occupied = capacity_occupied;
        this.state = state;
        this.restaurant_id = restaurant_id;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNumber_table() {
        return number_table;
    }

    public void setNumber_table(String number_table) {
        this.number_table = number_table;
    }

    public int getCapacity() {
        return capacity;
    }

    public void setCapacity(int capacity) {
        this.capacity = capacity;
    }

    public int getCapacity_occupied() {
        return capacity_occupied;
    }

    public void setCapacity_occupied(int capacity_occupied) {
        this.capacity_occupied = capacity_occupied;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getRestaurant_id() {
        return restaurant_id;
    }

    public void setRestaurant_id(String restaurant_id) {
        this.restaurant_id = restaurant_id;
    }
}
