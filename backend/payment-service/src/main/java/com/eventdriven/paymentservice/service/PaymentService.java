package com.eventdriven.paymentservice.service;

import com.eventdriven.paymentservice.dto.InventoryReservedEvent;
import com.eventdriven.paymentservice.dto.PaymentCompletedEvent;
import com.eventdriven.paymentservice.entity.Payment;
import com.eventdriven.paymentservice.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    @KafkaListener(topics = "inventory-reserved", groupId = "payment-group")
    @Transactional
    public void handleInventoryReservedEvent(InventoryReservedEvent event) {
        log.info("Received InventoryReservedEvent for order {}", event.getOrderId());
        
        PaymentCompletedEvent paymentEvent = new PaymentCompletedEvent();
        paymentEvent.setOrderId(event.getOrderId());

        if ("SUCCESS".equals(event.getStatus())) {
            // Simulate Payment Processing
            Payment payment = Payment.builder()
                    .orderId(event.getOrderId())
                    .amount(100.0) // Mock amount, ideal real system fetches from Order/Product
                    .status("SUCCESS")
                    .build();
            paymentRepository.save(payment);
            
            paymentEvent.setStatus("SUCCESS");
            paymentEvent.setMessage("Payment processed successfully");
            log.info("Payment processed successfully for order {}", event.getOrderId());
        } else {
            paymentEvent.setStatus("FAILED");
            paymentEvent.setMessage("Payment failed due to inventory failure: " + event.getMessage());
            log.warn("Payment skipped for order {} due to {}", event.getOrderId(), event.getMessage());
        }
        
        kafkaTemplate.send("payment-completed", event.getOrderId().toString(), paymentEvent);
        log.info("Published PaymentCompletedEvent for order {}", event.getOrderId());
    }
}
