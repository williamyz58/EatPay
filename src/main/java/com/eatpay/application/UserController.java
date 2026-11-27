package com.eatpay.application;

import com.eatpay.application.daosInterface.RestaurantDAO;
import com.eatpay.application.daosInterface.UserDAO;
import com.eatpay.application.dtos.RestaurantDTO;
import com.eatpay.application.dtos.UserDTO;
import com.eatpay.application.exception.RestaurantNotFoundException;
import com.eatpay.application.exception.UserNotFoundException;
import com.eatpay.domain.User;
import org.springframework.stereotype.Service;

@Service
public class UserController {
	private UserDAO userDAO;
	private RestaurantDAO restaurantDAO;


	public UserController(UserDAO userDAO, RestaurantDAO restaurantDAO) {
		this.userDAO = userDAO;
		this.restaurantDAO = restaurantDAO;
	}

	public UserDTO createUser(UserDTO user) {
		return userDAO.createUser(new User(user));


	}
	public void createRestaurantUser(UserDTO user, String restaurant) {
		createUser(user);
		restaurantDAO.createRestaurantUsers(user.getId(),restaurant);
	}

    public void addUserToRestaurant(String userId, RestaurantDTO restaurant) {
		RestaurantDTO restaurantDTO=restaurantDAO.getRestaurantByNameAndCode(restaurant.getName(),restaurant.getCode());
		if (restaurantDTO==null)throw new RestaurantNotFoundException(restaurant.getName());
		restaurantDAO.createRestaurantUsers(userId,restaurantDTO.getId());
		userDAO.changeUserType(userId);
     }

    public UserDTO getUserByEmail(String email) {
		UserDTO userDTO = userDAO.getUserByEmail(email);
		if (userDTO == null) throw new UserNotFoundException(email);
		return userDTO;
	}

    public UserDTO getUserById(String userId) {
		UserDTO userDTO = userDAO.getUserById(Integer.parseInt(userId));
		if (userDTO == null) throw new UserNotFoundException(userId);
		return userDTO;
    }
}
