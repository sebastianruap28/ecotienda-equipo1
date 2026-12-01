// =============================================================
// CAPA 3 · REPOSITORIO: productoRepositorio.js
// QUE hace: habla con la tabla productos. Aqui, y SOLO aqui
// (y en pedidoRepositorio.js), se escribe SQL.
// PARA QUE: si manana la base de datos cambia (por ejemplo, de SQLite
// a PostgreSQL), se cambia SOLO esta capa. Las otras no se enteran.
// =============================================================
// La base de datos abierta, compartida
import { bd } from "./conexion.js";
// Las columnas que se leen. "AS" les cambia el nombre: en la base de datos
// van con guion bajo (watts_antes) y en JSON con mayuscula (wattsAntes)
const COLUMNAS = `id, nombre, categoria, precio,
watts_antes AS wattsAntes, watts_despues AS wattsDespues, horas_dia AS horasDia`;
// listar: todos los productos, o solo los de una categoria.
// categoria llega undefined si no se pidio filtro
export function listar(categoria) {
    // Si llego una categoria, filtra con WHERE
    if (categoria) {
        // El ? es un "hueco": all(categoria) lo llena con la categoria.
        // PARA QUE: nunca se pega el texto del usuario dentro del SQL (evita la inyeccion SQL)
        return bd.prepare(`SELECT ${COLUMNAS} FROM productos WHERE categoria = ? ORDER BY id`).all(categoria);
    }
    // Sin filtro: todos. all = trae TODAS las filas (un arreglo)
    return bd.prepare(`SELECT ${COLUMNAS} FROM productos ORDER BY id`).all();
}
// buscar: un producto por su id, o undefined si no existe
export function buscar(id) {
    // get = trae UNA fila
    return bd.prepare(`SELECT ${COLUMNAS} FROM productos WHERE id = ?`).get(id);
}
// crear: inserta un producto nuevo y devuelve el id que le puso SQLite
export function crear(producto) {
    // run: ejecuta una instruccion que NO trae filas (INSERT, UPDATE, DELETE).
    // Los 6 ? se llenan en orden con los 6 valores
    const resultado = bd.prepare(`INSERT INTO productos
(nombre, categoria, precio, watts_antes, watts_despues, horas_dia)
VALUES (?, ?, ?, ?, ?, ?)`)
        .run(producto.nombre, producto.categoria, producto.precio,
            producto.wattsAntes, producto.wattsDespues, producto.horasDia);
    // lastInsertRowid = el id de la fila nueva. Number() lo deja como numero normal
    return Number(resultado.lastInsertRowid);
}
// actualizar: cambia todos los datos de un producto.
// Devuelve true si lo encontro y lo cambio, false si no existia
export function actualizar(id, producto) {
    // run llena los ? en orden; el ultimo es el id del WHERE
    const resultado = bd.prepare(`UPDATE productos
SET nombre = ?, categoria = ?, precio = ?, watts_antes = ?, watts_despues = ?, horas_dia = ?
WHERE id = ?`)
        .run(producto.nombre, producto.categoria, producto.precio,
            producto.wattsAntes, producto.wattsDespues, producto.horasDia, id);
    // changes = cuantas filas cambiaron: 1 si existia, 0 si no
    return resultado.changes > 0;
}
// eliminar: borra un producto. Devuelve true si lo borro, false si no existia
export function eliminar(id) {
    // Borra la fila cuyo id coincida
    const resultado = bd.prepare("DELETE FROM productos WHERE id = ?").run(id);
    // changes = cuantas filas se borraron: 1 si existia, 0 si no
    return resultado.changes > 0;
}