package com.eventdriven.notificationservice.service;

import com.eventdriven.notificationservice.dto.PaymentCompletedEvent;
import com.eventdriven.notificationservice.entity.Notification;
import com.eventdriven.notificationservice.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final NotificationRepository notificationRepository;

    @KafkaListener(topics = "payment-completed", groupId = "notification-group")
    @Transactional
    public void handlePaymentCompletedEvent(PaymentCompletedEvent event) {
        log.info("Received PaymentCompletedEvent for order {}", event.getOrderId());
        
        String msg = "SUCCESS".equals(event.getStatus()) 
                ? "Your order has been successfully processed and payment is complete." 
                : "Order processing failed: " + event.getMessage();
                
        Notification notification = Notification.builder()
                .orderId(event.getOrderId())
                .message(msg)
                .status(event.getStatus())
                .build();
                
        notificationRepository.save(notification);
        log.info("Saved notification for order {}", event.getOrderId());
    }
    
    public List<Notification> getRecentNotifications() {
        return notificationRepository.findAllByOrderByCreatedAtDesc();
    }
}
