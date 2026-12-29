package com.ledgerflow.user_service.entity;


import com.ledgerflow.user_service.enums.Role;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import lombok.*;

import java.time.Instant;
import java.util.Date;
import java.util.UUID;

@Table(name = "users")
@Entity
@RequiredArgsConstructor
@Getter
@Setter
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false,length = 50)
    private String firstName;

    private String middleName;

    @Column(nullable = false,length = 50)
    private String lastName;

    @Column(nullable = false,length = 10)
    private String phone;

    @Column(nullable = false,unique = true)
    private String email;

    @Column(nullable = false)
    private String password;


    @Column( name = "date_of_birth")
    private Date dob;

    @Builder.Default
    private boolean profileCompleted = false;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Role role = Role.USER;
}
