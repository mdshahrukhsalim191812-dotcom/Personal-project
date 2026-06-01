"use client";

import Image from "next/image";
import { JSX } from "react";
import Navbar from "../components/Navbar";
import {
    GraduationCap,
    Code2,
    BookOpen,
    Sparkles,
} from "lucide-react";

export default function AboutPage(): JSX.Element {
    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-black text-white overflow-hidden relative py-24 px-6 lg:px-20">
                {/* Background Glow */}
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[140px]" />

                <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                    {/* Left Side */}
                    <div className="relative flex justify-center">
                        {/* Background Text */}
                        <div className="absolute text-[220px] font-black text-white/5 select-none top-10">
                            SS
                        </div>

                        {/* Profile Image */}
                        <div className="relative z-10 rounded-3xl overflow-hidden border border-blue-500/30 shadow-[0_20px_80px_rgba(37,99,235,0.35)] top-[-300px]">
                            <Image
                                src="/images/about.png"
                                alt="Md. Shahrukh Salim"
                                width={220}
                                height={220}
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="space-y-8">
                        {/* Heading */}
                        <div>
                            <p className="text-blue-500 uppercase tracking-[6px] text-sm mb-4">
                                About Me
                            </p>

                            <h1 className="text-5xl md:text-7xl font-black leading-tight">
                                Md. <span className="text-blue-500">Shahrukh</span> Salim
                            </h1>
                        </div>

                        {/* Biography */}
                        <div className="space-y-6 text-gray-400 leading-8 text-lg">
                            <p>
                                I am a passionate web developer, researcher, and educator with a
                                strong interest in combining modern technology, scientific
                                understanding, and Islamic knowledge to create meaningful impact.
                            </p>

                            <p>
                                I completed my graduation in Economics from T.N.B College,
                                Bhagalpur. Alongside my academic journey, I pursued professional
                                web development and continuously worked on building modern digital
                                platforms using technologies like Next.js, React, Tailwind CSS,
                                MongoDB, and Node.js.
                            </p>

                            <p>
                                My goal is not only to build beautiful and scalable web
                                applications, but also to use knowledge as a means of guidance
                                and positive change for the youth. I deeply study science,
                                economics, psychology, sociology, and modern research while
                                connecting them with the teachings of the Qur’an and authentic
                                Hadith.
                            </p>

                            <p>
                                I am especially passionate about giving da’wah in the light of
                                Qur’an, Hadith, and scientific reflection — helping people think
                                deeply about existence, purpose, morality, and faith through both
                                reason and revelation.
                            </p>

                            <p>
                                Through technology, research, and communication, I aim to create
                                platforms and projects that inspire learning, faith, creativity,
                                and real-world problem solving.
                            </p>
                        </div>

                        {/* Info Cards */}
                        <div className="grid sm:grid-cols-2 gap-5 pt-6">
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md hover:border-blue-500/40 transition">
                                <GraduationCap className="text-blue-500 mb-4" size={32} />

                                <h3 className="text-xl font-semibold mb-2">
                                    Economics Graduate
                                </h3>

                                <p className="text-gray-400 text-sm leading-7">
                                    Graduate in Economics from T.N.B College, Bhagalpur.
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md hover:border-blue-500/40 transition">
                                <Code2 className="text-blue-500 mb-4" size={32} />

                                <h3 className="text-xl font-semibold mb-2">
                                    Professional Developer
                                </h3>

                                <p className="text-gray-400 text-sm leading-7">
                                    Building modern websites and scalable digital platforms.
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md hover:border-blue-500/40 transition">
                                <BookOpen className="text-blue-500 mb-4" size={32} />

                                <h3 className="text-xl font-semibold mb-2">
                                    Islamic Research
                                </h3>

                                <p className="text-gray-400 text-sm leading-7">
                                    Researching Qur’an, Hadith, and modern science together.
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md hover:border-blue-500/40 transition">
                                <Sparkles className="text-blue-500 mb-4" size={32} />

                                <h3 className="text-xl font-semibold mb-2">
                                    Dawah Mission
                                </h3>

                                <p className="text-gray-400 text-sm leading-7">
                                    Passionate about guiding youth through knowledge and wisdom.
                                </p>
                            </div>
                        </div>

                        {/* Bottom Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10">
                            <div>
                                <h2 className="text-4xl font-black text-blue-500">3+</h2>
                                <p className="text-gray-500 mt-2 text-sm">Years Learning</p>
                            </div>

                            <div>
                                <h2 className="text-4xl font-black text-blue-500">10+</h2>
                                <p className="text-gray-500 mt-2 text-sm">Projects Built</p>
                            </div>

                            <div>
                                <h2 className="text-4xl font-black text-blue-500">100%</h2>
                                <p className="text-gray-500 mt-2 text-sm">Passion Driven</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Glow */}
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px]" />
            </section>
        </>
    );

}