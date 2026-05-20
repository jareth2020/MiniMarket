package com.minimarket.controller;

import com.minimarket.dto.InventoryAdjustRequest;
import com.minimarket.entity.Inventory;
import com.minimarket.service.InventoryService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class InventoryController {
  private final InventoryService inventoryService;

  @GetMapping("/low")
  public ResponseEntity<List<Inventory>> lowStock() {
    return ResponseEntity.ok(inventoryService.lowStock());
  }

  @PostMapping("/{productId}/adjust")
  public ResponseEntity<Inventory> adjust(
      @PathVariable Long productId,
      @Valid @RequestBody InventoryAdjustRequest request) {
    return ResponseEntity.ok(inventoryService.adjust(productId, request));
  }
}
