package com.minimarket.controller;

import com.minimarket.dto.ReportGenerateRequest;
import com.minimarket.dto.ReportOptionsResponse;
import com.minimarket.dto.ReportTemplateRequest;
import com.minimarket.dto.ReportTemplateResponse;
import com.minimarket.service.ReportService;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {
  private final ReportService reportService;

  @GetMapping("/daily")
  public ResponseEntity<Map<String, String>> daily() {
    return ResponseEntity.ok(reportService.dailyReport());
  }

  @GetMapping("/options")
  public ResponseEntity<ReportOptionsResponse> options() {
    return ResponseEntity.ok(reportService.options());
  }

  @GetMapping("/templates")
  public ResponseEntity<List<ReportTemplateResponse>> templates() {
    return ResponseEntity.ok(reportService.templates());
  }

  @PostMapping("/templates")
  public ResponseEntity<ReportTemplateResponse> saveTemplate(
      @RequestBody ReportTemplateRequest request) {
    return ResponseEntity.ok(reportService.saveTemplate(request));
  }

  @PostMapping("/generate")
  public ResponseEntity<byte[]> generate(@RequestBody ReportGenerateRequest request) {
    byte[] payload = reportService.generateReport(request);
    String format = normalizeFormat(request.getFormat());
    String filename = "reporte." + fileExtension(format);
    return ResponseEntity.ok()
        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
        .contentType(contentType(format))
        .body(payload);
  }

  private String normalizeFormat(String format) {
    if (format == null || format.isBlank()) {
      return "pdf";
    }
    return format.toLowerCase(Locale.ROOT);
  }

  private String fileExtension(String format) {
    switch (format) {
      case "excel":
        return "xlsx";
      case "word":
        return "docx";
      default:
        return "pdf";
    }
  }

  private MediaType contentType(String format) {
    switch (format) {
      case "excel":
        return MediaType.parseMediaType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      case "word":
        return MediaType.parseMediaType(
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
      default:
        return MediaType.APPLICATION_PDF;
    }
  }
}
