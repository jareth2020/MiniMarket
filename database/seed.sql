USE minimarket;

INSERT IGNORE INTO roles (name)
VALUES ("ADMIN"), ("CASHIER"), ("MANAGER");

INSERT IGNORE INTO users (username, password_hash, full_name, email, active)
VALUES
  ("admin", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Admin User", "admin@minimarket.local", TRUE),
  ("cashier1", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Carlos Mejia", "carlos@minimarket.local", TRUE),
  ("cashier2", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Ana Ruiz", "ana@minimarket.local", TRUE),
  ("manager1", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Jose Ramirez", "jose@minimarket.local", TRUE),
  ("auditor1", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Marta Luna", "marta@minimarket.local", TRUE);

INSERT IGNORE INTO user_roles (user_id, role_id)
VALUES
  (1, 1),
  (2, 2),
  (3, 2),
  (4, 3),
  (5, 3);

INSERT IGNORE INTO products (sku, name, description, category, price, tax_rate, active)
VALUES
  ("SKU-1001", "Pan de campo", "Pan artesanal horneado", "Panaderia", 25.00, 16.00, TRUE),
  ("SKU-1002", "Agua embotellada 1L", "Botella de agua 1 litro", "Bebidas", 18.00, 16.00, TRUE),
  ("SKU-1003", "Aceitunas", "Aceitunas verdes", "Despensa", 45.00, 16.00, TRUE),
  ("SKU-1004", "Aceite de oliva", "Botella 500ml", "Despensa", 110.00, 16.00, TRUE),
  ("SKU-1005", "Mayonesa", "Mayonesa clasica 400g", "Despensa", 32.00, 16.00, TRUE),
  ("SKU-1006", "Atun en lata", "Atun en agua 140g", "Despensa", 29.00, 16.00, TRUE),
  ("SKU-1007", "Cereal integral", "Cereal integral 500g", "Desayuno", 75.00, 16.00, TRUE),
  ("SKU-1008", "Leche entera 1L", "Leche pasteurizada", "Lacteos", 28.00, 0.00, TRUE),
  ("SKU-1009", "Queso manchego", "Queso 250g", "Lacteos", 85.00, 16.00, TRUE),
  ("SKU-1010", "Harina", "Harina de trigo 1kg", "Despensa", 26.00, 16.00, TRUE);

INSERT INTO inventory (product_id, stock, min_stock)
VALUES
  (1, 80, 10),
  (2, 120, 15),
  (3, 60, 10),
  (4, 35, 5),
  (5, 90, 12),
  (6, 75, 8),
  (7, 50, 8),
  (8, 140, 20),
  (9, 40, 6),
  (10, 110, 12);

INSERT INTO sales (total, tax_total, discount_total, payment_method)
VALUES
  (120.00, 16.56, 0.00, "CARD"),
  (75.00, 10.35, 0.00, "CASH"),
  (210.00, 28.98, 10.00, "CARD"),
  (56.00, 7.73, 0.00, "CASH"),
  (89.00, 12.30, 0.00, "CARD"),
  (160.00, 22.08, 5.00, "CARD"),
  (48.00, 6.62, 0.00, "CASH"),
  (132.00, 18.20, 0.00, "CARD"),
  (96.00, 13.25, 0.00, "CASH"),
  (180.00, 24.84, 8.00, "CARD"),
  (64.00, 8.83, 0.00, "CASH"),
  (142.00, 19.60, 0.00, "CARD"),
  (98.00, 13.51, 0.00, "CARD"),
  (115.00, 15.86, 4.00, "CASH"),
  (73.00, 10.07, 0.00, "CARD"),
  (190.00, 26.22, 9.00, "CARD"),
  (55.00, 7.59, 0.00, "CASH"),
  (138.00, 19.04, 0.00, "CARD"),
  (82.00, 11.30, 0.00, "CASH"),
  (158.00, 21.78, 6.00, "CARD");

INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, tax_amount, discount_amount)
VALUES
  (1, 1, 2, 25.00, 8.00, 0.00),
  (2, 7, 1, 75.00, 12.00, 0.00),
  (3, 4, 1, 110.00, 17.60, 5.00),
  (4, 2, 2, 18.00, 5.76, 0.00),
  (5, 9, 1, 85.00, 13.60, 0.00),
  (6, 3, 2, 45.00, 14.40, 2.00),
  (7, 6, 1, 29.00, 4.64, 0.00),
  (8, 10, 3, 26.00, 12.48, 0.00),
  (9, 5, 2, 32.00, 10.24, 0.00),
  (10, 8, 4, 28.00, 17.92, 3.00),
  (11, 2, 2, 18.00, 5.76, 0.00),
  (12, 4, 1, 110.00, 17.60, 0.00),
  (13, 6, 2, 29.00, 9.28, 0.00),
  (14, 1, 3, 25.00, 12.00, 2.00),
  (15, 7, 1, 75.00, 12.00, 0.00),
  (16, 9, 2, 85.00, 27.20, 4.00),
  (17, 10, 2, 26.00, 8.32, 0.00),
  (18, 5, 3, 32.00, 15.36, 0.00),
  (19, 3, 1, 45.00, 7.20, 0.00),
  (20, 8, 3, 28.00, 13.44, 2.00);

INSERT IGNORE INTO tickets (sale_id, ticket_number)
VALUES
  (1, "TCK-0001"), (2, "TCK-0002"), (3, "TCK-0003"), (4, "TCK-0004"), (5, "TCK-0005"),
  (6, "TCK-0006"), (7, "TCK-0007"), (8, "TCK-0008"), (9, "TCK-0009"), (10, "TCK-0010"),
  (11, "TCK-0011"), (12, "TCK-0012"), (13, "TCK-0013"), (14, "TCK-0014"), (15, "TCK-0015"),
  (16, "TCK-0016"), (17, "TCK-0017"), (18, "TCK-0018"), (19, "TCK-0019"), (20, "TCK-0020");

INSERT INTO access_logs (user_id, access_type, method, status, message)
VALUES
  (1, "LOGIN", "WEB", "SUCCESS", "Inicio de sesion"),
  (2, "LOGIN", "POS", "SUCCESS", "Sesion POS iniciada"),
  (3, "LOGIN", "POS", "SUCCESS", "Sesion POS iniciada"),
  (4, "LOGIN", "WEB", "SUCCESS", "Inicio de sesion"),
  (5, "LOGIN", "WEB", "SUCCESS", "Inicio de sesion");

INSERT INTO inventory_movements (product_id, movement_type, quantity, reference)
VALUES
  (1, "SALE", -2, "TCK-0001"),
  (4, "SALE", -1, "TCK-0003"),
  (7, "SALE", -1, "TCK-0002"),
  (8, "RESTOCK", 50, "PO-448"),
  (9, "SALE", -2, "TCK-0016");

INSERT IGNORE INTO users (username, password_hash, full_name, email, active)
VALUES
  ("cashier3", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Rosa Delgado", "rosa@minimarket.local", TRUE),
  ("cashier4", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Luis Torres", "luis@minimarket.local", TRUE),
  ("supervisor1", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Daniel Ruiz", "daniel@minimarket.local", TRUE),
  ("supervisor2", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Sara Lopez", "sara@minimarket.local", TRUE),
  ("manager2", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Bruno Ortega", "bruno@minimarket.local", TRUE),
  ("auditor2", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Patricia Solis", "patricia@minimarket.local", TRUE),
  ("inventory1", "$2a$10$7EqJtq98hPqEX7fNZaFWoO5prb6wX/2f5jQ5s0v6Zs2L3s2Jp0k1C", "Cesar Rios", "cesar@minimarket.local", TRUE);

INSERT IGNORE INTO user_roles (user_id, role_id)
VALUES
  (6, 2),
  (7, 2),
  (8, 3),
  (9, 3),
  (10, 3),
  (11, 3),
  (12, 2);

INSERT IGNORE INTO products (sku, name, description, category, price, tax_rate, active)
VALUES
  ("SKU-1011", "Cafe molido", "Cafe tostado 250g", "Despensa", 68.00, 16.00, TRUE),
  ("SKU-1012", "Azucar", "Azucar refinada 1kg", "Despensa", 30.00, 16.00, TRUE),
  ("SKU-1013", "Sal marina", "Sal 500g", "Despensa", 18.00, 16.00, TRUE),
  ("SKU-1014", "Galletas", "Galletas de mantequilla", "Botanas", 42.00, 16.00, TRUE),
  ("SKU-1015", "Yogurt natural", "Yogurt 1L", "Lacteos", 52.00, 0.00, TRUE),
  ("SKU-1016", "Jugo naranja", "Jugo 1L", "Bebidas", 35.00, 16.00, TRUE),
  ("SKU-1017", "Papel higienico", "Paquete 4 rollos", "Hogar", 56.00, 16.00, TRUE),
  ("SKU-1018", "Detergente", "Detergente 1kg", "Hogar", 78.00, 16.00, TRUE),
  ("SKU-1019", "Chocolate", "Chocolate barra 100g", "Botanas", 22.00, 16.00, TRUE),
  ("SKU-1020", "Manzana", "Manzana roja 1kg", "Frutas", 48.00, 0.00, TRUE);

INSERT INTO inventory (product_id, stock, min_stock)
VALUES
  (11, 70, 10),
  (12, 95, 12),
  (13, 110, 12),
  (14, 65, 8),
  (15, 55, 8),
  (16, 90, 10),
  (17, 45, 6),
  (18, 50, 6),
  (19, 120, 15),
  (20, 85, 10);

INSERT INTO sales (total, tax_total, discount_total, payment_method)
VALUES
  (140.00, 19.32, 0.00, "CARD"),
  (66.00, 9.12, 0.00, "CASH"),
  (210.00, 29.04, 12.00, "CARD"),
  (58.00, 8.02, 0.00, "CASH"),
  (104.00, 14.36, 0.00, "CARD"),
  (170.00, 23.46, 7.00, "CARD"),
  (52.00, 7.18, 0.00, "CASH"),
  (126.00, 17.38, 0.00, "CARD"),
  (90.00, 12.42, 0.00, "CASH"),
  (188.00, 25.94, 9.00, "CARD"),
  (72.00, 9.94, 0.00, "CASH"),
  (156.00, 21.54, 0.00, "CARD"),
  (112.00, 15.46, 0.00, "CARD"),
  (132.00, 18.22, 3.00, "CASH"),
  (86.00, 11.86, 0.00, "CARD"),
  (198.00, 27.34, 10.00, "CARD"),
  (60.00, 8.28, 0.00, "CASH"),
  (144.00, 19.88, 0.00, "CARD"),
  (94.00, 12.97, 0.00, "CASH"),
  (164.00, 22.66, 6.00, "CARD");

INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, tax_amount, discount_amount)
VALUES
  (21, 11, 2, 68.00, 21.76, 0.00),
  (22, 12, 2, 30.00, 9.60, 0.00),
  (23, 4, 1, 110.00, 17.60, 6.00),
  (24, 16, 1, 35.00, 5.60, 0.00),
  (25, 17, 1, 56.00, 8.96, 0.00),
  (26, 18, 2, 78.00, 24.96, 4.00),
  (27, 19, 2, 22.00, 7.04, 0.00),
  (28, 20, 2, 48.00, 0.00, 0.00),
  (29, 13, 3, 18.00, 8.64, 0.00),
  (30, 15, 2, 52.00, 0.00, 3.00),
  (31, 14, 2, 42.00, 13.44, 0.00),
  (32, 12, 3, 30.00, 14.40, 0.00),
  (33, 11, 1, 68.00, 10.88, 0.00),
  (34, 16, 2, 35.00, 11.20, 1.00),
  (35, 19, 3, 22.00, 10.56, 0.00),
  (36, 17, 2, 56.00, 17.92, 4.00),
  (37, 18, 1, 78.00, 12.48, 0.00),
  (38, 20, 2, 48.00, 0.00, 0.00),
  (39, 15, 1, 52.00, 0.00, 0.00),
  (40, 14, 2, 42.00, 13.44, 2.00);

INSERT IGNORE INTO tickets (sale_id, ticket_number)
VALUES
  (21, "TCK-0021"), (22, "TCK-0022"), (23, "TCK-0023"), (24, "TCK-0024"), (25, "TCK-0025"),
  (26, "TCK-0026"), (27, "TCK-0027"), (28, "TCK-0028"), (29, "TCK-0029"), (30, "TCK-0030"),
  (31, "TCK-0031"), (32, "TCK-0032"), (33, "TCK-0033"), (34, "TCK-0034"), (35, "TCK-0035"),
  (36, "TCK-0036"), (37, "TCK-0037"), (38, "TCK-0038"), (39, "TCK-0039"), (40, "TCK-0040");

INSERT INTO access_logs (user_id, access_type, method, status, message)
VALUES
  (6, "LOGIN", "POS", "SUCCESS", "Sesion POS iniciada"),
  (7, "LOGIN", "POS", "SUCCESS", "Sesion POS iniciada"),
  (8, "LOGIN", "WEB", "SUCCESS", "Inicio de sesion"),
  (9, "LOGIN", "WEB", "SUCCESS", "Inicio de sesion"),
  (10, "LOGIN", "WEB", "SUCCESS", "Inicio de sesion"),
  (11, "AUDIT", "WEB", "SUCCESS", "Revision de caja"),
  (12, "LOGIN", "POS", "SUCCESS", "Sesion POS iniciada");

INSERT INTO inventory_movements (product_id, movement_type, quantity, reference)
VALUES
  (11, "SALE", -2, "TCK-0021"),
  (12, "SALE", -2, "TCK-0022"),
  (16, "SALE", -1, "TCK-0024"),
  (18, "RESTOCK", 40, "PO-459"),
  (20, "SALE", -2, "TCK-0028");
