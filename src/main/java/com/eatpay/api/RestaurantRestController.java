package com.eatpay.api;

import com.eatpay.application.RestaurantController;
import com.eatpay.application.dtos.RestaurantDTO;
import com.eatpay.application.dtos.UserDTO;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RequestMapping("/restaurant")
@RestController
public class RestaurantRestController {
   private RestaurantController restaurantController;

   public RestaurantRestController(RestaurantController restaurantController) {
       this.restaurantController=restaurantController;
   }

    @PostMapping("")
    public void createRestaurant(@RequestBody RestaurantDTO restaurant) {
        restaurantController.createRestaurant(restaurant);
    }
    @PostMapping("/add-user/{restaurantId}")//añadir el user mediante el correo
    public void addUser(@RequestBody UserDTO userDTO, @PathVariable int restaurantId) {
        restaurantController.addUser(userDTO,restaurantId);
    }
    //Obtiene todos los restaurantes
    @GetMapping("/get")
    public List<RestaurantDTO> getAllRestaurants() {
        return restaurantController.getAllRestaurants();
    }
    //Obtiene el restaurante
    @GetMapping("/get/{restaurantId}")
    public RestaurantDTO getRestaurant(@PathVariable int restaurantId) {
        return restaurantController.getRestaurantById(restaurantId);
    }
    //Obtiene el restaurante dado un usuario
    @GetMapping("/get-from-user/{userId}")
    public RestaurantDTO getRestaurantFromUserId(@PathVariable int userId) {
        return restaurantController.getRestaurantFromUserId(userId);
    }


}
