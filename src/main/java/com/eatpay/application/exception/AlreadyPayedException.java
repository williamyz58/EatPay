package com.eatpay.application.exception;

public class AlreadyPayedException extends RuntimeException {
	public AlreadyPayedException(String id)  {
        super("Order Plade " + id + " already payed");
    }
}
