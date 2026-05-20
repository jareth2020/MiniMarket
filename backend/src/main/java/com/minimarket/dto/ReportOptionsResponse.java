package com.minimarket.dto;

import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ReportOptionsResponse {
  private List<String> branches;
  private List<String> registers;
  private List<String> statuses;
  private List<String> categories;
  private List<String> metrics;
  private List<String> formats;
  private List<String> deliveries;
  private List<String> schedules;
  private List<String> quickReports;
  private List<String> comparisons;
  private List<String> includeData;
}
