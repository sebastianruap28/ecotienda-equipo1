// =============================================================
// app/page.js: la pagina de INICIO (direccion /)
// QUE hace: muestra el efecto de El Nino 2026 en el precio de la
// energia y por que conviene un equipo eficiente.
// PARA QUE: es la portada de la tienda (la de la EA2, ahora en React).
// En Next.js, cada carpeta de app/ con un page.js es una pagina.
// =============================================================

// Link: enlace de Next.js
import Link from "next/link";
// El componente del encabezado. @ = la carpeta front/ (se configura en jsconfig.json)
import Encabezado from "@/components/Encabezado";

// Las ventajas, como un arreglo de objetos: se dibujan con map
const VENTAJAS = [
    { titulo: "Gasta menos por lo mismo", texto: "Un bombillo LED de 12 W alumbra como uno de 100 W y gasta 88 % menos energía." },
    { titulo: "Se paga solo", texto: "Lo que deja de pagar cada mes en la factura devuelve el valor del equipo en pocos meses." },
    { titulo: "Ayuda a los embalses", texto: "Si baja la demanda, se usa menos agua de los embalses y se prenden menos plantas térmicas." },
];

// Inicio: el componente de la pagina. No usa estado: no necesita "use client"
export default function Inicio() {
    return (
        // <> </> = un FRAGMENTO: agrupa sin agregar una etiqueta de mas
        <>
            {/* El componente Encabezado con sus 3 PROPS */}
            <Encabezado
                titulo="Menos kilovatios, menos factura"
                subtitulo="Equipos eficientes para pagar menos energía mientras dura El Niño 2026."
                paginaActual="/"
            />

            <main>
                <section className="intro">
                    <h2>¿Qué le hizo El Niño al precio de la energía?</h2>
                    <p>
                        Cerca del 70 % de la electricidad de Colombia sale de hidroeléctricas. Cuando El Niño trae
                        menos lluvia, los embalses bajan, hay que prender plantas térmicas, que son más caras, y el
                        precio de la energía en bolsa sube.
                    </p>
                    <p>
                        Según XM, el precio promedio de bolsa pasó de <strong>250,3 COP/kWh</strong> en agosto de 2025
                        a <strong>946,6 COP/kWh</strong> en agosto de 2026. El Ideam calcula en más del{" "}
                        <strong>95 %</strong> la probabilidad de que El Niño siga y se fortalezca en el segundo semestre
                        de 2026.
                    </p>
                </section>

                <section>
                    <h2>El Niño 2026 en tres cifras</h2>
                    <div className="datos">
                        <p className="dato"><strong>946,6</strong> COP/kWh: precio promedio de bolsa en agosto de 2026</p>
                        <p className="dato"><strong>+278 %</strong> frente a agosto de 2025</p>
                        <p className="dato"><strong>95 %</strong> de probabilidad de que El Niño se fortalezca</p>
                    </div>
                </section>

                <section>
                    <h2>Por qué conviene un equipo eficiente</h2>
                    <div className="tarjetas">
                        {/* map: una tarjeta por ventaja. key = el titulo, que no se repite */}
                        {VENTAJAS.map(({ titulo, texto }) => (
                            <article className="tarjeta" key={titulo}>
                                <h3>{titulo}</h3>
                                <p>{texto}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <div className="aviso">
                    <p>Cada producto del catálogo dice cuánto ahorra al mes y en cuántos meses se paga.</p>
                    {/* Link con estilo de boton */}
                    <Link className="boton" href="/catalogo">Ver el catálogo</Link>
                </div>
            </main>
        </>
    );
}