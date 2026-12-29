package com.ledgerflow.user_service.dto;

import com.ledgerflow.user_service.entity.User;

import java.util.List;
import java.util.UUID;

public record UserDetails(
        UUID id,
        String firstName,
        String middleName,
        String lastName,
        String email,
        String phone

) {

    public static UserDetails from(User user){
        return new UserDetails(
                user.getId(),
                user.getFirstName(),
                user.getMiddleName(),
                user.getLastName(),
                user.getEmail(),
                user.getPhone()
        );

    }
}
