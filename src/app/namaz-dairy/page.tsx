"use client";

import { JSX, useMemo, useState } from "react";
import Navbar from "../components/Navbar";

import {
    Sunrise,
    Sun,
    Sunset,
    Moon,
    CheckCircle2,
    Flame,
    Trophy,
    CalendarDays,
    Star,
} from "lucide-react";

type Prayer = {
    id: number;
    name: string;
    time: string;
    icon: JSX.Element;
    gradient: string;
};

export default function Page(): JSX.Element {
    const [completed, setCompleted] = useState<number[]>([1, 3]);

    const prayers: Prayer[] = [
        {
            id: 1,
            name: "Fajr",
            time: "04:28 AM",
            icon: <Moon size={26} />,
            gradient:
                "from-blue-500/20 to-cyan-500/10 border-blue-500/30",
        },
        {
            id: 2,
            name: "Dhuhr",
            time: "12:14 PM",
            icon: <Sun size={26} />,
            gradient:
                "from-yellow-500/20 to-orange-500/10 border-yellow-500/30",
        },
        {
            id: 3,
            name: "Asr",
            time: "04:43 PM",
            icon: <Sunrise size={26} />,
            gradient:
                "from-orange-500/20 to-red-500/10 border-orange-500/30",
        },
        {
            id: 4,
            name: "Maghrib",
            time: "06:29 PM",
            icon: <Sunset size={26} />,
            gradient:
                "from-pink-500/20 to-rose-500/10 border-pink-500/30",
        },
        {
            id: 5,
            name: "Isha",
            time: "07:51 PM",
            icon: <Moon size={26} />,
            gradient:
                "from-indigo-500/20 to-blue-500/10 border-indigo-500/30",
        },
    ];

    const togglePrayer = (id: number): void => {
        if (completed.includes(id)) {
            setCompleted(completed.filter((item) => item !== id));
        } else {
            setCompleted([...completed, id]);
        }
    };

    const progress = useMemo(() => {
        return Math.round((completed.length / prayers.length) * 100);
    }, [completed.length]);

    return (
        <main className="min-h-screen bg-black text-white overflow-hidden relative">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[140px]" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 blur-[140px]" />

            {/* Navbar */}
            <Navbar />

            {/* Hero */}
            <section className="relative z-10 px-6 md:px-12 pt-12">
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                    {/* Left */}
                    <div>
                        <p className="uppercase tracking-[6px] text-blue-500 text-sm mb-4">
                            Assalamu Alaikum
                        </p>

                        <h1 className="text-5xl md:text-7xl font-black leading-tight">
                            Track Your
                            <span className="block text-blue-500">
                                Daily Salah
                            </span>
                        </h1>

                        <p className="text-gray-400 mt-6 text-lg leading-8 max-w-2xl">
                            Build consistency, strengthen discipline, and stay
                            connected with Allah through a beautiful modern
                            prayer tracking experience.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-10">
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
                                <Flame className="text-orange-400 mb-3" size={28} />

                                <h2 className="text-3xl font-bold">27</h2>

                                <p className="text-gray-400 text-sm mt-1">
                                    Day Streak
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
                                <Trophy className="text-yellow-400 mb-3" size={28} />

                                <h2 className="text-3xl font-bold">92%</h2>

                                <p className="text-gray-400 text-sm mt-1">
                                    Completion
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
                                <Star className="text-blue-400 mb-3" size={28} />

                                <h2 className="text-3xl font-bold">5/5</h2>

                                <p className="text-gray-400 text-sm mt-1">
                                    Today Goal
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Progress Card */}
                    <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-2xl shadow-2xl">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm tracking-[3px] uppercase">
                                    Today Progress
                                </p>

                                <h2 className="text-5xl font-black mt-3">
                                    {progress}%
                                </h2>
                            </div>

                            <div className="w-24 h-24 rounded-full border-[10px] border-blue-500 flex items-center justify-center text-2xl font-bold">
                                {completed.length}/5
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-4 bg-white/10 rounded-full mt-8 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        {/* Prayer Cards */}
                        <div className="space-y-5 mt-10">
                            {prayers.map((prayer) => {
                                const isCompleted = completed.includes(prayer.id);

                                return (
                                    <div
                                        key={prayer.id}
                                        className={`bg-gradient-to-r ${prayer.gradient} border rounded-3xl p-5 flex items-center justify-between transition-all duration-300`}
                                    >
                                        <div className="flex items-center gap-5">
                                            <div className="w-14 h-14 rounded-2xl bg-black/30 flex items-center justify-center">
                                                {prayer.icon}
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-bold">
                                                    {prayer.name}
                                                </h3>

                                                <p className="text-gray-300 text-sm mt-1">
                                                    {prayer.time}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => togglePrayer(prayer.id)}
                                            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isCompleted
                                                ? "bg-green-500 shadow-lg shadow-green-500/30"
                                                : "bg-white/10 hover:bg-white/20"
                                                }`}
                                        >
                                            <CheckCircle2 size={28} />
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Cards */}
            <section className="relative z-10 px-6 md:px-12 py-16">
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Calendar */}
                    <div className="bg-white/5 border border-white/10 rounded-[32px] p-7 backdrop-blur-xl">
                        <div className="flex items-center gap-4 mb-5">
                            <CalendarDays className="text-blue-500" size={30} />

                            <h2 className="text-2xl font-bold">
                                Prayer Calendar
                            </h2>
                        </div>

                        <p className="text-gray-400 leading-7">
                            Stay organized with your daily and monthly prayer
                            activity reports and maintain consistency.
                        </p>
                    </div>

                    {/* Motivation */}
                    <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/10 border border-blue-500/20 rounded-[32px] p-7 backdrop-blur-xl">
                        <p className="uppercase tracking-[4px] text-blue-400 text-sm">
                            Daily Reminder
                        </p>

                        <h2 className="text-3xl font-black mt-4 leading-tight">
                            “Indeed, prayer prohibits immorality and wrongdoing.”
                        </h2>

                        <p className="text-gray-400 mt-4">
                            — Surah Al-Ankabut 29:45
                        </p>
                    </div>

                    {/* Achievement */}
                    <div className="bg-white/5 border border-white/10 rounded-[32px] p-7 backdrop-blur-xl">
                        <div className="flex items-center gap-4 mb-5">
                            <Trophy className="text-yellow-400" size={30} />

                            <h2 className="text-2xl font-bold">
                                Achievements
                            </h2>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between bg-black/20 rounded-2xl p-4">
                                <span>7 Day Streak</span>

                                <CheckCircle2 className="text-green-400" />
                            </div>

                            <div className="flex items-center justify-between bg-black/20 rounded-2xl p-4">
                                <span>30 Salah Complete</span>

                                <CheckCircle2 className="text-green-400" />
                            </div>

                            <div className="flex items-center justify-between bg-black/20 rounded-2xl p-4">
                                <span>Jumma Prayer</span>

                                <CheckCircle2 className="text-green-400" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Blur Line */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        </main>
    );
}