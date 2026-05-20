package com.minimarket.dto;

import java.math.BigDecimal;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProductResponse {
  private Long id;
  private String sku;
  private String name;
  private String description;
  private String category;
  private BigDecimal price;
  private BigDecimal taxRate;
  private int stock;
  private int minStock;
}
