# MiniMarket Semi-Automatizado

Proyecto monolitico con backend Java/Spring Boot y frontend React/Tailwind. Preparado para crecer e integrarse con hardware IoT en el futuro.

## Estructura
- backend/  Spring Boot REST API + WebSocket + JWT
- frontend/ React + Tailwind (dashboard admin)
- database/ SQL fisico (MySQL)

## Requisitos
- Java 21+
- Maven 3.9+
- Node.js 20+
- MySQL 8+

## Backend
1. Crear base de datos en MySQL: `minimarket`
2. Ajustar credenciales en `backend/src/main/resources/application.yml`
3. Ejecutar:
   - Windows: `mvn -f backend/pom.xml spring-boot:run`

## Frontend
1. Instalar dependencias:
   - `npm --prefix frontend install`
2. Ejecutar:
   - `npm --prefix frontend run dev`

## Notas
- JWT activo para rutas protegidas.
- WebSocket preparado para actividad en tiempo real.
- Reportes PDF/Excel con endpoints base (plantillas).
