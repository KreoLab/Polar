"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { MessageCircle, Sparkles, Star } from "lucide-react";
import PinoUno from "@/assets/Holiday/PinoUno.jpeg";
import PinoDos from "@/assets/Holiday/PinoDos.jpeg";
import PinoTres from "@/assets/Holiday/PinoTres.jpeg";
import PinoCuatro from "@/assets/Holiday/PinoCuatro.jpeg";

interface PinoProducto {
    id: number;
    nombre: string;
    precio: string;
    imagen: StaticImageData;
    mensajeWhats: string;
}

function Pinos() {
    const telefono = "525512345678"; // Reemplaza con tu número real de WhatsApp

    const pinos: PinoProducto[] = [
        {
            id: 1,
            nombre: "Pino I",
            precio: "$1,450",
            imagen: PinoUno,
            mensajeWhats: "Hola, me interesa el Pino I ($1,450) de Navidad POLAR.",
        },
        {
            id: 2,
            nombre: "Pino II",
            precio: "$1,600",
            imagen: PinoDos,
            mensajeWhats: "Hola, me interesa el Pino II ($1,600) de Navidad POLAR.",
        },
        {
            id: 3,
            nombre: "Pino III",
            precio: "$1,500",
            imagen: PinoTres,
            mensajeWhats: "Hola, me interesa el Pino III ($1,500) de Navidad POLAR.",
        },
        {
            id: 4,
            nombre: "Pino IV",
            precio: "$1,800",
            imagen: PinoCuatro,
            mensajeWhats: "Hola, me interesa el Pino IV ($1,800) de Navidad POLAR.",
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
                        Pinos de Mesa
                    </h2>
                    <div className="flex items-center justify-center gap-3 pt-1">
                        <span className="h-[1px] w-12 bg-[#D9BDB2]" />
                        <span className="text-xs uppercase tracking-[0.25em] text-stone-400 font-semibold">
                            Edición Navideña
                        </span>
                        <span className="h-[1px] w-12 bg-[#D9BDB2]" />
                    </div>
                </div>

                {/* Grid responsivo: 1 col en celular, 2 cols (2 arriba y 2 abajo) en tablet, laptop y PC */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-14 lg:gap-y-16">
                    {pinos.map((pino) => {
                        const linkWhats = `https://wa.me/${telefono}?text=${encodeURIComponent(
                            pino.mensajeWhats
                        )}`;

                        return (
                            <article
                                key={pino.id}
                                className="group flex flex-col justify-between bg-white border border-stone-200/90 hover:border-[#CCADA1] rounded-2xl p-5 sm:p-7 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-500"
                            >
                                <div className="space-y-6">
                                    {/* Contenedor de imagen */}
                                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#FDFBF7] border border-stone-200/70">
                                        <Image
                                            src={pino.imagen}
                                            alt={pino.nombre}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                            priority={pino.id <= 2}
                                        />
                                    </div>

                                    {/* Solo nombre con número romano y precio */}
                                    <div className="flex items-baseline justify-between gap-4 border-b border-stone-200/70 pb-3">
                                        <h3 className="text-2xl sm:text-3xl font-serif text-stone-800">
                                            {pino.nombre}
                                        </h3>
                                        <span className="text-2xl sm:text-3xl font-serif italic text-[#9E2A2B] whitespace-nowrap">
                                            {pino.precio}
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

export default Pinos;