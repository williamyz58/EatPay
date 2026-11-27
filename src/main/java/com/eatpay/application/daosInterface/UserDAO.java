package com.eatpay.application.daosInterface;


import com.eatpay.application.dtos.UserDTO;
import com.eatpay.domain.User;


public interface UserDAO {

    public UserDTO createUser(User user);

    UserDTO addUserToTable(String userId, String restaurantId, String tableId);

    UserDTO getUserById(int userId);

    UserDTO getUserByEmail(String email);

    void changeUserType(String id);

    void setTableAndRestaurantToNull(String userId);
}
