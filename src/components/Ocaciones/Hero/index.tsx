import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface CategoriaRecuadro {
    id: string;
    titulo: string;
    subtitulo: string;
    descripcion: string;
    href: string;
    etiqueta: string;
}

function Hero() {
    // Categorías preparadas para activar a futuro:
    // 14 de febrero, flores amarillas, acompañamientos, holidays, resumen año, cumpleaños, aniversarios
    const categoriasActivas: CategoriaRecuadro[] = [
        {
            id: "holidays",
            titulo: "Holidays",
            subtitulo: "Edición de Temporada",
            descripcion:
                "Diseños florales creados para celebrar las fiestas y encuentros especiales con un estilo cálido y memorable.",
            href: "/holidays",
            etiqueta: "Temporada Especial",
        },
        // {
        //     id: "14-de-febrero",
        //     titulo: "14 de Febrero",
        //     subtitulo: "San Valentín",
        //     descripcion: "Detalles románticos para expresar lo que sientes.",
        //     href: "#14-de-febrero",
        //     etiqueta: "Especial",
        // },
        // {
        //     id: "flores-amarillas",
        //     titulo: "Flores Amarillas",
        //     subtitulo: "Luz y Alegría",
        //     descripcion: "Arreglos vibrantes llenos de energía positiva.",
        //     href: "#flores-amarillas",
        //     etiqueta: "Colección",
        // },
        // {
        //     id: "acompanamientos",
        //     titulo: "Acompañamientos",
        //     subtitulo: "Complementos",
        //     descripcion: "Detalles adicionales para elevar cada entrega.",
        //     href: "#acompanamientos",
        //     etiqueta: "Extras",
        // },
        // {
        //     id: "resumen-ano",
        //     titulo: "Resumen Año",
        //     subtitulo: "Retrospectiva",
        //     descripcion: "Celebra los momentos que marcaron el año.",
        //     href: "#resumen-ano",
        //     etiqueta: "Especial",
        // },
        // {
        //     id: "cumpleanos",
        //     titulo: "Cumpleaños",
        //     subtitulo: "Celebración",
        //     descripcion: "Composiciones frescas para festejar su día.",
        //     href: "#cumpleanos",
        //     etiqueta: "Ocasiones",
        // },
        // {
        //     id: "aniversarios",
        //     titulo: "Aniversarios",
        //     subtitulo: "Historia Compartida",
        //     descripcion: "Diseños elegantes para conmemorar cada etapa.",
        //     href: "#aniversarios",
        //     etiqueta: "Ocasiones",
        // },
    ];

    const esUnico = categoriasActivas.length === 1;

    return (
        <section className="bg-[#FDFBF7] py-14 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 border-b border-stone-200/70">
            <div className="max-w-7xl mx-auto">
                {/* Encabezado editorial */}
                <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-stone-400 font-bold">
                        Selección por Ocasión
                    </p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic text-stone-800 leading-tight">
                        Momentos que Florecen
                    </h1>
                    <p className="text-stone-500 font-light text-sm sm:text-base leading-relaxed">
                        Explora nuestra propuesta destacada y salta directamente a la sección correspondiente.
                    </p>
                </div>

                {/* Contenedor de recuadros centrado si solo hay uno y en grid cuando haya más */}
                <div
                    className={
                        esUnico
                            ? "flex justify-center"
                            : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                    }
                >
                    {categoriasActivas.map((item) => {
                        const esInterno = item.href.startsWith("#");

                        const contenidoRecuadro = (
                            <div className="group relative flex flex-col justify-between h-full min-h-[240px] sm:min-h-[270px] bg-white border border-stone-200/90 hover:border-[#CCADA1] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden">
                                {/* Acento decorativo superior */}
                                <div className="flex items-center justify-between gap-4">
                                    <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.22em] text-stone-500 font-bold bg-[#FDFBF7] border border-stone-200/80 px-3.5 py-1.5 rounded-full">
                                        <Sparkles size={13} className="text-[#b89284]" />
                                        {item.etiqueta}
                                    </span>

                                    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#FDFBF7] border border-stone-200 text-stone-700 group-hover:bg-[#D9BDB2] group-hover:border-[#D9BDB2] group-hover:text-stone-900 transition-all duration-300">
                                        <ArrowUpRight
                                            size={18}
                                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />
                                    </span>
                                </div>

                                {/* Título y descripción del recuadro */}
                                <div className="my-6 space-y-2.5">
                                    <p className="text-xs uppercase tracking-[0.2em] text-stone-400 font-semibold">
                                        {item.subtitulo}
                                    </p>
                                    <h2 className="text-3xl sm:text-4xl font-serif italic text-stone-800 group-hover:text-stone-900 transition-colors">
                                        {item.titulo}
                                    </h2>
                                    <p className="text-stone-500 font-light text-sm sm:text-base leading-relaxed max-w-xl">
                                        {item.descripcion}
                                    </p>
                                </div>

                                {/* Barra inferior de acción */}
                                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs uppercase tracking-[0.2em] font-bold text-stone-700">
                                    <span>Ver sección</span>
                                    <span className="h-[2px] w-10 bg-[#D9BDB2] group-hover:w-16 transition-all duration-300" />
                                </div>
                            </div>
                        );

                        const enlaceClases = `block w-full ${
                            esUnico ? "max-w-md lg:max-w-lg" : ""
                        } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CCADA1] rounded-2xl`;

                        return esInterno ? (
                            <a
                                key={item.id}
                                href={item.href}
                                className={enlaceClases}
                            >
                                {contenidoRecuadro}
                            </a>
                        ) : (
                            <Link
                                key={item.id}
                                href={item.href}
                                className={enlaceClases}
                            >
                                {contenidoRecuadro}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Hero;