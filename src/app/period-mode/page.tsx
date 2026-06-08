"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function PeriodModePage() {

    const [periodMode, setPeriodMode] =
        useState(false);

    useEffect(() => {

        async function loadData() {

            const response =
                await fetch(
                    "/api/user-settings"
                );

            const data =
                await response.json();

            setPeriodMode(
                data?.periodMode
            );

            console.log(data);
        }

        loadData();

    }, []);

    async function togglePeriodMode() {

        const newValue =
            !periodMode;

        setPeriodMode(
            newValue
        );
        console.log("Period Mode Changed:", newValue);

        await fetch(
            "/api/user-settings",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json",
                },

                body: JSON.stringify({
                    periodMode:
                        newValue,
                }),
            }
        );

        const response = await fetch(
            "/api/user-settings",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    periodMode: newValue,
                }),
            }
        );

        const result = await response.json();

        console.log(
            "SAVE RESULT:",
            result
        );
    }

    return (

        <main className="min-h-screen bg-black text-white relative overflow-hidden">

            {/* Glow */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-600/20 blur-[150px]" />

            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 blur-[150px]" />

            <Navbar />

            <section className="relative z-10 max-w-5xl mx-auto px-6 py-32">

                <p className="uppercase tracking-[6px] text-pink-400 text-sm">

                    Women's Section

                </p>

                <h1 className="text-5xl md:text-7xl font-black mt-4">

                    Period Mode 🌸

                </h1>

                <p className="text-gray-400 mt-6 text-lg leading-8 max-w-3xl">

                    Islam values your intention.
                    During this period your prayer streak remains protected.

                </p>

                {/* Card */}

                <div className="mt-12 bg-white/5 border border-pink-500/20 rounded-[40px] p-8 backdrop-blur-2xl">

                    <h2 className="text-3xl font-bold">

                        Status

                    </h2>

                    <p className="text-gray-400 mt-3">

                        Enable only during menstruation.

                    </p>

                    <button
                        onClick={
                            togglePeriodMode
                        }
                        className={`mt-8 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${periodMode
                            ? "bg-pink-500 shadow-lg shadow-pink-500/30"
                            : "bg-white/10 border border-pink-500/30"
                            }`}
                    >

                        {
                            periodMode
                                ? "Disable Period Mode"
                                : "Enable Period Mode"
                        }

                    </button>

                </div>

                {/* Quran */}

                <div className="mt-10 bg-white/5 border border-white/10 rounded-[40px] p-8">

                    <h2 className="text-2xl font-bold">

                        Qur'an

                    </h2>

                    <p className="mt-6 text-pink-300 text-xl leading-10">

                        وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ

                    </p>

                    <p className="mt-4 text-gray-300 leading-8">

                        "They ask you concerning menstruation..."
                        (Surah Al-Baqarah 2:222)

                    </p>

                </div>

                {/* Hadith */}

                <div className="mt-10 bg-white/5 border border-white/10 rounded-[40px] p-8">

                    <h2 className="text-2xl font-bold">

                        Hadith

                    </h2>

                    <p className="mt-6 text-gray-300 leading-8">

                        A woman does not pray during menstruation,
                        and this is a mercy from Allah, not a deficiency
                        in her faith.

                    </p>

                </div>

                {/* Future APIs */}

                <div className="mt-10 bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-[40px] p-8">

                    <h2 className="text-2xl font-bold">

                        Coming Soon

                    </h2>

                    <ul className="mt-6 space-y-4 text-gray-300">

                        <li>✓ Daily Hadith API</li>

                        <li>✓ Daily Qur'an API</li>

                        <li>✓ Dua Collection API</li>

                        <li>✓ Women's Islamic Articles</li>

                        <li>✓ Menstruation Fiqh Guide</li>

                    </ul>

                </div>

                <Link
                    href="/namaz_diary"
                    className="inline-block mt-10"
                >

                    <button className="px-8 py-4 rounded-2xl bg-blue-500 hover:bg-blue-600 transition">

                        Back To Namaz Diary

                    </button>

                </Link>

            </section>

        </main>
    );
}