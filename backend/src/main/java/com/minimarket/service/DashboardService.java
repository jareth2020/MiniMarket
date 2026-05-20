package com.minimarket.service;

import com.minimarket.repository.InventoryRepository;
import com.minimarket.repository.ProductRepository;
import com.minimarket.repository.SaleRepository;
import java.util.HashMap;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {
  private final SaleRepository saleRepository;
  private final ProductRepository productRepository;
  private final InventoryRepository inventoryRepository;

  public Map<String, Object> summary() {
    Map<String, Object> payload = new HashMap<>();
    payload.put("salesToday", saleRepository.count());
    payload.put("products", productRepository.count());
    payload.put("lowStock", inventoryRepository.findByStockLessThanEqual(5).size());
    payload.put("activity", "Actividad en tiempo real disponible via WebSocket");
    return payload;
  }
}
