package com.ledgerflow.common_library.Exceptions.auth;

public class UserNotFoundException extends RuntimeException{
    public UserNotFoundException(String message){
        super(message);
    }
}
