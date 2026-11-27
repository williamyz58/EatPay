package com.eatpay.application.daosInterface;


import com.eatpay.application.dtos.OrderDTO;
import com.eatpay.domain.Order;

import java.util.List;


public interface OrderDAO {

    public void createOrder(Order order);
    public void insertPlateOrder(Order order, String plate_id, String qty, String price);
    public List<OrderDTO> getAllOrdersByUserId(String userId);


    List<OrderDTO> getAllOrderByUserIdAndRestaurant(String userId, String restaurantId);

    List<OrderDTO> getAllOrderOfTable(String tableId, String restaurantId);

    void changeOrderState(String id, String state);


    List<OrderDTO> getAllNewOrdersByRestaurant(String restaurantId);
}
