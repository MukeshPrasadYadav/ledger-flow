package com.mukesh.inventory_service.dto;

public record OrdeRequestItemDto(
        Long productId,
        Integer quantity
) {
}
