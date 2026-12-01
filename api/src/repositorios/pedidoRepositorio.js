// =============================================================
// CAPA 3 · REPOSITORIO: pedidoRepositorio.js
// QUE hace: habla con las tablas pedidos y detalle_pedido.
// Aqui se escribe el SQL de los pedidos.
// PARA QUE: que ninguna otra capa escriba SQL.
// =============================================================
// La base de datos abierta, compartida
import { bd } from "./conexion.js";
// crear: guarda un pedido y sus productos. Devuelve el id del pedido.
// pedido = { cliente, fecha, total, ahorroMes }
// detalles = [ { productoId, nombre, precio, cantidad }, ... ]
export function crear(pedido, detalles) {
// BEGIN = empieza una TRANSACCION: o se guarda todo, o no se guarda nada
bd.exec("BEGIN");
// try: intenta guardar; si algo falla, salta al catch
try {
// 1. Guarda el pedido (la "cabecera")
const resultado = bd.prepare(`INSERT INTO pedidos (cliente, fecha, total, ahorro_mes)
VALUES (?, ?, ?, ?)`)
.run(pedido.cliente, pedido.fecha, pedido.total, pedido.ahorroMes);
// El id que SQLite le puso al pedido nuevo
const pedidoId = Number(resultado.lastInsertRowid);
// 2. Guarda cada producto del pedido. La consulta se prepara una vez...
const insertarDetalle = bd.prepare(`INSERT INTO detalle_pedido
(pedido_id, producto_id, nombre, precio, cantidad) VALUES (?, ?, ?, ?, ?)`);
// ...y se ejecuta una vez por cada producto (bucle for...of)
for (const detalle of detalles) {
insertarDetalle.run(pedidoId, detalle.productoId, detalle.nombre, detalle.precio, detalle.cantidad);
}
// COMMIT = confirma la transaccion: ahora si queda guardado
bd.exec("COMMIT");
// Devuelve el id del pedido
return pedidoId;
} catch (error) {
// ROLLBACK = deshace todo lo que se alcanzo a guardar
bd.exec("ROLLBACK");
// Vuelve a lanzar el error, para que el servidor responda 500
throw error;
}
}
// listar: todos los pedidos, del mas nuevo al mas viejo, cada uno con sus productos
export function listar() {
// Los pedidos. DESC = de mayor a menor id (el mas nuevo primero)
const pedidos = bd.prepare(`SELECT id, cliente, fecha, total, ahorro_mes AS ahorroMes
FROM pedidos ORDER BY id DESC`).all();
// La consulta de los productos de UN pedido (se prepara una sola vez)
const buscarDetalles = bd.prepare(`SELECT producto_id AS productoId, nombre, precio, cantidad
FROM detalle_pedido WHERE pedido_id = ? ORDER BY id`);
// map: a cada pedido le agrega su lista de productos
return pedidos.map((pedido) => ({ ...pedido, productos: buscarDetalles.all(pedido.id) }));
}
