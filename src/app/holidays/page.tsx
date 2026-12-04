import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Holiday/Hero";
import Christmas from "@/components/Holiday/Christmas";
import Canastas from "@/components/Holiday/Canastas";
import Pinos from "@/components/Holiday/Pinos";
import Coronas from "@/components/Holiday/Coronas";
import Escribenos from "@/components/Holiday/Escribenos";
import Gracias from "@/components/Holiday/Gracias";
import Footer from "@/components/Footer";


export default function Home() {
    return (

        <div>
            <Navbar />
                <Hero />
                <Canastas />
                <Pinos />
                <Coronas />
            <Footer />
        </div>
    );
}
