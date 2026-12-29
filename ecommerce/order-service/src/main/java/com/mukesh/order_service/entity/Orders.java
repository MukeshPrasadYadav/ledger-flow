package com.mukesh.order_service.entity;


import com.mukesh.order_service.enums.OrderStatus;
import jakarta.persistence.*;
import lombok.*;



import java.util.List;

@Entity
@Getter
@Setter
@Table(name="orders")
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Orders {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(value = EnumType.STRING)
    @Builder.Default
    private OrderStatus orderStatus = OrderStatus.PENDING;


    private Double totalPrice;

    @OneToMany(mappedBy = "order",cascade = CascadeType.ALL,orphanRemoval = true)
    private List<OrderItem> items;

}
