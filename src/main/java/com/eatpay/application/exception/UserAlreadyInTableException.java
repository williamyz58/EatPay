package com.eatpay.application.exception;

public class UserAlreadyInTableException extends RuntimeException {
	public UserAlreadyInTableException(String user)  {
        super("User " + user + " is in a table, please go out from the table and enter the new one");
    }
}
