package com.mukesh.order_service.controller;


import com.mukesh.order_service.clients.InventoryFeignClient;
import com.mukesh.order_service.dto.OrderRequestDTO;
import com.mukesh.order_service.service.OrderService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.client.ServiceInstance;
import org.springframework.cloud.client.discovery.DiscoveryClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;

import java.util.List;

@RestController
@Slf4j
@RequiredArgsConstructor
@RequestMapping("/core")
public class OderController {

    private final OrderService orderService;
    private final DiscoveryClient discoveryClient;
    private final RestClient restClient;
    private final InventoryFeignClient inventoryFeignClient;


    @GetMapping("/fetchProduct")
    public ResponseEntity<String> fetchProduct() {

        List<ServiceInstance> instances =
                discoveryClient.getInstances("inventory-service");

        if (instances.isEmpty()) {
            return ResponseEntity
                    .status(503)
                    .body("Inventory service is not available in Eureka");
        }

        ServiceInstance inventoryService = instances.getFirst();

//        String response = restClient.get()
//                .uri(inventoryService.getUri() + "/inventory/products/helloProduct")
//                .retrieve()
//                .body(String.class);

        String response = inventoryFeignClient.helloProduct();

        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<OrderRequestDTO>> getAllProduct(){
        List<OrderRequestDTO> products = orderService.getAllRequest();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderRequestDTO> getProductById(@PathVariable Long id){
        OrderRequestDTO product = orderService.getOrderById(id);
        return ResponseEntity.ok(product);

    }

    @PostMapping("/create-order")
    public double createOrder(OrderRequestDTO orderRequest){
        return orderService.createOrder(orderRequest);

    }
}
