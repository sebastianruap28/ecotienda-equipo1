// =============================================================
// CAPA 1 · RUTAS: pedidoRutas.js
// QUE hace: recibe las peticiones HTTP de pedidos y responde en
// JSON con el codigo de estado correcto (200, 201, 400).
// PARA QUE: el carrito del frontend guarda aqui los pedidos.
// =============================================================
// Router: un grupo de rutas
import { Router } from "express";
// Las funciones de la capa de abajo: el servicio de pedidos
import * as servicio from "../servicios/pedidoServicio.js";
// Crea el grupo de rutas de pedidos (todas quedan debajo de /api/pedidos)
const rutas = Router();
// GET /api/pedidos -> todos los pedidos, con sus productos
rutas.get("/", (req, res) => {
    // 200 = la lista de pedidos
    res.json(servicio.listarPedidos());
});
// POST /api/pedidos -> guarda un pedido con los productos del carrito
rutas.post("/", (req, res) => {
    // req.body = { cliente, items: [ { id, cantidad } ] }
    const resultado = servicio.crearPedido(req.body ?? {});
    // 400 = el pedido esta mal (sin cliente, sin productos o un producto que no existe)
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    // 201 = creado: responde con el pedido guardado
    res.status(201).json(resultado.pedido);
});
// Lo que entrega este archivo: el grupo de rutas
export default rutas;