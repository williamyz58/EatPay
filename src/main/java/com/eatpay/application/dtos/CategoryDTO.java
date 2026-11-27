package com.eatpay.application.dtos;

import com.eatpay.domain.Category;
import com.eatpay.domain.Plate;

import java.util.List;

public class CategoryDTO {
    private String id;
    private String name;
    private String description;
    private String menu_id;
    private String restaurant_id;
    private List<Plate>plates;

    public CategoryDTO() {
    }

    public CategoryDTO(Category category) {
        this.id=category.getId();
        this.name=category.getName();
        this.description=category.getDescription();
        this.menu_id=category.getMenu_id();
        this.restaurant_id=category.getRestaurant_id();
        this.plates=category.getPlates();


    }

    public List<Plate> getPlates() {
        return plates;
    }

    public void setPlates(List<Plate> plates) {
        this.plates = plates;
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
