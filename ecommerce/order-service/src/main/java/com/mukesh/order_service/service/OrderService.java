package com.mukesh.order_service.service;


import com.mukesh.order_service.clients.InventoryFeignClient;
import com.mukesh.order_service.dto.OrderRequestDTO;
import com.mukesh.order_service.dto.OrderRequestITemDto;
import com.mukesh.order_service.entity.OrderItem;
import com.mukesh.order_service.entity.Orders;
import com.mukesh.order_service.repository.OrderRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final InventoryFeignClient inventoryFeignClient;


    public List<OrderRequestDTO> getAllRequest(){
        log.info("Fetching all orders ");
        List<Orders> orders = orderRepository.findAll();
        return orders.stream().map(order ->
                new OrderRequestDTO(
                        order.getId(),
                        order.getItems().stream().map(item -> new OrderRequestITemDto(item.getId(),item.getProductId(),item.getQuantity())).toList(),
                        order.getTotalPrice())).toList();

    }

    public OrderRequestDTO getOrderById(Long id){
        log.info("Fetching order with id :  "+id);
        Orders order = orderRepository.findById(id).orElseThrow(()-> new RuntimeException("No order found"));
        return new OrderRequestDTO(
                order.getId(),
                order.getItems().stream().map(item -> new OrderRequestITemDto(item.getId(),item.getProductId(),item.getQuantity())).toList(),
                order.getTotalPrice()
        );
    }

    public double createOrder(OrderRequestDTO request){
        return inventoryFeignClient.reduceStock(request);
    }
}
