"use client";

import {
    JSX,
    useMemo,
    useState,
    useEffect,
} from "react";

import Link from "next/link";

import Navbar from "../components/Navbar";

import {
    Sunrise,
    Sun,
    Sunset,
    Moon,
    CheckCircle2,
    Flame,
    Trophy,
    Star,
} from "lucide-react";

type Prayer = {
    id: number;
    name: string;
    time: string;
    icon: JSX.Element;
    gradient: string;
};

type Props = {
    userName: string;
    gender: string;
};

export default function NamazDiaryClient({
    userName,
    gender,
}: Props): JSX.Element {

    const [completed, setCompleted] =
        useState<number[]>([]);

    const [periodMode, setPeriodMode] =
        useState<boolean>(false);

    const [loadingPrayer, setLoadingPrayer] =
        useState<number | null>(null);

    const [streak, setStreak] = useState<number>(0);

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
            name: "Zuhr",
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

    const handlePeriodModeChange =
        async (): Promise<void> => {

            try {

                const newValue =
                    !periodMode;

                // Instant UI Update
                setPeriodMode(
                    newValue
                );

                // Save To Database
                await fetch(
                    "/api/namaz_diary",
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

            } catch (error) {

                console.log(error);

            }
        };

    // FETCH TODAY DATA

    useEffect(() => {

        async function fetchNamaz() {

            try {

                const response =
                    await fetch(
                        "/api/namaz_diary"
                    );

                const data =
                    await response.json();

                if (!data) return;

                const completedPrayers:
                    number[] = [];

                if (data.fajr)
                    completedPrayers.push(1);

                if (data.zuhr)
                    completedPrayers.push(2);

                if (data.asr)
                    completedPrayers.push(3);

                if (data.maghrib)
                    completedPrayers.push(4);

                if (data.isha)
                    completedPrayers.push(5);

                setCompleted(
                    completedPrayers
                );

                // Fetch Streak
                const streakResponse =
                    await fetch(
                        "/api/streak"
                    );

                const streakData =
                    await streakResponse.json();

                setStreak(
                    streakData.streak || 0
                );

                if (data.periodMode) {

                    setPeriodMode(
                        data.periodMode
                    );

                }

            } catch (error) {

                console.log(error);

            }
        }

        fetchNamaz();

    }, []);

    // TOGGLE PRAYER

    const togglePrayer = async (
        id: number,
        prayerName: string
    ): Promise<void> => {

        try {

            setLoadingPrayer(id);

            const isCompleted =
                completed.includes(id);

            // Instant UI Update
            if (isCompleted) {

                setCompleted(
                    completed.filter(
                        (item) =>
                            item !== id
                    )
                );

            } else {

                setCompleted([
                    ...completed,
                    id,
                ]);

            }

            // Save To Database
            await fetch(
                "/api/namaz_diary",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        prayer:
                            prayerName.toLowerCase(),

                        completed:
                            !isCompleted,
                    }),
                }
            );

        } catch (error) {

            console.log(error);

        } finally {

            setLoadingPrayer(null);

        }
    };

    // =========================================
    // PROGRESS
    // =========================================

    const progress = useMemo(() => {

        return Math.round(
            (
                completed.length /
                prayers.length
            ) * 100
        );

    }, [completed.length]);

    return (

        <main className="min-h-screen bg-black text-white overflow-hidden relative pt-[90px]">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[140px]" />

            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 blur-[140px]" />

            {/* Navbar */}
            <Navbar />

            {/* Hero */}
            <section className="relative z-10 px-6 md:px-12 pb-16">

                <div className="grid lg:grid-cols-2 gap-10 items-start">

                    {/* ========================================= */}
                    {/* LEFT SIDE */}
                    {/* ========================================= */}

                    <div>

                        <p className="uppercase tracking-[6px] text-blue-500 text-sm mb-4">
                            Assalamu Alaikum
                        </p>

                        <h1 className="text-5xl md:text-7xl font-black leading-tight">
                            Welcome,
                            <span className="block text-blue-500">
                                {userName}
                            </span>
                        </h1>

                        <p className="text-gray-400 mt-6 text-lg leading-8 max-w-2xl">
                            Build consistency,
                            strengthen discipline,
                            and stay connected
                            with Allah through a
                            beautiful modern
                            prayer tracking
                            experience.
                        </p>

                        {/* ========================================= */}
                        {/* PERIOD MODE */}
                        {/* ========================================= */}

                        {
                            gender === "female" && (

                                <div className="mt-8">

                                    <button
                                        onClick={() =>
                                            handlePeriodModeChange()
                                        }
                                        className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${periodMode
                                            ? "bg-pink-500 text-white shadow-lg shadow-pink-500/30"
                                            : "bg-white/10 border border-pink-500/30 text-pink-400 hover:bg-pink-500/10"
                                            }`}
                                    >

                                        {
                                            periodMode
                                                ? "Period Mode Active"
                                                : "Enable Period Mode"
                                        }

                                    </button>

                                    {
                                        periodMode && (

                                            <div className="mt-4 bg-pink-500/10 border border-pink-500/20 rounded-3xl p-5 text-pink-200 leading-8 backdrop-blur-xl">

                                                <p className="font-semibold text-lg">
                                                    Your streak is protected {userName} 🌸
                                                </p>

                                                <p className="mt-2 text-pink-100/80">
                                                    Allah knows your condition and rewards your intention.
                                                    Stay connected through dua, dhikr, and Qur'an.
                                                </p>

                                            </div>

                                        )
                                    }

                                </div>

                            )
                        }

                        {/* ========================================= */}
                        {/* STATS */}
                        {/* ========================================= */}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">

                            {/* Streak */}
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">

                                <Flame
                                    className="text-orange-400 mb-3"
                                    size={28}
                                />

                                <h2 className="text-3xl font-bold">
                                    {streak}
                                </h2>

                                <p className="text-gray-400 text-sm mt-1">
                                    Day Streak
                                </p>

                            </div>

                            {/* Completion */}
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">

                                <Trophy
                                    className="text-yellow-400 mb-3"
                                    size={28}
                                />

                                <h2 className="text-3xl font-bold">
                                    {progress}%
                                </h2>

                                <p className="text-gray-400 text-sm mt-1">
                                    Completion
                                </p>

                            </div>

                            {/* Goal */}
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">

                                <Star
                                    className="text-blue-400 mb-3"
                                    size={28}
                                />

                                <h2 className="text-3xl font-bold">
                                    {completed.length}/5
                                </h2>

                                <p className="text-gray-400 text-sm mt-1">
                                    Today Goal
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* ========================================= */}
                    {/* RIGHT SIDE */}
                    {/* ========================================= */}

                    <div className="bg-white/5 border border-white/10 rounded-[40px] p-6 md:p-8 backdrop-blur-2xl shadow-2xl">

                        {/* Header */}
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
                                style={{
                                    width: `${progress}%`,
                                }}
                            />

                        </div>

                        {/* ========================================= */}
                        {/* PRAYER CARDS */}
                        {/* ========================================= */}

                        <div className="space-y-5 mt-10">

                            {
                                prayers.map(
                                    (prayer) => {

                                        const isCompleted =
                                            completed.includes(
                                                prayer.id
                                            );

                                        return (

                                            <div
                                                key={
                                                    prayer.id
                                                }
                                                className={`bg-gradient-to-r ${prayer.gradient} border rounded-3xl p-5 flex items-center justify-between transition-all duration-300`}
                                            >

                                                {/* Left */}
                                                <div className="flex items-center gap-5">

                                                    <div className="w-14 h-14 rounded-2xl bg-black/30 flex items-center justify-center">

                                                        {
                                                            prayer.icon
                                                        }

                                                    </div>

                                                    <div>

                                                        <h3 className="text-xl font-bold">
                                                            {
                                                                prayer.name
                                                            }
                                                        </h3>

                                                        <p className="text-gray-300 text-sm mt-1">
                                                            {
                                                                prayer.time
                                                            }
                                                        </p>

                                                    </div>

                                                </div>

                                                {/* Right */}
                                                <button
                                                    onClick={() =>
                                                        !periodMode
                                                            ? togglePrayer(
                                                                prayer.id,
                                                                prayer.name
                                                            )
                                                            : null
                                                    }
                                                    disabled={
                                                        periodMode ||
                                                        loadingPrayer === prayer.id
                                                    }
                                                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${periodMode
                                                        ? "bg-pink-500/20 text-pink-300 cursor-not-allowed"
                                                        : isCompleted
                                                            ? "bg-green-500 shadow-lg shadow-green-500/30"
                                                            : "bg-white/10 hover:bg-white/20"
                                                        }`}
                                                >

                                                    <CheckCircle2
                                                        size={28}
                                                    />

                                                </button>

                                            </div>

                                        );
                                    }
                                )
                            }

                            {/* HISTORY BUTTON */}
                            <Link
                                href="/history"
                                className="block"
                            >

                                <button className="border border-blue-500 bg-blue-500/10 hover:bg-blue-500 px-6 py-3 rounded-full transition duration-300 font-medium text-base flex items-center justify-center gap-2 mt-8 mx-auto w-full sm:w-auto">

                                    View History

                                </button>

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
}