import React from "react";
import Image from "next/image";
import EscribenosCel from "@/assets/EscribenosCel.png";
import EscribenosPc from "@/assets/EscribenosPc.png";

function Escribenos() {
    const estiloCaramelo = {
        backgroundImage:
            "repeating-linear-gradient(135deg, #B91C1C 0px, #B91C1C 18px, #FDFBF7 18px, #FDFBF7 36px)",
    };

    return (
        <section className="w-full overflow-hidden bg-[#FDFBF7]">
            {/* SEPARADOR TIPO CARAMELO ROJO Y BLANCO */}
            <div
                aria-hidden="true"
                style={estiloCaramelo}
                className="w-full h-5 sm:h-6 lg:h-7 border-y border-stone-200/80 shadow-inner"
            />

            {/* CELULAR (< md): tamaño completo */}
            <div className="relative block md:hidden w-full h-[75vh] min-h-[420px] max-h-[820px]">
                <Image
                    src={EscribenosCel}
                    alt="POLAR Flower Shop"
                    fill
                    sizes="(max-width: 767px) 100vw, 0px"
                    className="object-cover object-center"
                    priority
                />
            </div>

            {/* TABLET (md a lg): de lado a lado sin bordes y completa */}
            <div className="hidden md:block lg:hidden w-full bg-[#FDFBF7]">
                <Image
                    src={EscribenosCel}
                    alt="POLAR Flower Shop"
                    sizes="(min-width: 768px) and (max-width: 1023px) 100vw, 0px"
                    className="w-full h-auto object-cover object-center block"
                    priority
                />
            </div>

            {/* LAPTOP Y PC (>= lg): de lado a lado sin recortes en 1024px y 1440px+ */}
            <div className="hidden lg:block w-full bg-[#FDFBF7]">
                <Image
                    src={EscribenosPc}
                    alt="POLAR Flower Shop"
                    sizes="(min-width: 1024px) 100vw, 0px"
                    className="w-full h-auto object-cover object-center block"
                    priority
                />
            </div>
        </section>
    );
}

export default Escribenos;