package com.eatpay.domain;

import com.eatpay.application.dtos.MenuDTO;

import java.util.List;

public class Menu {
    private String id;
    private String name;
    private String description;
    private String restaurant_id;
    private String state;
    private List<Category> category;

    public Menu(MenuDTO menuDTO) {
        this.id=menuDTO.getId();
        this.name=menuDTO.getName();
        this.description=menuDTO.getDescription();
        this.restaurant_id=menuDTO.getRestaurant_id();
        this.state=menuDTO.getState();
        this.category=menuDTO.getCategory();
    }

    public Menu(String id, String name, String description,String restaurant_id, String state, List<Category> category) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.restaurant_id=restaurant_id;
        this.state = state;
        this.category = category;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public List<Category> getCategory() {
        return category;
    }

    public void setCategory(List<Category> category) {
        this.category = category;
    }

    public String getRestaurant_id() {
        return restaurant_id;
    }

    public void setRestaurant_id(String restaurant_id) {
        this.restaurant_id = restaurant_id;
    }

}
