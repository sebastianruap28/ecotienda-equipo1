// =============================================================
// CAPA 2 · SERVICIOS: pedidoServicio.js
// QUE hace: las REGLAS DEL NEGOCIO de los pedidos: validar el pedido
// y calcular el total y el ahorro con los precios de la base de datos.
// PARA QUE: el total lo calcula la API, no la pagina. Asi nadie puede
// mandar un pedido con un precio inventado.
// =============================================================
// El repositorio de pedidos (para guardar) y el de productos (para leer los precios)
import * as pedidoRepositorio from "../repositorios/pedidoRepositorio.js";
import * as productoRepositorio from "../repositorios/productoRepositorio.js";
import { ahorroPesosMes } from "./productoServicio.js";
// --- Lo que usa la capa de rutas ---
// listarPedidos: todos los pedidos con sus productos
export function listarPedidos() {
    return pedidoRepositorio.listar();
}
// crearPedido: valida, calcula el total y guarda.
// datos = { cliente: "Ana", items: [ { id: 1, cantidad: 2 }, ... ] }
// Devuelve { errores } si algo esta mal, o { pedido } si se guardo
export function crearPedido(datos) {
    // La lista de errores empieza vacia
    const errores = [];
    // El cliente: obligatorio, de maximo 60 letras
    if (typeof datos.cliente !== "string" || datos.cliente.trim() === "" || datos.cliente.trim().length > 60) {
        errores.push("El nombre del cliente es obligatorio y tiene maximo 60 caracteres.");
    }
    // Los items: un arreglo con al menos un producto. Array.isArray = es un arreglo?
    if (!Array.isArray(datos.items) || datos.items.length === 0) {
        errores.push("El pedido debe tener al menos un producto.");
        // Sin productos no hay nada mas que revisar: devuelve los errores ya
        return { errores };
    }
    // Arma el detalle del pedido y suma el total y el ahorro
    const detalles = [];
    // Acumuladores: empiezan en 0 y van sumando en el bucle
    let total = 0;
    let ahorroMes = 0;
    // BUCLE: revisa cada item del carrito
    for (const item of datos.items) {
        // La cantidad: un entero de 1 o mas
        if (!Number.isInteger(item.cantidad) || item.cantidad < 1) {
            errores.push(`La cantidad del producto ${item.id} debe ser un numero entero mayor que 0.`);
            // continue = salta al siguiente item
            continue;
        }
        // Busca el producto en la base de datos, con su precio REAL
        const producto = productoRepositorio.buscar(item.id);
        // Si no existe, es un error
        if (!producto) {
            errores.push(`El producto ${item.id} no existe.`);
            continue;
        }
        // Agrega la linea al detalle: copia el nombre y el precio de ese momento
        detalles.push({
            productoId: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad:
                item.cantidad
        });
        // Suma al total: precio x cantidad
        total += producto.precio * item.cantidad;
        // Suma al ahorro: ahorro de un equipo x cantidad
        ahorroMes += ahorroPesosMes(producto) * item.cantidad;
    }
    // Si hubo errores en algun item, no guarda nada
    if (errores.length > 0) {
        return { errores };
    }
    // Arma el pedido. new Date().toISOString() = la fecha y hora de ahora, como texto
    const pedido = { cliente: datos.cliente.trim(), fecha: new Date().toISOString(), total, ahorroMes };
    // Le pide al repositorio que lo guarde; devuelve el id
    const id = pedidoRepositorio.crear(pedido, detalles);
    // Devuelve el pedido guardado, con su id, sus productos y en cuantos meses se paga
    return {
        pedido: {
            id,
            ...pedido,
            mesesRetorno: ahorroMes > 0 ? Math.ceil(total / ahorroMes) : null,
            productos: detalles
        }
    };
}
