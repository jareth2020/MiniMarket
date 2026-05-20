package com.minimarket.repository;

import com.minimarket.entity.Inventory;
import com.minimarket.entity.Product;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InventoryRepository extends JpaRepository<Inventory, Long> {
  Optional<Inventory> findByProduct(Product product);
  List<Inventory> findByStockLessThanEqual(int stock);
}
