package com.minimarket.service;

import com.minimarket.dto.InventoryAdjustRequest;
import com.minimarket.entity.Inventory;
import com.minimarket.entity.InventoryMovement;
import com.minimarket.entity.Product;
import com.minimarket.repository.InventoryMovementRepository;
import com.minimarket.repository.InventoryRepository;
import com.minimarket.repository.ProductRepository;
import jakarta.transaction.Transactional;
import java.time.Instant;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Transactional
public class InventoryService {
  private final InventoryRepository inventoryRepository;
  private final InventoryMovementRepository movementRepository;
  private final ProductRepository productRepository;
  private final ActivityPublisher activityPublisher;

  public List<Inventory> lowStock() {
    return inventoryRepository.findByStockLessThanEqual(5);
  }

  public Inventory adjust(Long productId, InventoryAdjustRequest request) {
    Product product = productRepository.findById(productId)
        .orElseThrow(() -> new IllegalArgumentException("Product not found"));
    Inventory inventory = inventoryRepository.findByProduct(product)
        .orElseThrow(() -> new IllegalStateException("Inventory not found"));

    int newStock = inventory.getStock() + request.getQuantity();
    inventory.setStock(newStock);
    inventory.setUpdatedAt(Instant.now());

    InventoryMovement movement = new InventoryMovement();
    movement.setProduct(product);
    movement.setMovementType(request.getMovementType());
    movement.setQuantity(request.getQuantity());
    movement.setReference(request.getReference());
    movement.setCreatedAt(Instant.now());
    movementRepository.save(movement);

    activityPublisher.publish("inventory", "Stock ajustado: " + product.getName());
    return inventoryRepository.save(inventory);
  }
}
