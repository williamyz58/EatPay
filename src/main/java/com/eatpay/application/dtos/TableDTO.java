package com.eatpay.application.dtos;

import com.eatpay.domain.Table;

public class TableDTO {
    private String id;
    private String number_table;
    private int capacity;
    private int capacity_occupied;
    private String state;
    private String restaurant_id;

    public TableDTO() {
    }

    public TableDTO(Table table) {
        this.id=table.getId();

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
