"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { MessageCircle, Sparkles, Star } from "lucide-react";
import CanastaUno from "@/assets/Holiday/CanastaUno.jpeg";
import CanastaDos from "@/assets/Holiday/CanastaDos.jpeg";
import CanastaTres from "@/assets/Holiday/CanastaTres.jpeg";
import CanastaCuatro from "@/assets/Holiday/CanastaCuatro.png";

interface CanastaProducto {
    id: number;
    nombre: string;
    tamanio: string;
    precio: string;
    imagen: StaticImageData;
    mensajeWhats: string;
}

function Canastas() {
    const telefono = "525549012124";
    const canastas: CanastaProducto[] = [
        {
            id: 1,
            nombre: "Canasta I",
            tamanio: "GRANDE",
            precio: "$2,750",
            imagen: CanastaUno,
            mensajeWhats: "Hola, me interesa la Canasta I Grande ($2,750) de la colección Navidad POLAR.",
        },
        {
            id: 2,
            nombre: "Canasta II",
            tamanio: "GRANDE",
            precio: "$2,550",
            imagen: CanastaDos,
            mensajeWhats: "Hola, me interesa la Canasta II Grande ($2,550) de la colección Navidad POLAR.",
        },
        {
            id: 3,
            nombre: "Canasta III",
            tamanio: "CHICA",
            precio: "$2,100",
            imagen: CanastaTres,
            mensajeWhats: "Hola, me interesa la Canasta III Chica ($2,100) de la colección Navidad POLAR.",
        },
        {
            id: 4,
            nombre: "Moet I",
            tamanio: "CHICA",
            precio: "$1,250",
            imagen: CanastaCuatro,
            mensajeWhats: "Hola, me interesa el Regalo I Chico ($1,250) de la colección Navidad POLAR.",
        },
    ];

    return (
        <section className="relative bg-[#FDFBF7] pb-16 sm:pb-20 lg:pb-24 overflow-hidden">
            {/* Detalles decorativos navideños */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-14 left-4 sm:left-8 text-[#D9BDB2]/45 hidden sm:block"
            >
                <Star size={105} strokeWidth={1} />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 -right-8 text-[#B91C1C]/10 hidden lg:block"
            >
                <Star size={140} strokeWidth={1} />
            </div>

            <div className="relative max-w-7xl mx-auto pt-16 sm:pt-20 lg:pt-24 px-4 sm:px-8 lg:px-12">
                {/* Encabezado de la sección */}
                <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20 space-y-3">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200/80 text-[11px] uppercase tracking-[0.25em] text-stone-500 font-bold">
                        <Sparkles size={13} className="text-[#B91C1C]" />
                        <span>Christmas Collection 2026</span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic text-stone-800">
                        Canastas y regalos
                    </h2>
                    <div className="flex items-center justify-center gap-3 pt-1">
                        <span className="h-[1px] w-12 bg-[#D9BDB2]" />
                        <span className="text-xs uppercase tracking-[0.25em] text-stone-400 font-semibold">
                            Edición Navideña
                        </span>
                        <span className="h-[1px] w-12 bg-[#D9BDB2]" />
                    </div>
                </div>

                {/* Grid responsivo: 1 col en celular, 2 cols en tablet, laptop y PC */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-14 lg:gap-y-16">
                    {canastas.map((canasta) => {
                        const linkWhats = `https://wa.me/${telefono}?text=${encodeURIComponent(
                            canasta.mensajeWhats
                        )}`;

                        return (
                            <article
                                key={canasta.id}
                                className="group flex flex-col justify-between bg-white border border-stone-200/90 hover:border-[#CCADA1] rounded-2xl p-5 sm:p-7 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-500"
                            >
                                <div className="space-y-6">
                                    {/* Contenedor de imagen */}
                                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FDFBF7] border border-stone-200/70">
                                        <Image
                                            src={canasta.imagen}
                                            alt={canasta.nombre}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                            priority={canasta.id <= 2}
                                        />
                                    </div>

                                    {/* Tamaño arriba en chiquito, título y precio */}
                                    <div className="border-b border-stone-200/70 pb-3.5 space-y-1">
                                        <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#9E2A2B] font-bold">
                                            {canasta.tamanio}
                                        </span>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <h3 className="text-2xl sm:text-3xl font-serif text-stone-800">
                                                {canasta.nombre}
                                            </h3>
                                            <span className="text-2xl sm:text-3xl font-serif italic text-[#9E2A2B] whitespace-nowrap">
                                                {canasta.precio}
                                            </span>
                                        </div>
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

export default Canastas;