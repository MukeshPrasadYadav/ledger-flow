package com.ledgerflow.user_service.service;

import com.ledgerflow.user_service.dto.LoginResponseDto;
import com.ledgerflow.user_service.dto.LoginUserDto;
import com.ledgerflow.user_service.dto.RegisterUserDto;
import com.ledgerflow.user_service.dto.UserDetails;

public interface UserService {
    boolean registerUser(RegisterUserDto registerUserDto);

    LoginResponseDto loginUser(LoginUserDto loginUserDto);

    UserDetails getMe();
    Void signOut();
}
