package com.ledgerflow.common_library.response;

import lombok.Builder;
import org.springframework.http.HttpStatus;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;

@Builder
public record ErrorResponse(
        String message,
        HttpStatus status,
        Instant timeStamp,
        List<String> subErrors
) {
}