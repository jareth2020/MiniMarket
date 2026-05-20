package com.minimarket.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import lombok.Data;

@Data
public class ProductRequest {
  @NotBlank
  private String sku;

  @NotBlank
  private String name;

  private String description;
  private String category;

  @NotNull
  private BigDecimal price;

  @NotNull
  private BigDecimal taxRate;

  @Min(0)
  private int stock;

  @Min(0)
  private int minStock;
}
