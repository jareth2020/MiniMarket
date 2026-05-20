package com.minimarket.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ReportTemplateResponse {
  private Long id;
  private String name;
  private String createdAt;
  private ReportGenerateRequest config;
}
