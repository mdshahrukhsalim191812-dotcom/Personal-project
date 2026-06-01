"use client";

import Image from "next/image";
import Link from "next/link";
import { JSX } from "react";
import {
  Mail,
  ArrowRight,
  Download,
} from "lucide-react";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

import Navbar from "./components/Navbar";

export default function HeroSection(): JSX.Element {
  return (
    <section className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 blur-[150px]" />

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 items-center min-h-[85vh] px-10 lg:px-20 relative z-10">
        {/* Left Content */}
        <div className="space-y-8">
          <p className="text-blue-500 uppercase tracking-[6px] text-sm">
            Hello, I’m
          </p>

          <div>
            <h1 className="text-6xl md:text-8xl font-extrabold leading-none">
              SHAHRUKH
            </h1>

            <h1 className="text-6xl md:text-8xl font-extrabold leading-none text-blue-500">
              SALIM
            </h1>
          </div>

          <div className="flex flex-wrap gap-4 text-gray-400 uppercase tracking-[4px] text-sm">
            <span>Developer</span>
            <span>•</span>
            <span>Designer</span>
            <span>•</span>
            <span>Problem Solver</span>
          </div>

          <p className="text-gray-400 text-lg max-w-xl leading-8">
            I build elegant digital experiences and scalable solutions
            that make an impact.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-6">
            <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl flex items-center gap-3 text-lg font-medium shadow-lg shadow-blue-500/20">
              Explore My Work
              <ArrowRight size={22} />
            </button>

            <button className="flex items-center gap-3 text-gray-300 hover:text-white transition">
              <Download size={20} />
              Download Resume
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center mt-16 lg:mt-0">
          {/* Background SS */}
          <div className="absolute text-[350px] font-black text-white/5 select-none">
            SS
          </div>

          {/* Profile Image */}
          <div className="relative z-10">
            <Link href="/about">
              <Image
                src="/profile.png"
                alt="Shahrukh Salim"
                width={190}
                height={100}
                priority
                className="object-cover drop-shadow-[0_20px_60px_rgba(37,99,235,0.5)]"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Social Icons */}
      <div className="hidden lg:flex flex-col items-center gap-8 absolute right-6 top-1/2 -translate-y-1/2 z-20">
        <p className="rotate-[-90deg] text-gray-500 tracking-[5px] text-sm whitespace-nowrap">
          FOLLOW ME
        </p>

        <div className="w-[1px] h-20 bg-gray-700" />

        <a href="#">
          <FaLinkedin className="text-gray-400 hover:text-blue-500 transition" />
        </a>

        <a href="#">
          <FaGithub className="text-gray-400 hover:text-blue-500 transition" />
        </a>

        <a href="https://www.instagram.com/shahrukhsalim191812?igsh=cGdhY2R5b3BpejY3">
          <FaInstagram className="text-gray-400 hover:text-blue-500 transition" />
        </a>

        <a href="#">
          <Mail className="text-gray-400 hover:text-blue-500 transition" />
        </a>
      </div>

      {/* Bottom Curve */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 200"
          className="w-full h-[120px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,160 C400,260 900,20 1440,140 L1440,200 L0,200 Z"
            fill="#2563eb"
            fillOpacity="0.15"
          />
        </svg>
      </div>
    </section >
  );
}