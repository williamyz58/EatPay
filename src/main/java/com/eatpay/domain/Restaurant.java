package com.eatpay.domain;

import com.eatpay.application.dtos.RestaurantDTO;

import java.util.List;

public class Restaurant {
    private String id;
    private String name;
    private String direction;
    private String phone;
    private String description;
    private List<Menu> menu;
    private List<User>users;
    private int code;
    private String image;

    public Restaurant(RestaurantDTO restaurantDTO) {
        this.id=restaurantDTO.getId();
        this.name= restaurantDTO.getName();
        this.direction=restaurantDTO.getDirection();
        this.phone=restaurantDTO.getPhone();
        this.description=restaurantDTO.getDescription();
        this.menu=restaurantDTO.getMenu();
        this.users=restaurantDTO.getUsers();
        this.code=restaurantDTO.getCode();
        this.image=restaurantDTO.getImage();
    }

    public Restaurant(String id, String name, String direction, String phone, String description, List<Menu> menu, List<User> users, int code) {
        this.id = id;
        this.name = name;
        this.direction = direction;
        this.phone = phone;
        this.description = description;
        this.menu = menu;
        this.users = users;
        this.code = code;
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

    public String getDirection() {
        return direction;
    }

    public void setDirection(String direction) {
        this.direction = direction;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<Menu> getMenu() {
        return menu;
    }

    public void setMenu(List<Menu> menu) {
        this.menu = menu;
    }

    public List<User> getUsers() {
        return users;
    }

    public void setUsers(List<User> users) {
        this.users = users;
    }

    public int getCode() {
        return code;
    }

    public void setCode(int code) {
        this.code = code;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }
}
