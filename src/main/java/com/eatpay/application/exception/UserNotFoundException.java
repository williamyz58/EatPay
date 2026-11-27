package com.eatpay.application.exception;

public class UserNotFoundException extends RuntimeException {
	public UserNotFoundException(String user)  {
        super("User " + user + " does not exist");
    }
}
