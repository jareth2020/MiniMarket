# Documento Tecnico - MiniMarket Semi-Automatizado

## 1. Resumen ejecutivo
- Objetivo del sistema:
- Alcance actual:
- Alcance futuro (hardware/IoT, escalabilidad):

## 2. Contexto y problema
- Situacion actual:
- Necesidad del negocio:
- Resultados esperados:

## 3. Requisitos
### 3.1 Funcionales
- Autenticacion y roles (Admin, Empleado, Cliente)
- Dashboard (ventas, inventario bajo, actividad en tiempo real)
- POS (carrito, impuestos, descuentos, pago)
- Inventario (CRUD, alertas, categorias, busqueda)
- Accesos automatizados (NFC/QR)
- Reportes (PDF/Excel)

### 3.2 No funcionales
- Seguridad (JWT, cifrado de contrasenas)
- Disponibilidad
- Rendimiento
- Escalabilidad
- Mantenibilidad

## 4. Arquitectura
### 4.1 Estilo
- Monolitica (backend + frontend desacoplados)

### 4.2 Diagrama de alto nivel
- UI (React)
- API (Spring Boot)
- Base de datos (MySQL)
- WebSocket (actividad en tiempo real)

### 4.3 Componentes
- Backend: controladores, servicios, repositorios
- Frontend: layouts, componentes, paginas
- Integraciones futuras: IoT, NFC, RFID, QR, camaras IP

## 5. Tecnologias
- Backend: Java 17, Spring Boot 3.3, JPA, Spring Security, JWT
- Frontend: React 18, Vite, Tailwind CSS
- BD: MySQL 8
- Build: Maven, npm

## 6. Modelo de datos
- Describir tablas clave y relaciones
- Ver [database/schema.sql](../database/schema.sql)

## 7. API REST
### 7.1 Auth
- POST /api/auth/login

### 7.2 Productos
- GET /api/products
- GET /api/products/{id}
- POST /api/products
- PUT /api/products/{id}
- DELETE /api/products/{id}

### 7.3 Inventario
- GET /api/inventory/low
- POST /api/inventory/{productId}/adjust

### 7.4 Dashboard
- GET /api/dashboard/summary

### 7.5 Reportes
- GET /api/reports/daily

## 8. Seguridad
- JWT con expiracion
- Roles en claims
- BCrypt para passwords

## 9. WebSocket
- Endpoint: /ws
- Topic: /topic/activity

## 10. Frontend
- Layout principal: sidebar + navbar + cards
- Paginas: dashboard, pos, inventario, usuarios, reportes, accesos
- Estilo: dark, moderno, SaaS

## 11. Configuracion
- Backend: [backend/src/main/resources/application.yml](../backend/src/main/resources/application.yml)
- Frontend: variables en cliente si aplica

## 12. Instalacion y ejecucion
### 12.1 Backend
- Requisitos: Java 17, Maven
- Comando: tools/apache-maven-3.9.9/bin/mvn -f backend/pom.xml spring-boot:run

### 12.2 Frontend
- Requisitos: Node 20+
- Comando: npm run dev (desde frontend)

## 13. Observabilidad
- Logs de app
- Eventos de actividad

## 14. Pruebas
- Unitarias (pendiente)
- Integracion (pendiente)

## 15. Riesgos y mitigaciones
- Dependencia de MySQL
- Hardware no integrado aun

## 16. Roadmap
- Integrar POS real con ventas
- Reportes PDF/Excel reales
- Conector IoT y lectores NFC/QR

## 17. Glosario
- POS: Punto de Venta
- JWT: JSON Web Token
- IoT: Internet of Things
