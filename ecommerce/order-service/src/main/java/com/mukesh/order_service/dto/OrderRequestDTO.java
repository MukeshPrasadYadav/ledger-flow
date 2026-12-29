package com.mukesh.order_service.dto;

import java.math.BigDecimal;
import java.util.List;

public record OrderRequestDTO(

        Long id,
        List<OrderRequestITemDto> items,
        Double totalPrice
) {
}
