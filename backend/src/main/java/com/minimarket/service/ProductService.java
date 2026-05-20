package com.minimarket.service;

import com.minimarket.dto.ProductRequest;
import com.minimarket.dto.ProductResponse;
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
public class ProductService {
  private final ProductRepository productRepository;
  private final InventoryRepository inventoryRepository;
  private final InventoryMovementRepository movementRepository;
  private final ActivityPublisher activityPublisher;

  public List<ProductResponse> findAll() {
    return productRepository.findAll().stream().map(this::toResponse).toList();
  }

  public ProductResponse findById(Long id) {
    Product product = productRepository.findById(id)
        .orElseThrow(() -> new IllegalArgumentException("Product not found"));
    return toResponse(product);
  }

  public ProductResponse create(ProductRequest request) {
    Product product = new Product();
    product.setSku(request.getSku());
    product.setName(request.getName());
    product.setDescription(request.getDescription());
    product.setCategory(request.getCategory());
    product.setPrice(request.getPrice());
    product.setTaxRate(request.getTaxRate());
    product.setActive(true);
    product.setCreatedAt(Instant.now());

    Product saved = productRepository.save(product);

    Inventory inventory = new Inventory();
    inventory.setProduct(saved);
    inventory.setStock(request.getStock());
    inventory.setMinStock(request.getMinStock());
    inventory.setUpdatedAt(Instant.now());
    inventoryRepository.save(inventory);

    InventoryMovement movement = new InventoryMovement();
    movement.setProduct(saved);
    movement.setMovementType("INIT");
    movement.setQuantity(request.getStock());
    movement.setReference("initial-load");
    movement.setCreatedAt(Instant.now());
    movementRepository.save(movement);

    activityPublisher.publish("product", "Nuevo producto: " + saved.getName());
    return toResponse(saved);
  }

  public ProductResponse update(Long id, ProductRequest request) {
    Product product = productRepository.findById(id)
        .orElseThrow(() -> new IllegalArgumentException("Product not found"));

    product.setSku(request.getSku());
    product.setName(request.getName());
    product.setDescription(request.getDescription());
    product.setCategory(request.getCategory());
    product.setPrice(request.getPrice());
    product.setTaxRate(request.getTaxRate());

    Inventory inventory = inventoryRepository.findByProduct(product)
        .orElseThrow(() -> new IllegalStateException("Inventory not found"));
    inventory.setStock(request.getStock());
    inventory.setMinStock(request.getMinStock());
    inventory.setUpdatedAt(Instant.now());

    productRepository.save(product);
    inventoryRepository.save(inventory);

    activityPublisher.publish("product", "Producto actualizado: " + product.getName());
    return toResponse(product);
  }

  public void delete(Long id) {
    Product product = productRepository.findById(id)
        .orElseThrow(() -> new IllegalArgumentException("Product not found"));
    product.setActive(false);
    productRepository.save(product);
    activityPublisher.publish("product", "Producto desactivado: " + product.getName());
  }

  private ProductResponse toResponse(Product product) {
    Inventory inventory = inventoryRepository.findByProduct(product).orElse(null);
    return ProductResponse.builder()
        .id(product.getId())
        .sku(product.getSku())
        .name(product.getName())
        .description(product.getDescription())
        .category(product.getCategory())
        .price(product.getPrice())
        .taxRate(product.getTaxRate())
        .stock(inventory != null ? inventory.getStock() : 0)
        .minStock(inventory != null ? inventory.getMinStock() : 0)
        .build();
  }
}
