package com.ledgerflow.user_service.controller;


import com.ledgerflow.user_service.dto.LoginResponseDto;
import com.ledgerflow.user_service.dto.LoginUserDto;
import com.ledgerflow.user_service.dto.RegisterUserDto;
import com.ledgerflow.user_service.dto.UserDetails;
import com.ledgerflow.user_service.service.UserService;
import com.ledgerflow.user_service.utils.CookieUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/user")
@Slf4j
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<Boolean> registerUser(@Valid @RequestBody RegisterUserDto registerUserDto){
       boolean res = userService.registerUser(registerUserDto);
        return ResponseEntity.ok(res);
    }

    @PostMapping("/login")
    public ResponseEntity<Void> signIn(@Valid @RequestBody LoginUserDto loginUserDto){
        LoginResponseDto response = userService.loginUser(loginUserDto);
        log.info("response from login: {}",response);

        return  ResponseEntity.ok()
                .header(
                        HttpHeaders.SET_COOKIE,
                        CookieUtils.createAccessTokenCookie(response.accessToken()).toString()

                )
                .header(
                        HttpHeaders.SET_COOKIE,
                        CookieUtils.createRefreshTokenCookie(response.refreshToken()).toString()
                )
                .body(null);

    }

    @GetMapping("/get/me")
    public ResponseEntity<UserDetails> getMe(){

        return  ResponseEntity.ok(userService.getMe());
    }

    @PostMapping("/signout")
    public  ResponseEntity<Void> signOut(HttpServletRequest request, HttpServletResponse response){
        userService.signOut();
        return  ResponseEntity.ok(null) ;
    }


}
