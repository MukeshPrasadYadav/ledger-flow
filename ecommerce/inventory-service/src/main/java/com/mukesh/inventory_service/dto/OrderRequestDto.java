package com.mukesh.inventory_service.dto;

import java.util.List;

public record OrderRequestDto(
        List<OrdeRequestItemDto> orders
) {
}
