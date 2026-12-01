-- =============================================================
-- tienda.sql: la base de datos de la tienda EcoEnergetic
-- QUE hace: borra las tablas (si existen), las crea de nuevo y
-- carga los 10 productos de la tienda.
-- PARA QUE: que la base de datos se cree igual en cualquier computador.
-- Lo ejecuta el archivo src/crearBd.js con: npm run crear-bd
-- =============================================================
-- Borra las tablas si ya existen, para empezar de cero.
-- Se borra primero detalle_pedido, porque depende de pedidos
DROP TABLE IF EXISTS detalle_pedido;
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS productos;
-- TABLA 1: productos. Cada fila es un equipo que vende la tienda
CREATE TABLE productos (
-- id: el numero del producto. AUTOINCREMENT = SQLite lo pone solo (1, 2, 3...)
id INTEGER PRIMARY KEY AUTOINCREMENT,
-- nombre: el nombre que se muestra. NOT NULL = obligatorio
nombre TEXT NOT NULL,
-- categoria: iluminacion, climatizacion, cocina o solar (sin tildes)
categoria TEXT NOT NULL,
-- precio: en pesos colombianos, sin decimales
precio INTEGER NOT NULL,
-- watts_antes: potencia del equipo VIEJO que se reemplaza (vatios)
watts_antes INTEGER NOT NULL,
-- watts_despues: potencia del equipo NUEVO (0 si no gasta energia de la red)
watts_despues INTEGER NOT NULL,
-- horas_dia: horas de uso al dia (REAL = admite decimales, como 0.5)
horas_dia REAL NOT NULL
);
-- TABLA 2: pedidos. Cada fila es una compra confirmada desde el carrito
CREATE TABLE pedidos (
-- id: el numero del pedido, lo pone SQLite
id INTEGER PRIMARY KEY AUTOINCREMENT,
-- cliente: el nombre de quien hace el pedido
cliente TEXT NOT NULL,
-- fecha: la fecha y hora del pedido, como texto (formato ISO: 2026-11-30T19:45:00.000Z)
fecha TEXT NOT NULL,
-- total: lo que cuesta el pedido completo, en pesos
total INTEGER NOT NULL,
-- ahorro_mes: cuanto ahorra al mes todo el pedido, en pesos
ahorro_mes INTEGER NOT NULL
);
-- TABLA 3: detalle_pedido. Los productos de cada pedido (un pedido tiene varios)
CREATE TABLE detalle_pedido (
-- id: el numero de la linea
id INTEGER PRIMARY KEY AUTOINCREMENT,
-- pedido_id: a que pedido pertenece. REFERENCES = se une con pedidos(id)
pedido_id INTEGER NOT NULL REFERENCES pedidos(id),
-- producto_id: que producto se compro
producto_id INTEGER NOT NULL,
-- nombre y precio: se copian al momento de la compra, para que el pedido
-- no cambie si despues se modifica o se borra el producto
nombre TEXT NOT NULL,
precio INTEGER NOT NULL,
-- cantidad: cuantas unidades de ese producto
cantidad INTEGER NOT NULL
);
-- Los 10 productos de la tienda (los mismos de la Evidencia 2), de 4 categorias.
-- El id no se escribe: SQLite lo pone solo, del 1 al 10
INSERT INTO productos (nombre, categoria, precio, watts_antes, watts_despues, horas_dia) VALUES
    ('Bombillo LED 12 W', 'iluminacion', 9500, 100, 12, 5),
    ('Tubo LED T8 18 W', 'iluminacion', 18900, 40, 18, 8),
    ('Lámpara LED con sensor de movimiento', 'iluminacion', 42000, 60, 10, 6),
    ('Ventilador de techo con motor DC', 'climatizacion', 389000, 75, 35, 8),
    ('Aire acondicionado inverter 12.000 BTU', 'climatizacion', 1950000, 1500, 950, 6),
    ('Nevera inverter 300 L', 'cocina', 2150000, 90, 45, 24),
    ('Estufa de inducción de un puesto', 'cocina', 219000, 1500, 1100, 2),
    ('Olla a presión eléctrica 6 L', 'cocina', 289000, 1200, 700, 1),
    ('Calentador solar de agua 150 L', 'solar', 1350000, 3500, 0, 0.5),
    ('Kit de panel solar 600 W', 'solar', 2650000, 600, 0, 4.5);