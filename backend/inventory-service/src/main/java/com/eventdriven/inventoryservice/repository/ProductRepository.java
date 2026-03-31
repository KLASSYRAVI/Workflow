package com.eventdriven.inventoryservice.repository;

import com.eventdriven.inventoryservice.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, String> {
}
