package com.eventdriven.inventoryservice.service;

import com.eventdriven.inventoryservice.dto.InventoryReservedEvent;
import com.eventdriven.inventoryservice.dto.OrderCreatedEvent;
import com.eventdriven.inventoryservice.entity.Product;
import com.eventdriven.inventoryservice.repository.ProductRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class InventoryService {

    private final ProductRepository productRepository;
    private final KafkaTemplate<String, Object> kafkaTemplate;
    private final RedisTemplate<String, Object> redisTemplate;

    @PostConstruct
    public void init() {
        if (productRepository.count() == 0) {
            productRepository.saveAll(List.of(
                new Product("PROD-001", "MacBook Pro", 1999.00, 10),
                new Product("PROD-002", "iPhone 15", 999.00, 50),
                new Product("PROD-003", "AirPods Pro", 249.00, 100)
            ));
            log.info("Initialized default products");
        }
    }

    @KafkaListener(topics = "order-created", groupId = "inventory-group")
    @Transactional
    public void handleOrderCreatedEvent(OrderCreatedEvent event) {
        log.info("Received OrderCreatedEvent for order {}", event.getOrderId());
        
        Product product = productRepository.findById(event.getProductId())
                .orElse(null);
                
        InventoryReservedEvent reservedEvent = new InventoryReservedEvent();
        reservedEvent.setOrderId(event.getOrderId());
        reservedEvent.setProductId(event.getProductId());
        
        if (product != null && product.getStock() >= event.getQuantity()) {
            product.setStock(product.getStock() - event.getQuantity());
            productRepository.save(product);
            
            // Update Redis cache (for UI reads if needed, although simple enough to rely on DB cache)
            redisTemplate.opsForValue().set("inventory:" + product.getId(), product.getStock());
            
            reservedEvent.setStatus("SUCCESS");
            reservedEvent.setMessage("Inventory reserved successfully");
            log.info("Inventory reserved. Remaining stock for {} : {}", product.getId(), product.getStock());
        } else {
            reservedEvent.setStatus("FAILED");
            reservedEvent.setMessage("Out of stock or invalid product");
            log.warn("Inventory reservation failed for product {}", event.getProductId());
        }
        
        kafkaTemplate.send("inventory-reserved", event.getOrderId().toString(), reservedEvent);
        log.info("Published InventoryReservedEvent for order {}", event.getOrderId());
    }
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
}
