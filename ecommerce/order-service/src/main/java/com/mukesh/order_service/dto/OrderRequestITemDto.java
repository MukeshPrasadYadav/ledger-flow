package com.mukesh.order_service.dto;

public record OrderRequestITemDto(
        Long id,
        Long productId,
        Integer quantity
) {
}
