package com.minimarket.dto;

import lombok.Data;

@Data
public class ReportTemplateRequest {
  private String name;
  private ReportGenerateRequest config;
}
