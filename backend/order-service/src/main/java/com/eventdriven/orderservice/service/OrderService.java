package com.eventdriven.orderservice.service;

import com.eventdriven.orderservice.dto.OrderRequest;
import com.eventdriven.orderservice.entity.Order;
import com.eventdriven.orderservice.event.OrderCreatedEvent;
import com.eventdriven.orderservice.event.PaymentCompletedEvent;
import com.eventdriven.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    @Transactional
    public Order createOrder(OrderRequest request) {
        log.info("Creating order for product {} from user {}", request.getProductId(), request.getUserId());
        Order order = Order.builder()
                .productId(request.getProductId())
                .userId(request.getUserId())
                .quantity(request.getQuantity())
                .status("CREATED")
                .build();
        
        Order savedOrder = orderRepository.save(order);
        
        OrderCreatedEvent event = OrderCreatedEvent.builder()
                .orderId(savedOrder.getId())
                .productId(savedOrder.getProductId())
                .userId(savedOrder.getUserId())
                .quantity(savedOrder.getQuantity())
                .build();
        
        kafkaTemplate.send("order-created", savedOrder.getId().toString(), event);
        log.info("Published OrderCreatedEvent for order {}", savedOrder.getId());
        
        return savedOrder;
    }

    @KafkaListener(topics = "payment-completed", groupId = "order-group")
    @Transactional
    public void handlePaymentCompletedEvent(PaymentCompletedEvent event) {
        log.info("Received PaymentCompletedEvent for order {}", event.getOrderId());
        
        Order order = orderRepository.findById(event.getOrderId())
                .orElseThrow(() -> new RuntimeException("Order not found: " + event.getOrderId()));
        
        order.setStatus("SUCCESS".equals(event.getStatus()) ? "COMPLETED" : "FAILED");
        orderRepository.save(order);
        log.info("Updated status for order {} to {}", order.getId(), order.getStatus());
    }

    public List<Order> getOrders() {
        return orderRepository.findAll();
    }
}
