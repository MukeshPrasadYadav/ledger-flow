package com.ledgerflow.user_service.service;

import com.ledgerflow.common_library.Exceptions.auth.UserAlreadyExistsException;
import com.ledgerflow.common_library.Exceptions.auth.UserNotFoundException;
import com.ledgerflow.user_service.dto.LoginResponseDto;
import com.ledgerflow.user_service.dto.LoginUserDto;
import com.ledgerflow.user_service.dto.RegisterUserDto;
import com.ledgerflow.user_service.dto.UserDetails;
import com.ledgerflow.user_service.entity.User;

import com.ledgerflow.user_service.repository.UserRepository;
import com.ledgerflow.user_service.security.JwtService;
import jakarta.ws.rs.BadRequestException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;



@Service
@Slf4j
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Override
    @Transactional
    public boolean registerUser(RegisterUserDto registerUserDto) {
        String email = registerUserDto.email();
        String phone = registerUserDto.phone();

        if(userRepository.existsBYEmail(email)){
            throw  new UserAlreadyExistsException("User already exists with the email: "+email);
        }
        if(userRepository.existsByPhone(phone)){
            throw new UserAlreadyExistsException("User already exists with the phone: "+phone);
        }

        User user = User.builder()
                .firstName(registerUserDto.firstName())
                .lastName(registerUserDto.lastName())
                .middleName(registerUserDto.middleName())
                .email(email)
                .phone(phone)
                .password(passwordEncoder.encode(registerUserDto.password()))
                .build();

        userRepository.save(user);


        return false;
    }

    @Override
    @Transactional
    public LoginResponseDto loginUser(LoginUserDto loginUserDto) {

        log.info("login log checking");

        User user = userRepository.findByEmail(loginUserDto.email())
                .orElseThrow(() -> new UserNotFoundException("No user exists with this email"));



        if(!passwordEncoder.matches(loginUserDto.password(),user.getPassword())) throw new BadRequestException("Wrong password");

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);


        return new LoginResponseDto(accessToken,refreshToken);
    }

    @Override
    public UserDetails getMe() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null
                || !authentication.isAuthenticated()
                || authentication instanceof AnonymousAuthenticationToken) {
            throw new IllegalStateException("No authenticated user found");
        }
        User user = (User) authentication.getPrincipal();
        return UserDetails.from(user);
    }

    @Override
    public Void signOut() {
        return null;
    }
}
