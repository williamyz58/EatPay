package com.eatpay.application.exception;

public class RestaurantNotFoundException extends RuntimeException {
	public RestaurantNotFoundException(String restaurant)  {
        super("Restaurant " + restaurant + " does not exist");
    }
}
