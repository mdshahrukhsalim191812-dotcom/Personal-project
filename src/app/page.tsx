"use client";

import Image from "next/image";
import Link from "next/link";
import { JSX, useEffect, useState } from "react";
import {
  Mail,
  ArrowRight,
  Download,
  Menu,
  X,
} from "lucide-react";

import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

import Navbar from "./components/Navbar";

export default function HeroSection(): JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <section className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Glow - Responsive */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] lg:w-[600px] h-[300px] md:h-[500px] lg:h-[600px] bg-blue-600/20 blur-[100px] md:blur-[130px] lg:blur-[150px]" />

      {/* Secondary Background Glow for Mobile */}
      <div className="absolute bottom-0 left-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-indigo-600/10 blur-[80px] md:blur-[100px] lg:hidden" />

      {/* Navbar */}
      <Navbar />

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl lg:hidden">
          <div className="flex justify-end p-6">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white p-2"
            >
              <X size={28} />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center h-full gap-8">
            <a href="#" className="text-2xl font-medium hover:text-blue-500 transition">Home</a>
            <a href="#" className="text-2xl font-medium hover:text-blue-500 transition">About</a>
            <a href="#" className="text-2xl font-medium hover:text-blue-500 transition">Projects</a>
            <a href="#" className="text-2xl font-medium hover:text-blue-500 transition">Contact</a>
            <div className="flex gap-6 mt-8">
              <FaLinkedin className="text-gray-400 hover:text-blue-500 transition text-2xl" />
              <FaGithub className="text-gray-400 hover:text-blue-500 transition text-2xl" />
              <FaInstagram className="text-gray-400 hover:text-blue-500 transition text-2xl" />
              <Mail className="text-gray-400 hover:text-blue-500 transition text-2xl" />
            </div>
          </div>
        </div>
      )}

      {/* Hero Section - Responsive Grid */}
      <div className="grid lg:grid-cols-2 items-center min-h-[85vh] px-5 sm:px-8 md:px-10 lg:px-20 relative z-10 pt-20 lg:pt-0 mt-22">

        {/* Left Content - Responsive Typography */}
        <div className="space-y-6 md:space-y-8 text-center lg:text-left mb-60">
          <p className="text-blue-500 uppercase tracking-[4px] md:tracking-[6px] text-xs md:text-sm">
            Hello, I&apos;m
          </p>

          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight md:leading-none">
              SHAHRUKH
            </h1>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight md:leading-none text-blue-500">
              SALIM
            </h1>
          </div>

          <div className="flex flex-wrap gap-2 md:gap-4 justify-center lg:justify-start text-gray-400 uppercase tracking-[2px] md:tracking-[4px] text-xs md:text-sm">
            <span>Developer</span>
            <span>•</span>
            <span>Designer</span>
            <span>•</span>
            <span>Problem Solver</span>
          </div>

          <p className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed md:leading-8 mx-auto lg:mx-0 px-4 md:px-0">
            I build elegant digital experiences and scalable solutions
            that make an impact.
          </p>

          {/* Buttons - Responsive */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6">
            <button className="bg-blue-600 hover:bg-blue-700 transition px-6 md:px-8 py-3 md:py-4 rounded-xl flex items-center gap-2 md:gap-3 text-base md:text-lg font-medium shadow-lg shadow-blue-500/20">
              Explore My Work
              <ArrowRight size={18} className="md:w-[22px] md:h-[22px]" />
            </button>

            <button className="flex items-center gap-2 md:gap-3 text-gray-300 hover:text-white transition text-sm md:text-base">
              <Download size={18} className="md:w-[20px] md:h-[20px]" />
              Download Resume
            </button>
          </div>
        </div>

        {/* Right Image - Responsive Sizing */}
        <div className="relative flex justify-center mt-12 md:mt-16 lg:mt-0">
          {/* Background SS - Responsive */}
          <div className="absolute text-[150px] sm:text-[200px] md:text-[250px] lg:text-[300px] xl:text-[350px] font-black text-white/5 select-none">
            SS
          </div>

          {/* Profile Image - Responsive */}
          <div className="relative z-10">
            <Link href="/about">
              <div className="relative w-[150px] sm:w-[80px] md:w-[20px] lg:w-[60px] xl:w-[300px] h-auto">
                <Image
                  src="/profile.png"
                  alt="Shahrukh Salim"
                  width={300}
                  height={300}
                  priority
                  className="object-cover w-full h-auto drop-shadow-[0_20px_60px_rgba(37,99,235,0.5)] hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Social Icons - Desktop Version */}
      <div className="hidden lg:flex flex-col items-center gap-8 absolute right-6 top-1/2 -translate-y-1/2 z-20">
        <p className="rotate-[-90deg] text-gray-500 tracking-[5px] text-sm whitespace-nowrap">
          FOLLOW ME
        </p>

        <div className="w-[1px] h-20 bg-gray-700" />

        <a href="#" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="text-gray-400 hover:text-blue-500 transition text-xl" />
        </a>

        <a href="#" target="_blank" rel="noopener noreferrer">
          <FaGithub className="text-gray-400 hover:text-blue-500 transition text-xl" />
        </a>

        <a href="https://www.instagram.com/shahrukhsalim191812?igsh=cGdhY2R5b3BpejY3" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="text-gray-400 hover:text-blue-500 transition text-xl" />
        </a>

        <a href="#" target="_blank" rel="noopener noreferrer">
          <Mail className="text-gray-400 hover:text-blue-500 transition text-xl" />
        </a>
      </div>

      {/* Social Icons - Mobile Version */}
      <div className="lg:hidden fixed bottom-6 left-0 right-0 z-20">
        <div className="flex justify-center gap-6 bg-black/50 backdrop-blur-md py-3 px-6 rounded-full w-fit mx-auto border border-white/10">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="text-gray-400 hover:text-blue-500 transition text-xl" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaGithub className="text-gray-400 hover:text-blue-500 transition text-xl" />
          </a>
          <a href="https://www.instagram.com/shahrukhsalim191812?igsh=cGdhY2R5b3BpejY3" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="text-gray-400 hover:text-blue-500 transition text-xl" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <Mail className="text-gray-400 hover:text-blue-500 transition text-xl" />
          </a>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(true)}
        className="lg:hidden fixed top-6 right-6 z-40 bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20"
      >
        <Menu size={24} className="text-white" />
      </button>

      {/* Bottom Curve - Responsive */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 200"
          className="w-full h-[80px] sm:h-[100px] md:h-[120px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,160 C400,260 900,20 1440,140 L1440,200 L0,200 Z"
            fill="#2563eb"
            fillOpacity="0.15"
          />
        </svg>
      </div>

      {/* Mobile Bottom Curve - Smaller */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none lg:hidden">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[60px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,100 C400,160 900,20 1440,100 L1440,120 L0,120 Z"
            fill="#2563eb"
            fillOpacity="0.1"
          />
        </svg>
      </div>

      {/* Additional Responsive Styles */}
      <style jsx>{`
        @media (max-width: 640px) {
          .hero-container {
            min-height: 90vh;
          }
        }
        
        @media (min-width: 641px) and (max-width: 768px) {
          .hero-container {
            min-height: 85vh;
          }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
          .hero-container {
            min-height: 80vh;
          }
        }
      `}</style>
    </section>
  );
}