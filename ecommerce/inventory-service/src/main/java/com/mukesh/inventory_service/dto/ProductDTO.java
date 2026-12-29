package com.mukesh.inventory_service.dto;

public record ProductDTO(
        Long id,
        String name,
        Double price,
        Integer stock
) {
}
