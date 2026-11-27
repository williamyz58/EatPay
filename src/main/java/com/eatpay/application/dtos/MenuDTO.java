package com.eatpay.application.dtos;

import com.eatpay.domain.Category;
import com.eatpay.domain.Menu;

import java.util.List;

public class MenuDTO {
    private String id;
    private String name;
    private String description;
    private String restaurant_id;
    private String state;
    private List<Category> category;

    public MenuDTO() {
    }

    public MenuDTO(Menu menu) {
        this.id = menu.getId();
        this.name = menu.getName();
        this.description = menu.getDescription();
        this.restaurant_id=menu.getRestaurant_id();
        this.state = menu.getState();
        this.category = menu.getCategory();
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
