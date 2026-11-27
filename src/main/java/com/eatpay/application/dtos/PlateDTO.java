package com.eatpay.application.dtos;

import com.eatpay.domain.Plate;

public class PlateDTO {
    private String id;
    private String name;
    private String description;
    private String price;
    private String discount;
    private String category_id;
    private String menu_id;
    private String restaurant_id;

    public PlateDTO() {
    }

    public PlateDTO(Plate plate) {
        this.id=plate.getId();
        this.name= plate.getName();
        this.description= plate.getDescription();
        this.price= plate.getPrice();
        this.discount=plate.getDiscount();
        this.category_id=plate.getCategory_id();
        this.menu_id= plate.getMenu_id();
        this.restaurant_id= plate.getRestaurant_id();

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

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public String getDiscount() {
        return discount;
    }

    public void setDiscount(String discount) {
        this.discount = discount;
    }

    public String getCategory_id() {
        return category_id;
    }

    public void setCategory_id(String category_id) {
        this.category_id = category_id;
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
