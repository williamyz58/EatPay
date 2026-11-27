package com.eatpay.api;

import com.eatpay.application.dtos.OrderDTO;
import com.eatpay.application.OrderController;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RequestMapping("/order")
@RestController
public class OrderRestController {
   private OrderController orderController;

   public OrderRestController(OrderController orderController) {this.orderController=orderController;}

    @PostMapping("")
    public boolean createOrder(@RequestBody OrderDTO orderDTO) {
        return orderController.createOrder(orderDTO);
    }
    //Obtiene todos los pedidos de un usuario
    @GetMapping("/get-by-user/{userId}")
    public List<OrderDTO> getAllOrderByUserId(@PathVariable String userId) {
       return orderController.getAllOrderByUserId(userId);
    }
    //Obtiene todos los pedidos de un usuario en un restaurante
    @GetMapping("/get/{userId}/{restaurantId}")
    public List<OrderDTO> getAllOrderByUserIdAndRestaurant(@PathVariable String userId,@PathVariable String restaurantId) {
        return orderController.getAllOrderByUserIdAndRestaurant(userId,restaurantId);
    }
    //Obtiene todos los pedidos de una mesa
    @GetMapping("/get-table-orders/{tableId}/{restaurantId}")
    public List<OrderDTO> getAllOrderOfTable(@PathVariable String tableId,@PathVariable String restaurantId) {
        return orderController.getAllOrderOfTable(tableId,restaurantId);
    }
/*
    @GetMapping("/get-new-orders/{restaurantId}")
    public List<OrderDTO> getAllNewOrdersByRestaurant(@PathVariable String userId) {
        return orderController.getAllOrderByUserId(userId);
    }

 */
    //Obtiene los nuevos pedidos de un restaurante
    @GetMapping("/get-new-orders/{restaurantId}")
    public List<OrderDTO> getAllNewOrdersByRestaurant(@PathVariable String restaurantId) {
        return orderController.getAllNewOrdersByRestaurant(restaurantId);
    }

}
