"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from '@/assets/Logo-Polar.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [ocasionesDesktopOpen, setOcasionesDesktopOpen] = useState(false);
    const [ocasionesMobileOpen, setOcasionesMobileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const navLinks = [
        { name: "Inicio", href: "/" },
        { name: "Nosotros", href: "/nosotros" },
        { name: "Flores", href: "/flores" },
        {
            name: "Ocasiones",
            subLinks: [
                { name: "Holidays", href: "/holidays" },
                // { name: "14 de Febrero", href: "/#14-de-febrero" },
                // { name: "Flores Amarillas", href: "/#flores-amarillas" },
                // { name: "Acompañamientos", href: "/#acompanamientos" },
                // { name: "Resumen Año", href: "/#resumen-ano" },
                // { name: "Cumpleaños", href: "/#cumpleanos" },
                // { name: "Aniversarios", href: "/#aniversarios" },
            ],
        },
        { name: "Galería", href: "/galeria" },
        { name: "Contacto", href: "/contacto" },
    ];

    // Cierra el mini menú de escritorio al hacer clic fuera de él
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOcasionesDesktopOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav className="w-full bg-[#FDFBF7]/90 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-2 md:grid-cols-3 items-center h-28 lg:h-32">

                    {/* LOGO */}
                    <div className="flex justify-start">
                        <Link href="/" className="group transition-transform duration-300 hover:scale-105">
                            <Image
                                src={Logo}
                                alt="Polar Logo"
                                width={120}
                                height={120}
                                className="object-contain w-auto h-20 lg:h-24"
                                priority
                            />
                        </Link>
                    </div>

                    {/* DESKTOP / TABLET MENU */}
                    <div className="hidden md:flex justify-center items-center space-x-8 lg:space-x-12">
                        {navLinks.map((link) =>
                            link.subLinks ? (
                                <div key={link.name} ref={dropdownRef} className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setOcasionesDesktopOpen((prev) => !prev)}
                                        aria-expanded={ocasionesDesktopOpen}
                                        className="flex items-center gap-1.5 text-stone-700 hover:text-stone-950 font-serif text-base lg:text-lg tracking-wide transition-colors py-2 focus:outline-none"
                                    >
                                        <span>{link.name}</span>
                                        <ChevronDown
                                            size={16}
                                            strokeWidth={1.5}
                                            className={`text-stone-500 transition-transform duration-300 ${
                                                ocasionesDesktopOpen ? "rotate-180 text-stone-900" : ""
                                            }`}
                                        />
                                    </button>

                                    {/* TABLET (md a lg): se mantiene tal cual */}
                                    {ocasionesDesktopOpen && (
                                        <div className="hidden lg:hidden md:block absolute left-1/2 -translate-x-1/2 mt-3 w-52 bg-[#FDFBF7] border border-stone-200/90 rounded-2xl shadow-lg py-2.5 px-2 z-50">
                                            {link.subLinks.map((subLink) => (
                                                <Link
                                                    key={subLink.name}
                                                    href={subLink.href}
                                                    onClick={() => setOcasionesDesktopOpen(false)}
                                                    className="flex items-center justify-between px-4 py-2.5 rounded-xl font-serif text-base text-stone-700 hover:text-stone-950 hover:bg-stone-100/80 transition-colors"
                                                >
                                                    <span>{subLink.name}</span>
                                                    <span className="h-[1.5px] w-3 bg-[#D9BDB2]" />
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    {/* PC Y LAPTOP (lg+): casilla con animación de despliegue */}
                                    <div
                                        className={`hidden lg:grid absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-60 z-50 transition-all duration-300 ease-out origin-top ${
                                            ocasionesDesktopOpen
                                                ? "grid-rows-[1fr] opacity-100 translate-y-0 pointer-events-auto"
                                                : "grid-rows-[0fr] opacity-0 -translate-y-2 pointer-events-none"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="bg-[#FDFBF7] border border-stone-200/90 border-t-2 border-t-[#D9BDB2] rounded-b-2xl rounded-t-lg shadow-xl p-2 space-y-1">
                                                {link.subLinks.map((subLink) => (
                                                    <Link
                                                        key={subLink.name}
                                                        href={subLink.href}
                                                        onClick={() => setOcasionesDesktopOpen(false)}
                                                        className="group/item flex items-center justify-between px-4 py-3 rounded-xl font-serif text-base text-stone-700 hover:text-stone-950 hover:bg-[#F5EFEA] transition-all duration-200"
                                                    >
                                                        <span className="transition-transform duration-200 group-hover/item:translate-x-1">
                                                            {subLink.name}
                                                        </span>
                                                        <span className="h-[2px] w-3 bg-[#D9BDB2] transition-all duration-200 group-hover/item:w-6 group-hover/item:bg-[#c5a396]" />
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    key={link.name}
                                    href={link.href!}
                                    className="text-stone-700 hover:text-stone-950 font-serif text-base lg:text-lg tracking-wide transition-colors py-2"
                                >
                                    {link.name}
                                </Link>
                            )
                        )}
                    </div>

                    {/* BOTÓN HAMBURGUESA (Móvil) */}
                    <div className="flex justify-end md:hidden">
                        <button
                            onClick={() => {
                                setIsOpen(!isOpen);
                                if (isOpen) setOcasionesMobileOpen(false);
                            }}
                            className="text-stone-800 p-2 focus:outline-none transition-transform active:scale-90"
                        >
                            {isOpen ? <X size={32} strokeWidth={1.5} /> : <Menu size={32} strokeWidth={1.5} />}
                        </button>
                    </div>

                </div>
            </div>

            {/* MENÚ MÓVIL */}
            <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-8 py-12 space-y-8 bg-[#FDFBF7] h-screen overflow-y-auto">
                    {navLinks.map((link) =>
                        link.subLinks ? (
                            <div key={link.name} className="animate-in fade-in slide-in-from-left-4 duration-500">
                                <button
                                    type="button"
                                    onClick={() => setOcasionesMobileOpen((prev) => !prev)}
                                    aria-expanded={ocasionesMobileOpen}
                                    className="flex items-center justify-between w-full text-left text-3xl font-serif tracking-tight text-stone-800 focus:outline-none"
                                >
                                    <span>{link.name}</span>
                                    <ChevronDown
                                        size={24}
                                        strokeWidth={1.5}
                                        className={`text-stone-500 transition-transform duration-300 ${
                                            ocasionesMobileOpen ? "rotate-180 text-stone-800" : ""
                                        }`}
                                    />
                                </button>

                                {/* SUBMENÚ MÓVIL */}
                                {ocasionesMobileOpen && (
                                    <div className="mt-4 ml-3 pl-5 border-l border-[#D9BDB2] space-y-4">
                                        {link.subLinks.map((subLink) => (
                                            <Link
                                                key={subLink.name}
                                                href={subLink.href}
                                                className="block text-xl font-serif italic text-stone-600 hover:text-stone-950 transition-colors"
                                                onClick={() => {
                                                    setOcasionesMobileOpen(false);
                                                    setIsOpen(false);
                                                }}
                                            >
                                                {subLink.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div key={link.name} className="animate-in fade-in slide-in-from-left-4 duration-500">
                                <Link
                                    href={link.href!}
                                    className="block text-3xl font-serif tracking-tight text-stone-800"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </div>
                        )
                    )}

                    {/* Detalle visual inferior */}
                    <div className="pt-10 flex flex-col items-center gap-4 border-t border-stone-100 opacity-60">
                        <p className="text-xl uppercase tracking-[0.3em] text-stone-400">Polar</p>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;