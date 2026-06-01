"use client";

import { JSX } from "react";
import Navbar from "../components/Navbar";

import {
    Mail,
    Phone,
    MapPin,
    Send,
} from "lucide-react";

import {
    FaLinkedin,
    FaGithub,
    FaInstagram,
} from "react-icons/fa";

export default function ContactPage(): JSX.Element {
    return (
        <section className="min-h-screen bg-black text-white relative overflow-hidden">
            {/* Navbar */}
            <Navbar />

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[150px]" />

            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px]" />

            <div className="relative z-10 py-24 px-6 lg:px-20 max-w-7xl mx-auto">
                {/* Heading */}
                <div className="mb-20 text-center">
                    <p className="text-blue-500 uppercase tracking-[6px] text-sm mb-4">
                        Contact Me
                    </p>

                    <h1 className="text-5xl md:text-7xl font-black">
                        Let’s <span className="text-blue-500">Connect</span>
                    </h1>

                    <p className="text-gray-400 max-w-2xl mx-auto mt-8 text-lg leading-8">
                        Feel free to contact me for web development projects,
                        collaborations, educational platforms, or meaningful discussions
                        related to technology, research, and da’wah.
                    </p>
                </div>

                {/* Main Grid */}
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Side */}
                    <div className="space-y-8">
                        {/* Email */}
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-blue-500/40 transition">
                            <div className="flex items-start gap-5">
                                <div className="bg-blue-600/20 p-4 rounded-2xl">
                                    <Mail className="text-blue-500" size={28} />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-semibold mb-2">
                                        Email Address
                                    </h3>

                                    <p className="text-gray-400 leading-7">
                                        shahrukhsalim@example.com
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-blue-500/40 transition">
                            <div className="flex items-start gap-5">
                                <div className="bg-blue-600/20 p-4 rounded-2xl">
                                    <Phone className="text-blue-500" size={28} />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-semibold mb-2">
                                        Phone Number
                                    </h3>

                                    <p className="text-gray-400 leading-7">
                                        +91 8229090931
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-blue-500/40 transition">
                            <div className="flex items-start gap-5">
                                <div className="bg-blue-600/20 p-4 rounded-2xl">
                                    <MapPin className="text-blue-500" size={28} />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-semibold mb-2">
                                        Location
                                    </h3>

                                    <p className="text-gray-400 leading-7">
                                        Bhagalpur, Bihar, India
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="pt-8">
                            <h3 className="text-2xl font-semibold mb-6">
                                Follow Me
                            </h3>

                            <div className="flex items-center gap-5">
                                <a
                                    href="#"
                                    className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition"
                                >
                                    <FaLinkedin size={22} />
                                </a>

                                <a
                                    href="#"
                                    className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition"
                                >
                                    <FaGithub size={22} />
                                </a>

                                <a
                                    href="https://www.instagram.com/shahrukhsalim191812"
                                    className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition"
                                >
                                    <FaInstagram size={22} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-10 backdrop-blur-md shadow-[0_20px_80px_rgba(37,99,235,0.15)]">
                        <h2 className="text-4xl font-black mb-10">
                            Send a <span className="text-blue-500">Message</span>
                        </h2>

                        <form className="space-y-8">
                            {/* Name */}
                            <div>
                                <label className="block text-gray-300 mb-3">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-gray-300 mb-3">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                                />
                            </div>

                            {/* Subject */}
                            <div>
                                <label className="block text-gray-300 mb-3">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter subject"
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-gray-300 mb-3">
                                    Message
                                </label>

                                <textarea
                                    rows={6}
                                    placeholder="Write your message..."
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-500 transition resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-2xl flex items-center gap-3 text-lg font-medium shadow-lg shadow-blue-500/20"
                            >
                                Send Message
                                <Send size={22} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}