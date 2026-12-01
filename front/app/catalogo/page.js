// =============================================================
// app/catalogo/page.js: la pagina del CATALOGO (direccion /catalogo)
// QUE hace: carga los productos desde la API, los muestra con
// TarjetaProducto, los filtra con Filtros y maneja el Carrito.
// Al confirmar, envia el pedido a la API con POST.
// PARA QUE: es la tienda: aqui se elige y se compra.
// =============================================================

// "use client" = esta pagina corre en el navegador: usa estado, efectos y fetch
"use client";

// useState = la memoria de la pagina; useEffect = codigo que se ejecuta al cargar
import { useState, useEffect } from "react";
// Los 4 componentes
import Encabezado from "@/components/Encabezado";
import Filtros from "@/components/Filtros";
import TarjetaProducto from "@/components/TarjetaProducto";
import Carrito from "@/components/Carrito";
// Las funciones que llaman a la API (modulo lib/api.js)
import { obtenerProductos, crearPedido } from "@/lib/api";
// La funcion para escribir pesos
import { pesos } from "@/lib/formato";

// sinTildes: "Lámpara" -> "lampara", para buscar sin importar tildes ni mayusculas
function sinTildes(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export default function Catalogo() {
    // --- ESTADO de la pagina: cada useState devuelve [valor, funcion para cambiarlo] ---
    // Los productos que llegaron de la API (empieza vacio)
    const [productos, setProductos] = useState([]);
    // La categoria elegida en los filtros
    const [categoria, setCategoria] = useState("todas");
    // Lo escrito en el buscador
    const [texto, setTexto] = useState("");
    // El carrito: [ { producto, cantidad } ]
    const [carrito, setCarrito] = useState([]);
    // true mientras se esperan los productos
    const [cargando, setCargando] = useState(true);
    // El mensaje de error si la API no responde ("" = sin error)
    const [error, setError] = useState("");
    // El mensaje del carrito: { tipo: "exito" | "error", texto }
    const [mensaje, setMensaje] = useState(null);
    // true mientras se guarda el pedido
    const [enviando, setEnviando] = useState(false);

    // --- EFECTO: carga los productos desde la API ---
    // Se ejecuta al abrir la pagina y cada vez que cambia la categoria ([categoria])
    useEffect(() => {
        // async = la funcion espera la respuesta de la API
        async function cargar() {
            setCargando(true);
            setError("");
            // try/catch = manejo de errores: si la API no responde, cae en el catch
            try {
                // await = espera los productos. El filtro lo hace la API (?categoria=)
                const datos = await obtenerProductos(categoria);
                setProductos(datos);
            } catch {
                // Mensaje claro en vez de una pagina en blanco
                setError("No se pudo conectar con la API. Revise que esté prendida: npm run dev en la carpeta api.");
                setProductos([]);
            } finally {
                // finally = se ejecuta siempre, haya error o no
                setCargando(false);
            }
        }
        cargar();
    }, [categoria]);

    // El buscador: filtra en el navegador los productos que ya llegaron.
    // filter = deja solo los que cumplen la condicion
    const visibles = productos.filter((p) => sinTildes(p.nombre).includes(sinTildes(texto)));

    // agregar: suma un producto al carrito (o le sube la cantidad si ya estaba)
    function agregar(producto) {
        setMensaje(null);
        // setCarrito con una funcion: recibe el carrito anterior y devuelve el nuevo
        setCarrito((anterior) => {
            // find = busca si el producto ya esta en el carrito
            const yaEsta = anterior.find((item) => item.producto.id === producto.id);
            if (yaEsta) {
                // Si ya esta, un carrito nuevo con la cantidad + 1 en ese producto
                return anterior.map((item) =>
                    item.producto.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
                );
            }
            // Si no esta, lo agrega al final con cantidad 1
            return [...anterior, { producto, cantidad: 1 }];
        });
    }

    // confirmar: envia el pedido a la API con POST /api/pedidos
    async function confirmar(cliente) {
        setEnviando(true);
        try {
            // El cuerpo del pedido: el cliente y, de cada item, solo el id y la cantidad.
            // El precio NO se manda: la API lo toma de la base de datos
            const pedido = await crearPedido({
                cliente,
                items: carrito.map(({ producto, cantidad }) => ({ id: producto.id, cantidad })),
            });
            // Salio bien: vacia el carrito y muestra el numero del pedido
            setCarrito([]);
            setMensaje({ tipo: "exito", texto: `Pedido #${pedido.id} guardado a nombre de ${pedido.cliente}. Total: ${pesos(pedido.total)}.` });
        } catch (e) {
            // La API respondio 400, o no responde: muestra el error
            setMensaje({ tipo: "error", texto: e.message || "No se pudo guardar el pedido." });
        } finally {
            setEnviando(false);
        }
    }

    return (
        <>
            <Encabezado
                titulo="Catálogo"
                subtitulo="Los productos vienen de la API. Cada uno dice cuánto ahorra al mes, con una tarifa de 950 COP/kWh."
                paginaActual="/catalogo"
            />

            <main>
                {/* Filtros recibe el estado y las funciones que lo cambian */}
                <Filtros categoriaActual={categoria} alElegir={setCategoria} texto={texto} alBuscar={setTexto} />

                <div className="catalogo">
                    <div>
                        {/* Tres casos: cargando, error, o la lista */}
                        {cargando && <p>Cargando productos desde la API...</p>}
                        {error && <p className="error">{error}</p>}
                        {!cargando && !error && visibles.length === 0 && (
                            <p className="aviso">No hay productos que coincidan con la búsqueda.</p>
                        )}
                        <div className="tarjetas">
                            {/* Una TarjetaProducto por producto. key = el id */}
                            {visibles.map((producto) => (
                                <TarjetaProducto key={producto.id} producto={producto} alAgregar={agregar} />
                            ))}
                        </div>
                    </div>

                    <Carrito
                        items={carrito}
                        alVaciar={() => setCarrito([])}
                        alConfirmar={confirmar}
                        mensaje={mensaje}
                        enviando={enviando}
                    />
                </div>
            </main>
        </>
    );
}