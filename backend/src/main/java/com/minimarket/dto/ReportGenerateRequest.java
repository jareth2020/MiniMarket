package com.minimarket.dto;

import java.util.List;
import lombok.Data;

@Data
public class ReportGenerateRequest {
  private String startDate;
  private String endDate;
  private String branch;
  private String register;
  private String status;
  private String category;
  private String metric;
  private List<String> metrics;
  private String format;
  private String delivery;
  private String schedule;
  private String email;
  private String preset;
  private List<String> includeData;
}
