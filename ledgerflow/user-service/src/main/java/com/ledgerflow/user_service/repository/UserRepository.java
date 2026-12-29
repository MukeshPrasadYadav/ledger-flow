package com.ledgerflow.user_service.repository;


import com.ledgerflow.user_service.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {

    @Query("SELECT COUNT(u) > 0 FROM User u WHERE LOWER(u.email) = LOWER(:email)")
    boolean existsBYEmail(@Param("email") String email);

    @Query("SELECT COUNT(u) > 0 FROM User u WHERE LOWER(u.phone) = LOWER(:phone)")
    boolean existsByPhone(@Param("phone") String phone);

    Optional<User> findByEmail(String email);
    Optional<User> findByPhone(String phone);



}
