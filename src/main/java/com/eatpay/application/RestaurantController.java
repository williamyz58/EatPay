package com.eatpay.application;

import com.eatpay.application.daosInterface.OrderDAO;
import com.eatpay.application.daosInterface.RestaurantDAO;
import com.eatpay.application.daosInterface.UserDAO;
import com.eatpay.application.dtos.RestaurantDTO;
import com.eatpay.application.dtos.UserDTO;
import com.eatpay.application.exception.UserNotFoundException;
import com.eatpay.domain.Restaurant;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RestaurantController {
	private UserDAO userDAO;
	private RestaurantDAO restaurantDAO;
	private OrderDAO orderDAO;


	public RestaurantController(UserDAO userDAO, RestaurantDAO restaurantDAO, OrderDAO orderDAO) {
		this.userDAO = userDAO;
		this.restaurantDAO = restaurantDAO;
		this.orderDAO = orderDAO;
	}

	public void createRestaurant(RestaurantDTO restaurantDTO) {
		restaurantDAO.createRestaurant(new Restaurant(restaurantDTO));
	}

    public void addUser(UserDTO userDTO, int restaurantId) {
		UserDTO user=userDAO.getUserByEmail(userDTO.getEmail());
		if (user==null)throw new UserNotFoundException(userDTO.getEmail());
		restaurantDAO.createRestaurantUsers(user.getId(),Integer.toString(restaurantId));
		userDAO.changeUserType(user.getId());
    }

    public List<RestaurantDTO> getAllRestaurants() {
		return restaurantDAO.getAllRestaurants();
    }

	public RestaurantDTO getRestaurantById(int restaurantId) {
		return restaurantDAO.getRestaurantById(restaurantId);
	}


	public RestaurantDTO getRestaurantFromUserId(int userId) {
		String restaurantId=restaurantDAO.getRestaurantIdFromUserId(userId);
		return restaurantDAO.getRestaurantById(Integer.parseInt(restaurantId));
	}
}
