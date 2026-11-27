package com.eatpay.domain;

import com.eatpay.application.dtos.CategoryDTO;

import java.util.List;

public class Category {
    private String id;
    private String name;
    private String description;
    private String menu_id;
    private String restaurant_id;
    private List<Plate>plates;

    public Category(CategoryDTO categoryDTO) {
        this.id=categoryDTO.getId();
        this.name=categoryDTO.getName();
        this.description=categoryDTO.getDescription();
        this.menu_id=categoryDTO.getMenu_id();
        this.restaurant_id=categoryDTO.getRestaurant_id();
        this.plates=categoryDTO.getPlates();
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

    public List<Plate> getPlates() {
        return plates;
    }

    public void setPlates(List<Plate> plates) {
        this.plates = plates;
    }

    public String getMenu_id() {
        return menu_id;
    }

    public void setMenu_id(String menu_id) {
        this.menu_id = menu_id;
    }

    public String getRestaurant_id() {
        return restaurant_id;
    }

    public void setRestaurant_id(String restaurant_id) {
        this.restaurant_id = restaurant_id;
    }
}
