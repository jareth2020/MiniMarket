package com.minimarket.service;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JdbcInventoryProbe {
  @Value("${spring.datasource.url}")
  private String url;

  @Value("${spring.datasource.username}")
  private String username;

  @Value("${spring.datasource.password}")
  private String password;

  @Value("${spring.datasource.driver-class-name}")
  private String driverClassName;

  public List<InventoryProbeRow> fetchInventory(int limit) {
    int safeLimit = Math.min(Math.max(limit, 1), 200);
    List<InventoryProbeRow> results = new ArrayList<>();

    try {
      Class.forName(driverClassName);
    } catch (ClassNotFoundException e) {
      throw new IllegalStateException("JDBC driver not found", e);
    }

    String sql = "select p.id, p.sku, p.name, p.active, i.stock, i.min_stock, i.updated_at "
        + "from inventory i join products p on p.id = i.product_id "
        + "order by p.name limit ?";

    try (Connection connection = DriverManager.getConnection(url, username, password);
         PreparedStatement statement = connection.prepareStatement(sql)) {
      statement.setInt(1, safeLimit);
      try (ResultSet rs = statement.executeQuery()) {
        while (rs.next()) {
          Timestamp updatedAt = rs.getTimestamp("updated_at");
          results.add(new InventoryProbeRow(
              rs.getLong("id"),
              rs.getString("sku"),
              rs.getString("name"),
              rs.getBoolean("active"),
              rs.getInt("stock"),
              rs.getInt("min_stock"),
              updatedAt != null ? updatedAt.toInstant() : null
          ));
        }
      }
    } catch (Exception e) {
      throw new IllegalStateException("JDBC probe failed", e);
    }

    return results;
  }

  public static class InventoryProbeRow {
    private final Long productId;
    private final String sku;
    private final String name;
    private final boolean active;
    private final int stock;
    private final int minStock;
    private final Instant updatedAt;

    public InventoryProbeRow(
        Long productId,
        String sku,
        String name,
        boolean active,
        int stock,
        int minStock,
        Instant updatedAt
    ) {
      this.productId = productId;
      this.sku = sku;
      this.name = name;
      this.active = active;
      this.stock = stock;
      this.minStock = minStock;
      this.updatedAt = updatedAt;
    }

    public Long getProductId() {
      return productId;
    }

    public String getSku() {
      return sku;
    }

    public String getName() {
      return name;
    }

    public boolean isActive() {
      return active;
    }

    public int getStock() {
      return stock;
    }

    public int getMinStock() {
      return minStock;
    }

    public Instant getUpdatedAt() {
      return updatedAt;
    }
  }
}
