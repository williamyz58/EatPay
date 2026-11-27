package com.eatpay.api;

import com.eatpay.application.UserController;
import com.eatpay.application.dtos.RestaurantDTO;
import com.eatpay.application.dtos.UserDTO;
import org.springframework.web.bind.annotation.*;


@RequestMapping("/user")
@RestController
public class UserRestController {
   private UserController userController;

   public UserRestController(UserController userController) {
       this.userController=userController;
   }

    @PostMapping("")
    public UserDTO createUser(@RequestBody UserDTO user) {
       return userController.createUser(user);
   }
    @PostMapping("/restaurant")//crear usuario con string de restaurante
    public void createRestaurantUser(@RequestBody UserDTO user,String restaurant) {
        userController.createRestaurantUser(user,restaurant);
    }

    @PostMapping("/restaurant/{userId}")//añadir usuario a restaurante con el code del restaurante
    public void addUserToRestaurant(@PathVariable String userId,@RequestBody RestaurantDTO restaurant) {
        userController.addUserToRestaurant(userId,restaurant);
    }
    //Obtiene el usuario dado el email
    @PostMapping("/get/{email}")
    public UserDTO getUserByEmail(@PathVariable String email) {
        return userController.getUserByEmail(email);
    }
    //Obtiene el usuario dado su id
    @GetMapping("/get-by-id/{userId}")
    public UserDTO getUserById(@PathVariable String userId) {
        return userController.getUserById(userId);
    }




}
