"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { MessageCircle, Sparkles, Star } from "lucide-react";
import CoronaUno from "@/assets/Holiday/CoronaUno.jpeg";
import CoronaDos from "@/assets/Holiday/CoronaDos.jpeg";
import CoronaTres from "@/assets/Holiday/CoronaTres.jpeg";
import CoronaCuatro from "@/assets/Holiday/CoronaCuatro.jpeg";
import CoronaCinco from "@/assets/Holiday/CoronaCinco.jpeg";

interface CoronaProducto {
    id: number;
    nombre: string;
    precio: string;
    imagen: StaticImageData;
    mensajeWhats: string;
}

function Corona() {
    const telefono = "525512345678"; // Reemplaza con tu número real de WhatsApp

    const coronas: CoronaProducto[] = [
        {
            id: 1,
            nombre: "Corona I",
            precio: "$2,000",
            imagen: CoronaUno,
            mensajeWhats: "Hola, me interesa la Corona I ($1,850) de Navidad POLAR.",
        },
        {
            id: 2,
            nombre: "Corona II",
            precio: "$1,700",
            imagen: CoronaDos,
            mensajeWhats: "Hola, me interesa la Corona II ($1,700) de Navidad POLAR.",
        },
        {
            id: 3,
            nombre: "Corona III",
            precio: "$1,600",
            imagen: CoronaTres,
            mensajeWhats: "Hola, me interesa la Corona III ($1,600) de Navidad POLAR.",
        },
        {
            id: 4,
            nombre: "Corona IV",
            precio: "$2,300",
            imagen: CoronaCuatro,
            mensajeWhats: "Hola, me interesa la Corona IV ($2,300) de Navidad POLAR.",
        },
        {
            id: 5,
            nombre: "Corona V",
            precio: "$2,200",
            imagen: CoronaCinco,
            mensajeWhats: "Hola, me interesa la Corona V ($2,200) de Navidad POLAR.",
        },
    ];

    return (
        <section className="relative bg-[#FDFBF7] py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
            {/* Detalles decorativos navideños sutiles en las esquinas */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-8 left-4 sm:left-8 text-[#D9BDB2]/45"
            >
                <Star size={96} strokeWidth={1} />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 -right-8 text-[#B91C1C]/10 hidden lg:block"
            >
                <Star size={140} strokeWidth={1} />
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Encabezado de la sección */}
                <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20 space-y-3">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200/80 text-[11px] uppercase tracking-[0.25em] text-stone-500 font-bold">
                        <Sparkles size={13} className="text-[#B91C1C]" />
                        <span>Christmas Collection 2026</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic text-stone-800">
                        Coronas
                    </h2>
                    <div className="flex items-center justify-center gap-3 pt-1">
                        <span className="h-[1px] w-12 bg-[#D9BDB2]" />
                        <span className="text-xs uppercase tracking-[0.25em] text-stone-400 font-semibold">
                            Bienvenida de Temporada
                        </span>
                        <span className="h-[1px] w-12 bg-[#D9BDB2]" />
                    </div>
                </div>

                {/* Grid responsivo: 1 col en celular, 2 cols (2 arriba y 2 abajo) en tablet, laptop y PC */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-14 lg:gap-y-16">
                    {coronas.map((corona) => {
                        const linkWhats = `https://wa.me/${telefono}?text=${encodeURIComponent(
                            corona.mensajeWhats
                        )}`;

                        return (
                            <article
                                key={corona.id}
                                className="group flex flex-col justify-between bg-white border border-stone-200/90 hover:border-[#CCADA1] rounded-2xl p-5 sm:p-7 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-500"
                            >
                                <div className="space-y-6">
                                    {/* Contenedor de imagen */}
                                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#FDFBF7] border border-stone-200/70">
                                        <Image
                                            src={corona.imagen}
                                            alt={corona.nombre}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                            priority={corona.id <= 2}
                                        />
                                    </div>

                                    {/* Solo nombre con número romano y precio */}
                                    <div className="flex items-baseline justify-between gap-4 border-b border-stone-200/70 pb-3">
                                        <h3 className="text-2xl sm:text-3xl font-serif text-stone-800">
                                            {corona.nombre}
                                        </h3>
                                        <span className="text-2xl sm:text-3xl font-serif italic text-[#9E2A2B] whitespace-nowrap">
                                            {corona.precio}
                                        </span>
                                    </div>
                                </div>

                                {/* Botón consultar por WhatsApp */}
                                <div className="pt-6 mt-6">
                                    <a
                                        href={linkWhats}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 w-full bg-[#FDFBF7] border border-stone-200 py-4 rounded-full text-stone-700 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all duration-300 shadow-sm"
                                    >
                                        <MessageCircle size={18} strokeWidth={1.5} />
                                        <span className="text-xs uppercase tracking-[0.2em] font-bold">
                                            Consultar
                                        </span>
                                    </a>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Corona;