package com.minimarket.service;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ActivityPublisher {
  private final SimpMessagingTemplate messagingTemplate;

  @Value("${app.websocket.topic}")
  private String topic;

  public void publish(String type, String message) {
    Map<String, Object> payload = new HashMap<>();
    payload.put("type", type);
    payload.put("message", message);
    payload.put("timestamp", Instant.now().toString());
    messagingTemplate.convertAndSend(topic, payload);
  }
}
