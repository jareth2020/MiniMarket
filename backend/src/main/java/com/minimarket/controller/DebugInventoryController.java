package com.minimarket.controller;

import com.minimarket.service.JdbcInventoryProbe;
import com.minimarket.service.JdbcInventoryProbe.InventoryProbeRow;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/debug/inventory")
public class DebugInventoryController {
  private final JdbcInventoryProbe jdbcInventoryProbe;

  public DebugInventoryController(JdbcInventoryProbe jdbcInventoryProbe) {
    this.jdbcInventoryProbe = jdbcInventoryProbe;
  }

  @GetMapping("/raw")
  public ResponseEntity<List<InventoryProbeRow>> rawInventory(
      @RequestParam(defaultValue = "50") int limit) {
    return ResponseEntity.ok(jdbcInventoryProbe.fetchInventory(limit));
  }
}
