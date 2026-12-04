import React from "react";
import { Sparkles, Star } from "lucide-react";

function Hero() {
    return (
        <section className="relative bg-[#FDFBF7] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 overflow-hidden border-b border-stone-200/80">
            {/* Detalles navideños discretos en las esquinas */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-8 left-4 sm:left-10 text-[#D9BDB2]/45"
            >
                <Star size={96} strokeWidth={1} />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 right-4 sm:right-10 text-[#9E2A2B]/15"
            >
                <Star size={80} strokeWidth={1} />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-6 sm:left-14 text-[#9E2A2B]/10 hidden sm:block"
            >
                <Star size={115} strokeWidth={1} />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 right-6 sm:right-14 text-[#D9BDB2]/40 hidden sm:block"
            >
                <Star size={115} strokeWidth={1} />
            </div>

            <div className="relative max-w-7xl mx-auto">
                <div className="bg-white border border-stone-200/90 rounded-2xl px-6 py-12 sm:px-12 sm:py-16 lg:px-20 lg:py-20 shadow-sm">
                    <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-10">
                        {/* Encabezado de marca */}
                        <div className="space-y-1">
                            <p className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-[0.22em] text-stone-800 uppercase">
                                POLAR
                            </p>
                            <p className="text-xs sm:text-sm font-serif italic tracking-[0.25em] text-stone-500">
                                flower shop
                            </p>
                        </div>

                        {/* Colección y año */}
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDFBF7] border border-stone-200/80 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-stone-500 font-bold">
                                <Sparkles size={13} className="text-[#9E2A2B]" />
                                <span>Edición de Temporada</span>
                            </div>

                            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-[0.14em] text-stone-800 uppercase leading-tight">
                                CHRISTMAS
                                <br />
                                COLLECTION
                            </h1>

                            <div className="flex items-center justify-center gap-4 pt-1">
                                <span className="h-[1px] w-14 sm:w-24 bg-[#D9BDB2]" />
                                <span className="text-sm sm:text-base tracking-[0.35em] text-stone-600 font-light">
                                </span>
                                <span className="h-[1px] w-14 sm:w-24 bg-[#D9BDB2]" />
                            </div>
                        </div>

                        {/* Subtítulo principal */}
                        <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-serif italic text-[#9E2A2B]">
                            The magic of giving.
                        </h2>

                        {/* Mensaje editorial amplio */}
                        <div className="space-y-5 sm:space-y-6 text-stone-600 font-serif text-sm sm:text-base lg:text-lg leading-relaxed sm:leading-loose max-w-3xl mx-auto">
                            <p>
                                La Navidad es una temporada para compartir, agradecer y crear momentos inolvidables.
                            </p>
                            <p>
                                En POLAR hemos preparado una colección especial inspirada en la magia de estas fechas,
                                con diseños florales, detalles cuidadosamente seleccionados y regalos pensados para
                                sorprender.
                            </p>
                            <p>
                                Cada creación está hecha para transmitir emociones y convertir cada detalle en un
                                recuerdo especial.
                            </p>
                        </div>

                        {/* Separador navideño central */}
                        <div className="flex items-center justify-center gap-4 pt-1">
                            <span className="h-[1px] w-16 sm:w-28 bg-stone-200" />
                            <Star size={16} strokeWidth={1.3} className="text-[#9E2A2B]" />
                            <span className="h-[1px] w-16 sm:w-28 bg-stone-200" />
                        </div>

                        {/* Cierre */}
                        <div className="space-y-5">
                            <p className="text-xl sm:text-2xl lg:text-3xl font-serif italic text-stone-800">
                                Make this Christmas unforgettable.
                            </p>

                            <div className="space-y-0.5 text-xs sm:text-sm font-serif text-stone-600 tracking-wide">
                                <p>Con cariño,</p>
                                <p className="text-stone-800 font-medium">POLAR Flower Shop</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;