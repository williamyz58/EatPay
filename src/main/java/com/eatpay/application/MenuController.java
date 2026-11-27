package com.eatpay.application;

import com.eatpay.application.daosInterface.CategoryDAO;
import com.eatpay.application.daosInterface.MenuDAO;
import com.eatpay.application.daosInterface.RestaurantDAO;
import com.eatpay.application.daosInterface.UserDAO;
import com.eatpay.application.dtos.MenuDTO;
import com.eatpay.domain.Menu;
import org.springframework.stereotype.Service;

@Service
public class MenuController {
	private UserDAO userDAO;
	private RestaurantDAO restaurantDAO;
	private CategoryDAO categoryDAO;
	private MenuDAO menuDAO;


	public MenuController(UserDAO userDAO, RestaurantDAO restaurantDAO, CategoryDAO categoryDAO,MenuDAO menuDAO) {
		this.userDAO=userDAO;
		this.restaurantDAO=restaurantDAO;
		this.categoryDAO=categoryDAO;
		this.menuDAO=menuDAO;
	}

	public void createMenu(MenuDTO menuDTO) {menuDAO.createMenu(new Menu((menuDTO)));
	}
}
