package com.minimarket.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import java.math.BigDecimal;
import lombok.Data;

@Data
@Entity
@Table(name = "sale_items")
public class SaleItem {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne
  @JoinColumn(name = "sale_id")
  private Sale sale;

  @ManyToOne
  @JoinColumn(name = "product_id")
  private Product product;

  private int quantity;
  @Column(name = "unit_price")
  private BigDecimal unitPrice;

  @Column(name = "tax_amount")
  private BigDecimal taxAmount;

  @Column(name = "discount_amount")
  private BigDecimal discountAmount;
}
