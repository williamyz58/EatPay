package com.eatpay.domain;

import com.eatpay.application.dtos.PlateDTO;

public class Plate {
    private String id;
    private String name;
    private String description;
    private String price;
    private String discount;
    private String category_id;
    private String menu_id;
    private String restaurant_id;


    public Plate(PlateDTO plateDTO) {
        this.id=plateDTO.getId();
        this.name=plateDTO.getName();
        this.description=plateDTO.getDescription();
        this.price=plateDTO.getPrice();
        this.discount=plateDTO.getDiscount();
        this.category_id=plateDTO.getCategory_id();
        this.menu_id=plateDTO.getMenu_id();
        this.restaurant_id=plateDTO.getRestaurant_id();
    }

    public Plate(PlateDTO plateDTO, String menu_id, String category_id) {
        this.id=plateDTO.getId();
        this.name=plateDTO.getName();
        this.description=plateDTO.getDescription();
        this.price=plateDTO.getPrice();
        this.discount=plateDTO.getDiscount();
        this.category_id=category_id;
        this.menu_id=menu_id;
        this.restaurant_id=plateDTO.getRestaurant_id();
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
