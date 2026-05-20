package com.minimarket.service;

import com.minimarket.dto.ReportGenerateRequest;
import com.minimarket.dto.ReportOptionsResponse;
import com.minimarket.dto.ReportTemplateRequest;
import com.minimarket.dto.ReportTemplateResponse;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;

@Service
public class ReportService {
  private final AtomicLong templateSequence = new AtomicLong(1000);
  private final List<ReportTemplateResponse> templates = new ArrayList<>();

  public Map<String, String> dailyReport() {
    return Map.of("status", "ok", "format", "pdf/excel", "note", "Reporte base generado");
  }

  public ReportOptionsResponse options() {
    return ReportOptionsResponse.builder()
        .branches(List.of("Central", "Norte", "Sur"))
        .registers(List.of("Caja 1", "Caja 2", "Caja 3", "Caja 4"))
        .statuses(List.of("Autorizado", "Devuelto", "Cancelado"))
        .categories(List.of("Abarrotes", "Bebidas", "Higiene", "Limpieza", "Electronica"))
        .metrics(List.of("Ventas por categoria", "Productos top", "Inventario critico", "Margen"))
        .formats(List.of("pdf", "excel", "word"))
        .deliveries(List.of("Descarga directa", "Email", "Drive"))
        .schedules(List.of("Enviar cada semana", "Enviar cada mes", "Solo hoy"))
        .quickReports(List.of("Ventas diarias", "Cierre por caja", "Inventario critico"))
        .comparisons(List.of("Semana vs semana", "Mes actual vs anterior", "Sucursal vs sucursal"))
        .includeData(List.of("Ventas netas", "Tickets promedio", "Conversion por hora", "Top cajeros"))
        .build();
  }

  public List<ReportTemplateResponse> templates() {
    return List.copyOf(templates);
  }

  public ReportTemplateResponse saveTemplate(ReportTemplateRequest request) {
    String name = request.getName();
    if (name == null || name.isBlank()) {
      name = "Plantilla " + Instant.now().toString();
    }

    ReportTemplateResponse response = ReportTemplateResponse.builder()
        .id(templateSequence.incrementAndGet())
        .name(name)
        .createdAt(Instant.now().toString())
        .config(request.getConfig())
        .build();

    templates.add(response);
    return response;
  }

  public byte[] generateReport(ReportGenerateRequest request) {
    String format = safeLower(request.getFormat());
    StringBuilder builder = new StringBuilder();
    builder.append("Reporte generado\n");
    builder.append("Formato: ").append(format).append("\n");
    builder.append("Rango: ")
        .append(valueOrDash(request.getStartDate()))
        .append(" - ")
        .append(valueOrDash(request.getEndDate()))
        .append("\n");
    builder.append("Sucursal: ").append(valueOrDash(request.getBranch())).append("\n");
    builder.append("Caja: ").append(valueOrDash(request.getRegister())).append("\n");
    builder.append("Estado: ").append(valueOrDash(request.getStatus())).append("\n");
    builder.append("Categoria: ").append(valueOrDash(request.getCategory())).append("\n");
    builder.append("Metricas: ").append(listOrDash(request.getMetrics())).append("\n");
    builder.append("Incluye: ").append(listOrDash(request.getIncludeData())).append("\n");
    builder.append("Entrega: ").append(valueOrDash(request.getDelivery())).append("\n");
    builder.append("Programacion: ").append(valueOrDash(request.getSchedule())).append("\n");
    builder.append("Email: ").append(valueOrDash(request.getEmail())).append("\n");
    builder.append("Preset: ").append(valueOrDash(request.getPreset())).append("\n");

    return builder.toString().getBytes(StandardCharsets.UTF_8);
  }

  private String valueOrDash(String value) {
    if (value == null || value.isBlank()) {
      return "-";
    }
    return value;
  }

  private String listOrDash(List<String> values) {
    if (values == null || values.isEmpty()) {
      return "-";
    }
    return String.join(", ", values);
  }

  private String safeLower(String value) {
    if (value == null) {
      return "pdf";
    }
    return value.toLowerCase(Locale.ROOT);
  }
}
