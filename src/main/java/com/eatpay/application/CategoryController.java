package com.eatpay.application;

import com.eatpay.application.daosInterface.CategoryDAO;
import com.eatpay.application.daosInterface.RestaurantDAO;
import com.eatpay.application.daosInterface.UserDAO;
import com.eatpay.application.dtos.CategoryDTO;
import com.eatpay.domain.Category;
import org.springframework.stereotype.Service;

@Service
public class CategoryController {
	private UserDAO userDAO;
	private RestaurantDAO restaurantDAO;
	private CategoryDAO categoryDAO;


	public CategoryController(UserDAO userDAO, RestaurantDAO restaurantDAO,CategoryDAO categoryDAO) {
		this.userDAO=userDAO;
		this.restaurantDAO=restaurantDAO;
		this.categoryDAO=categoryDAO;
	}

	public void createCategory(CategoryDTO categoryDTO) {
		categoryDAO.createCategory(new Category(categoryDTO));
	}


}
