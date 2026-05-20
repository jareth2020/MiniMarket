package com.minimarket.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class InventoryAdjustRequest {
  @NotNull
  private Integer quantity;

  @NotBlank
  private String movementType;

  private String reference;
}
