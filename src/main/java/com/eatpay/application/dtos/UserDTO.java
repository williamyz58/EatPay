package com.eatpay.application.dtos;

import com.eatpay.domain.User;


public class UserDTO {
	protected String id;
	protected String name;
	protected String email;
	protected String phone;
	private String table_id;
	private String restaurant_id;
	protected int type;


	public UserDTO() {

	}

	public UserDTO(User user) {
		this.id=user.getId();
		this.name=user.getName();
		this.email=user.getEmail();
		this.phone=user.getPhone();
		this.table_id=user.getTable_id();
		this.restaurant_id=user.getRestaurant_id();
		this.type=user.getType();
	}
/*
	public UserDTO(UserDTO user, String restaurantId, String tableId) {
		this.id=user.getId();
		this.name=user.getName();
		this.email=user.getEmail();
		this.phone=user.getPhone();
		this.table_id=tableId;
		this.restaurant_id=restaurantId;
		this.type=user.getType();
	}

 */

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

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getTable_id() {
		return table_id;
	}

	public void setTable_id(String table_id) {
		this.table_id = table_id;
	}

	public String getRestaurant_id() {
		return restaurant_id;
	}

	public void setRestaurant_id(String restaurant_id) {
		this.restaurant_id = restaurant_id;
	}

	public int getType() {
		return type;
	}

	public void setType(int type) {
		this.type = type;
	}



}
