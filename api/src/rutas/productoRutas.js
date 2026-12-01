// =============================================================
// CAPA 1 · RUTAS: productoRutas.js
// QUE hace: recibe las peticiones HTTP de productos y responde en
// JSON con el codigo de estado correcto (200, 201, 400, 404).
// PARA QUE: separar la parte "web" de las reglas. Esta capa NO
// valida, NO calcula y NO escribe SQL: se lo pide al servicio.
// =============================================================
// Router: un grupo de rutas que despues se conecta en el servidor
import { Router } from "express";
// Las funciones de la capa de abajo: el servicio de productos
import * as servicio from "../servicios/productoServicio.js";
// Crea el grupo de rutas de productos (todas quedan debajo de /api/productos)
const rutas = Router();
// GET /api/productos -> todos los productos
// GET /api/productos?categoria=solar -> solo los de esa categoria
rutas.get("/", (req, res) => {
    // req.query.categoria = lo que va despues de ?categoria= en la URL (o undefined)
    const categoria = req.query.categoria;
    // Si mandaron una categoria que no existe, la peticion esta mal: 400
    if (categoria && !servicio.CATEGORIAS.includes(categoria)) {
        return res.status(400).json({
            errores: [`La categoria debe ser una de estas: ${servicio.CATEGORIAS.join(", ")}.`]
        });
    }
    // res.json: responde con los datos en JSON. Codigo 200 por defecto
    res.json(servicio.listarProductos(categoria));
});
// GET /api/productos/3 -> un producto
rutas.get("/:id", (req, res) => {
    // req.params.id = lo que va en lugar de :id en la URL. Llega como texto ("3"):
    // Number lo convierte en numero (3)
    const producto = servicio.obtenerProducto(Number(req.params.id));
    // !producto = no llego nada: el producto no existe
    if (!producto) {
        // 404 = no existe
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    // 200 = encontrado: responde con el producto
    res.json(producto);
});
// POST /api/productos -> crea un producto con el JSON del cuerpo
rutas.post("/", (req, res) => {
    // req.body = el JSON que llego. ?? {} = si llego sin cuerpo, un objeto vacio
    const resultado = servicio.crearProducto(req.body ?? {});
    // Si el servicio devolvio errores, los datos estan mal
    if (resultado.errores) {
        // 400 = la peticion esta mal hecha (datos malos)
        return res.status(400).json({ errores: resultado.errores });
    }
    // 201 = creado: responde con el producto nuevo, con su id
    res.status(201).json(resultado.producto);
});
// PUT /api/productos/3 -> modifica un producto
rutas.put("/:id", (req, res) => {
    // req.params.id = cual producto; req.body = los datos nuevos
    const resultado = servicio.actualizarProducto(Number(req.params.id), req.body ?? {});
    // 400 = los datos nuevos estan mal
    if (resultado.errores) {
        return res.status(400).json({ errores: resultado.errores });
    }
    // 404 = ese id no existe (el servicio devolvio un objeto vacio)
    if (!resultado.producto) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    // 200 = modificado: responde con el producto actualizado
    res.json(resultado.producto);
});
// DELETE /api/productos/3 -> borra un producto
rutas.delete("/:id", (req, res) => {
    // Number convierte el id de texto a numero
    const id = Number(req.params.id);
    // eliminarProducto devuelve false si no existia: entonces 404
    if (!servicio.eliminarProducto(id)) {
        return res.status(404).json({ error: "Producto no encontrado" });
    }
    // 200 = borrado: responde con un mensaje que dice cual se borro
    res.json({ mensaje: "Producto eliminado", id });
});
// Lo que entrega este archivo: el grupo de rutas
export default rutas;