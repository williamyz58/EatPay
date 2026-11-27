package com.eatpay.domain;


import com.eatpay.application.dtos.UserDTO;

public class User {

	protected String id;
	protected String name;
	protected String email;
	protected String phone;
	private String table_id;
	private String restaurant_id;
 	protected int type;

	public User(UserDTO userDTO) {
		this.id=userDTO.getId();
		this.name=userDTO.getName();
		this.email=userDTO.getEmail();
		this.phone=userDTO.getPhone();
		this.type=userDTO.getType();
	}

	public User(String id, String name, String email, String phone, String table_id, String restaurant_id, int type) {
		this.id = id;
		this.name = name;
		this.email = email;
		this.phone = phone;
		this.table_id = table_id;
		this.restaurant_id = restaurant_id;
		this.type = type;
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

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public int getType() {
		return type;
	}

	public void setType(int type) {
		this.type = type;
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
}
