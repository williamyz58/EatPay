package com.eatpay.application;

import com.eatpay.application.daosInterface.CategoryDAO;
import com.eatpay.application.daosInterface.OrderDAO;
import com.eatpay.application.daosInterface.RestaurantDAO;
import com.eatpay.application.daosInterface.UserDAO;
import com.eatpay.application.dtos.OrderDTO;
import com.eatpay.application.dtos.PlateOrderDTO;
import com.eatpay.domain.Order;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderController {
	private UserDAO userDAO;
	private RestaurantDAO restaurantDAO;
	private CategoryDAO categoryDAO;
	private OrderDAO orderDAO;


	public OrderController(UserDAO userDAO, RestaurantDAO restaurantDAO, CategoryDAO categoryDAO, OrderDAO orderDAO) {
		this.userDAO = userDAO;
		this.restaurantDAO = restaurantDAO;
		this.categoryDAO = categoryDAO;
		this.orderDAO = orderDAO;
	}

	public boolean createOrder(OrderDTO orderDTO) {
		try {
			orderDAO.createOrder(new Order(orderDTO));
			for (PlateOrderDTO plate: orderDTO.getPlates()){//guardamos cada plato pedido
				orderDAO.insertPlateOrder(new Order(orderDTO),plate.getId(),plate.getQty(),plate.getPlate().getPrice());
			}
			return true;
		}catch (Exception e){
 			throw new RuntimeException("error creating order: "+ e);
 		}

	}

    public List<OrderDTO> getAllOrderByUserId(String userId) {
		return orderDAO.getAllOrdersByUserId(userId);
    }

	public List<OrderDTO> getAllOrderByUserIdAndRestaurant(String userId, String restaurantId) {
		return orderDAO.getAllOrderByUserIdAndRestaurant(userId,restaurantId);
	}

	public List<OrderDTO> getAllOrderOfTable(String tableId, String restaurantId) {
		return orderDAO.getAllOrderOfTable(tableId,restaurantId);
	}

	public List<OrderDTO> getAllNewOrdersByRestaurant(String restaurantId) {
		return orderDAO.getAllNewOrdersByRestaurant(restaurantId);
	}
}
