package com.mukesh.order_service.clients;


import com.mukesh.order_service.dto.OrderRequestDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;

@FeignClient(name = "inventory-service",path = "/inventory")
public interface InventoryFeignClient {

    @GetMapping("/products/helloProduct")
    String helloProduct();

    @PutMapping("/products/reduceProduct")
    double reduceStock(OrderRequestDTO orderRequestDTO);
}
