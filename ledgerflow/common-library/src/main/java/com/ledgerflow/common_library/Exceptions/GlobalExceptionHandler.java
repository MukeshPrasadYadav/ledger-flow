package com.ledgerflow.common_library.Exceptions;



import com.ledgerflow.common_library.Exceptions.auth.UserAlreadyExistsException;
import com.ledgerflow.common_library.Exceptions.auth.UserNotFoundException;
import com.ledgerflow.common_library.response.ApiResponse;
import com.ledgerflow.common_library.response.ErrorResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import java.time.Instant;
import java.util.Arrays;

@ControllerAdvice
@Slf4j
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleException(Exception ex,HttpStatus status) {

        log.warn("Unhandled exception at : {}", Arrays.toString(ex.getStackTrace()));

        ErrorResponse errorResponse = ErrorResponse.builder()
                .message(ex.getMessage())
                .status(status)
                .timeStamp(Instant.now())
                .build();

        return new ResponseEntity<>(ApiResponse.error(errorResponse),HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler(UserAlreadyExistsException.class)
    public ResponseEntity<ApiResponse<Void>> handleUserAlreadyExistsException(UserAlreadyExistsException ex){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .message(ex.getMessage())
                .status(HttpStatus.CONFLICT)
                .timeStamp(Instant.now())
                .build();

        return  new ResponseEntity<>(ApiResponse.error(errorResponse),HttpStatus.CONFLICT);
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleUserNotFoundException(UserNotFoundException ex){
        ErrorResponse errorResponse = ErrorResponse.builder()
                .message(ex.getMessage())
                .status(HttpStatus.CONFLICT)
                .timeStamp(Instant.now())
                .build();

        return  new ResponseEntity<>(ApiResponse.error(errorResponse),HttpStatus.CONFLICT);
    }



}
