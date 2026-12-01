// =============================================================
// CAPA 2 · SERVICIOS: productoServicio.js
// QUE hace: las REGLAS DEL NEGOCIO de los productos: validar los
// datos y calcular cuanto ahorra cada equipo.
// PARA QUE: que las reglas esten en un solo lugar. Esta capa no sabe
// de URL ni de codigos HTTP, y no escribe SQL.
// =============================================================

// Las funciones de la capa de abajo: el repositorio de productos
import * as repositorio from "../repositorios/productoRepositorio.js";

// --- Constantes del negocio ---
// Lo que cuesta 1 kWh, en pesos (tarifa de ejemplo)
const TARIFA = 950;
// Dias de un mes
const DIAS_MES = 30;
// Las categorias que acepta la tienda. export = el filtro de las rutas las puede revisar
export const CATEGORIAS = ["iluminacion", "climatizacion", "cocina", "solar"];

// --- Calculos del ahorro (las mismas formulas de la Evidencia 2) ---

// ahorroKwhMes: cuantos kWh ahorra un producto en un mes.
// (W antes - W despues) x horas al dia x 30 dias / 1000
// Ejemplo con el bombillo: (100 - 12) x 5 x 30 / 1000 = 13.2 kWh
function ahorroKwhMes(producto) {
    const kwh = (producto.wattsAntes - producto.wattsDespues) * producto.horasDia * DIAS_MES / 1000;
    // Redondea a 1 decimal: 13.2 (Math.round(132) / 10)
    return Math.round(kwh * 10) / 10;
}

// ahorroPesosMes: cuantos pesos ahorra un producto en un mes, sin decimales.
// export = el servicio de pedidos tambien la usa
// Ejemplo con el bombillo: 13.2 x 950 = 12540 pesos
export function ahorroPesosMes(producto) {
    return Math.round(ahorroKwhMes(producto) * TARIFA);
}

// conAhorro: le agrega a un producto sus calculos de ahorro
function conAhorro(producto) {
    // Cuanto ahorra al mes, en pesos
    const ahorroMes = ahorroPesosMes(producto);
    // { ...producto, ... } = un objeto nuevo con todos los datos del producto, mas los calculos
    return {
        ...producto,
        ahorroKwhMes: ahorroKwhMes(producto),
        ahorroPesosMes: ahorroMes,
        // Meses en que se paga solo. Math.ceil redondea HACIA ARRIBA.
        // Si no ahorra nada (0), no se puede dividir: queda null
        mesesRetorno: ahorroMes > 0 ? Math.ceil(producto.precio / ahorroMes) : null
    };
}

// validar: revisa los datos de un producto. Devuelve una LISTA de errores
// (vacia [] si todo esta bien)
function validar(datos) {
    // La lista empieza vacia; cada regla que no se cumple le agrega un mensaje
    const errores = [];
    // El nombre: obligatorio, de maximo 80 letras. trim() quita los espacios de los extremos
    if (typeof datos.nombre !== "string" || datos.nombre.trim() === "" || datos.nombre.trim().length > 80) {
        errores.push("El nombre es obligatorio y tiene maximo 80 caracteres.");
    }
    // La categoria: debe ser una de las 4. includes = esta en la lista?
    if (!CATEGORIAS.includes(datos.categoria)) {
        errores.push(`La categoria debe ser una de estas: ${CATEGORIAS.join(", ")}.`);
    }
    // El precio: un numero entero mayor que 0. Number.isInteger(9500) = true; (9500.5) = false
    if (!Number.isInteger(datos.precio) || datos.precio <= 0) {
        errores.push("El precio debe ser un numero entero mayor que 0.");
    }
    // La potencia del equipo viejo: un numero, 0 o mas
    if (typeof datos.wattsAntes !== "number" || datos.wattsAntes < 0) {
        errores.push("La potencia del equipo que reemplaza (wattsAntes) debe ser un numero mayor o igual que 0.");
    }
    // La potencia del equipo nuevo: un numero, 0 o mas, y que no gaste MAS que el viejo
    if (typeof datos.wattsDespues !== "number" || datos.wattsDespues < 0) {
        errores.push("La potencia del equipo nuevo (wattsDespues) debe ser un numero mayor o igual que 0.");
    } else if (typeof datos.wattsAntes === "number" && datos.wattsDespues > datos.wattsAntes) {
        // Regla de la tienda: solo se venden equipos que ahorran
        errores.push("El equipo nuevo no puede gastar mas que el que reemplaza: no ahorraria energia.");
    }
    // Las horas de uso al dia: mas de 0 y maximo 24
    if (typeof datos.horasDia !== "number" || datos.horasDia <= 0 || datos.horasDia > 24) {
        errores.push("Las horas de uso al dia (horasDia) deben ser un numero mayor que 0 y maximo 24.");
    }
    // Devuelve la lista: vacia = todo bien
    return errores;
}

// limpiar: arma el producto solo con los 6 datos de la tabla (ignora cualquier otro que llegue)
function limpiar(datos) {
    return {
        nombre: datos.nombre.trim(),
        categoria: datos.categoria,
        precio: datos.precio,
        wattsAntes: datos.wattsAntes,
        wattsDespues: datos.wattsDespues,
        horasDia: datos.horasDia
    };
}

// --- Lo que usa la capa de rutas (por eso lleva export) ---

// listarProductos: todos, o los de una categoria, cada uno con su ahorro
export function listarProductos(categoria) {
    // map: aplica conAhorro a cada producto de la lista
    return repositorio.listar(categoria).map(conAhorro);
}

// obtenerProducto: uno, o undefined si no existe
export function obtenerProducto(id) {
    // Le pide el producto al repositorio (la capa de abajo)
    const producto = repositorio.buscar(id);
    // condicion ? si : no
    return producto ? conAhorro(producto) : undefined;
}

// crearProducto: valida y guarda.
// Devuelve { errores } si algo esta mal, o { producto } si se creo
export function crearProducto(datos) {
    // Revisa las reglas
    const errores = validar(datos);
    // Si hay al menos un error, no guarda nada y devuelve los errores
    if (errores.length > 0) {
        return { errores };
    }
    // Deja solo los datos de la tabla
    const producto = limpiar(datos);
    // Le pide al repositorio que lo guarde; el repositorio devuelve el id nuevo
    const id = repositorio.crear(producto);
    // Devuelve el producto creado, con su id y su ahorro
    return { producto: conAhorro({ id, ...producto }) };
}

// actualizarProducto: valida y cambia.
// Devuelve { errores }, { producto } o {} (objeto vacio) si el producto no existe
export function actualizarProducto(id, datos) {
    const errores = validar(datos);
    if (errores.length > 0) {
        return { errores };
    }
    const producto = limpiar(datos);
    // El repositorio hace el UPDATE y dice si el producto existia
    const existia = repositorio.actualizar(id, producto);
    // Si no existia, objeto vacio: la ruta respondera 404
    return existia ? { producto: conAhorro({ id, ...producto }) } : {};
}

// eliminarProducto: true si lo borro, false si no existia
export function eliminarProducto(id) {
    // No hay reglas para borrar: se lo pide directo al repositorio
    return repositorio.eliminar(id);
}