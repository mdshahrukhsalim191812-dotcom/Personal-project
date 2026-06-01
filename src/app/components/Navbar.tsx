"use client";

import { JSX } from "react";
import Link from "next/link";

export default function Navbar(): JSX.Element {
    return (
        <header className="w-full flex items-center justify-between px-10 py-6 z-10 sticky top-0">
            {/* Logo */}
            <Link href="/" className="text-5xl font-bold">
                <div className="flex items-center gap-3">
                    <div className="text-5xl font-bold">
                        <span className="text-white">S</span>
                        <span className="text-blue-500">S</span>
                    </div>

                    <h1 className="text-2xl font-semibold tracking-wide">
                        SHAHRUKH <span className="text-blue-500">SALIM</span>
                    </h1>
                </div>
            </Link>


            {/* Nav Links */}
            <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-wider">
                <Link href="/" className="text-blue-500">
                    Home
                </Link>

                <Link href="/about">About</Link>

                <Link href="/skills">Skills</Link>

                <Link href="/projects">Projects</Link>

                <Link href="/experience">Experience</Link>

                <Link href="/contact">Contact</Link>
            </nav>

            {/* Button */}
            <Link href="/namaz-dairy">
                <button className="border border-blue-500 px-6 py-3 rounded-full hover:bg-blue-500 transition duration-300">
                    Namaz Dairy
                </button>
            </Link>
        </header>
    );
}