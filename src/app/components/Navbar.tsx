"use client";

import { JSX, useState } from "react";

import Link from "next/link";

import {
    Menu,
    X,
} from "lucide-react";

export default function Navbar(): JSX.Element {

    const [menuOpen, setMenuOpen] =
        useState(false);

    return (
        <header className="w-full h-20 fixed top-0 z-50 backdrop-blur-2xl bg-black/40 border-b border-white/10">

            <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 lg:px-10 py-5">

                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-3"
                >
                    <div className="text-4xl md:text-5xl font-black leading-none">
                        <span className="text-white">
                            S
                        </span>

                        <span className="text-blue-500">
                            S
                        </span>
                    </div>

                    <h1 className="text-lg md:text-2xl font-semibold tracking-wide">
                        SHAHRUKH{" "}

                        <span className="text-blue-500">
                            SALIM
                        </span>
                    </h1>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-[2px] font-medium">

                    <Link
                        href="/"
                        className="text-blue-500 hover:text-blue-400 transition"
                    >
                        Home
                    </Link>

                    <Link
                        href="/about"
                        className="hover:text-blue-400 transition"
                    >
                        About
                    </Link>

                    <Link
                        href="/skills"
                        className="hover:text-blue-400 transition"
                    >
                        Skills
                    </Link>

                    <Link
                        href="/projects"
                        className="hover:text-blue-400 transition"
                    >
                        Projects
                    </Link>

                    <Link
                        href="/experience"
                        className="hover:text-blue-400 transition"
                    >
                        Experience
                    </Link>

                    <Link
                        href="/contact"
                        className="hover:text-blue-400 transition"
                    >
                        Contact
                    </Link>
                </nav>

                {/* Right Side */}
                <div className="flex items-center gap-4">

                    {/* Desktop Button */}
                    <Link
                        href="/namaz_diary"
                        className="hidden md:block"
                    >
                        <button className="border border-blue-500 bg-blue-500/10 hover:bg-blue-500 px-5 lg:px-6 py-2.5 lg:py-3 rounded-full transition duration-300 font-medium text-sm lg:text-base">
                            Namaz Diary
                        </button>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() =>
                            setMenuOpen(
                                !menuOpen
                            )
                        }
                        className="lg:hidden w-11 h-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center"
                    >
                        {menuOpen ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile / Tablet Menu */}
            {menuOpen && (
                <div className="lg:hidden border-t border-white/10 bg-black/95 backdrop-blur-2xl">

                    <nav className="flex flex-col px-6 py-6 space-y-5 text-sm uppercase tracking-[2px] font-medium">

                        <Link
                            href="/"
                            onClick={() =>
                                setMenuOpen(
                                    false
                                )
                            }
                            className="text-blue-500"
                        >
                            Home
                        </Link>

                        <Link
                            href="/about"
                            onClick={() =>
                                setMenuOpen(
                                    false
                                )
                            }
                            className="hover:text-blue-400 transition"
                        >
                            About
                        </Link>

                        <Link
                            href="/skills"
                            onClick={() =>
                                setMenuOpen(
                                    false
                                )
                            }
                            className="hover:text-blue-400 transition"
                        >
                            Skills
                        </Link>

                        <Link
                            href="/projects"
                            onClick={() =>
                                setMenuOpen(
                                    false
                                )
                            }
                            className="hover:text-blue-400 transition"
                        >
                            Projects
                        </Link>

                        <Link
                            href="/experience"
                            onClick={() =>
                                setMenuOpen(
                                    false
                                )
                            }
                            className="hover:text-blue-400 transition"
                        >
                            Experience
                        </Link>

                        <Link
                            href="/contact"
                            onClick={() =>
                                setMenuOpen(
                                    false
                                )
                            }
                            className="hover:text-blue-400 transition"
                        >
                            Contact
                        </Link>

                        {/* Mobile Button */}
                        <Link
                            href="/namaz_diary"
                            onClick={() =>
                                setMenuOpen(
                                    false
                                )
                            }
                            className="pt-3"
                        >
                            <button className="w-full border border-blue-500 bg-blue-500 hover:bg-blue-600 py-3 rounded-2xl transition duration-300 font-semibold">
                                Namaz Diary
                            </button>
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}