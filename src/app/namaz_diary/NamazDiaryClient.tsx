"use client";

import {
    JSX,
    useMemo,
    useState,
    useEffect,
} from "react";

import Link from "next/link";
import Navbar from "../components/Navbar";
import PrayerPopup from "../components/PrayerPopup";
import { ChallengeMode, processChallenge, } from "@/lib/challengeEngine";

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

    const [prayerStatus, setPrayerStatus] =
        useState<Record<number, string>>({});

    const [periodMode, setPeriodMode] =
        useState<boolean>(false);

    const [loadingPrayer, setLoadingPrayer] =
        useState<number | null>(null);

    const [streak, setStreak] = useState<number>(0);

    const [challengeMode, setChallengeMode] = useState<ChallengeMode>("normal");

    const [showPrayerPopup, setShowPrayerPopup] = useState<boolean>(false);
    const [selectedPrayer, setSelectedPrayer] = useState<Prayer | null>(null);

    const [normalStreak, setNormalStreak] =
        useState<number>(0);

    const [onTimeStreak, setOnTimeStreak] =
        useState<number>(0);

    const [takbireMissCount, setTakbireMissCount] =
        useState<number>(0);

    const [unlockedModes, setUnlockedModes] =
        useState<string[]>([]);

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
                console.log(
                    "Period Mode Changed:",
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

    // =========================================
    // CHALLENGE MODE HANDLER
    // =========================================

    const handleChallengeMode =
        async (
            mode: string
        ): Promise<void> => {

            try {

                // Update UI instantly
                setChallengeMode(
                    mode
                );

                // Save to database
                await fetch(
                    "/api/user-settings",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            challengeMode:
                                mode,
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

                // =========================================
                // LOAD PRAYER STATUS
                // =========================================

                setPrayerStatus({

                    1: data.fajr || "missed",

                    2: data.zuhr || "missed",

                    3: data.asr || "missed",

                    4: data.maghrib || "missed",

                    5: data.isha || "missed",
                });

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

                // =========================================
                // FETCH USER SETTINGS
                // =========================================

                const settingsResponse =
                    await fetch(
                        "/api/user-settings"
                    );

                const settingsData =
                    await settingsResponse.json();

                // Load Challenge Mode
                if (
                    settingsData.challengeMode
                ) {

                    setChallengeMode(
                        settingsData.challengeMode
                    );
                }

                setNormalStreak(
                    settingsData.normalStreak || 0
                );

                setOnTimeStreak(
                    settingsData.onTimeStreak || 0
                );

                setTakbireMissCount(
                    settingsData.takbireMissCount || 0
                );

                const unlocked = ["normal"];

                if (
                    (settingsData.normalStreak || 0) >= 3
                ) {

                    unlocked.push(
                        "ontime"
                    );
                }

                if (
                    (settingsData.onTimeStreak || 0) >= 5
                ) {

                    unlocked.push(
                        "takbireula"
                    );
                }

                setUnlockedModes(
                    unlocked
                );

                console.log(
                    "UNLOCKED MODES:",
                    unlocked
                );

            } catch (error) {

                console.log(error);

            }
        }

        fetchNamaz();

    }, []);

    // =========================================
    // UPDATE PRAYER STATUS
    // =========================================

    const updatePrayerStatus =
        async (
            id: number,
            prayerName: string,
            status: string
        ): Promise<void> => {

            try {

                setLoadingPrayer(id);

                // =====================================
                // Toggle Missed / Active
                // =====================================

                const currentStatus =
                    prayerStatus[id];

                const newStatus =
                    currentStatus ===
                        status
                        ? "missed"
                        : status;

                // =====================================
                // Instant UI Update
                // =====================================

                setPrayerStatus({

                    ...prayerStatus,

                    [id]: newStatus,
                });

                // =====================================
                // Save To Database
                // =====================================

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

                            status:
                                newStatus,
                        }),
                    }
                );

                const result =
                    processChallenge(
                        challengeMode,
                        status,
                        normalStreak,
                        onTimeStreak,
                        takbireMissCount
                    );

                console.log(
                    "ENGINE RESULT:",
                    result
                );

                console.log("Challenge Result:", result);

                setChallengeMode(
                    result.challengeMode
                );

                setNormalStreak(
                    result.normalStreak
                );

                setOnTimeStreak(
                    result.onTimeStreak
                );

                setTakbireMissCount(
                    result.takbireMissCount
                );

                // SAVE TO DATABASE
                await fetch(
                    "/api/user-settings",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({

                            challengeMode:
                                result.challengeMode,

                            normalStreak:
                                result.normalStreak,

                            onTimeStreak:
                                result.onTimeStreak,

                            takbireMissCount:
                                result.takbireMissCount,
                        }),
                    }
                );

                const saveResponse =
                    await fetch(
                        "/api/user-settings",
                        {
                            method: "GET",
                        }
                    );

                const saveData =
                    await saveResponse.json();

                console.log(
                    "Saved User Data:",
                    saveData
                );

            } catch (error) {

                console.log(error);

            } finally {

                setLoadingPrayer(
                    null
                );
            }
        };

    // =========================================
    // PROGRESS
    // =========================================

    const progress = useMemo(() => {

        const completedCount = Object
            .values(prayerStatus)
            .filter(
                (status) =>
                    status !==
                    "missed"
            ).length;

        return Math.round(
            (
                completedCount /
                prayers.length
            ) * 100
        );

    }, [prayerStatus]);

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
                                {gender === "male" ? `${userName}` : `${userName}🌸`}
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
                        {/* CHALLENGE MODES */}
                        {/* ========================================= */}

                        <div className="mt-10">

                            <p className="uppercase tracking-[5px] text-blue-500 text-sm mb-5">
                                Challenge Mode
                            </p>

                            <div className="grid md:grid-cols-3 gap-4">

                                {/* NORMAL */}
                                <button
                                    onClick={() =>
                                        handleChallengeMode("normal")
                                    }
                                    className={`rounded-3xl border p-5 text-left transition-all duration-300 ${challengeMode ===
                                        "normal"
                                        ? "border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/20"
                                        : "border-white/10 bg-white/5 hover:border-blue-500/30"
                                        }`}
                                >

                                    <h3 className="text-xl font-bold">
                                        Normal
                                    </h3>

                                    <p className="text-gray-400 text-sm mt-2 leading-6">
                                        Track daily prayers and build consistency.
                                    </p>

                                </button>

                                {/* ON TIME */}
                                <button
                                    onClick={() =>
                                        handleChallengeMode("ontime")
                                    }
                                    disabled={normalStreak < 3}
                                    className={`rounded-3xl border p-5 text-left transition-all duration-300
                                        ${challengeMode === "ontime"
                                            ? "border-yellow-500 bg-yellow-500/20 shadow-lg shadow-yellow-500/20"
                                            : "border-white/10 bg-white/5 hover:border-yellow-500/30"
                                        }
                                        ${normalStreak < 3
                                            ? "opacity-40 cursor-not-allowed"
                                            : ""
                                        }
                                        `}
                                >

                                    <h3 className="text-xl font-bold">
                                        On Time
                                    </h3>

                                    <p className="text-gray-400 text-sm mt-2 leading-6">
                                        Challenge yourself to pray within the beginning prayer time.
                                    </p>

                                </button>

                                {/* TAKBIR-E-ULA */}
                                {
                                    gender === "male" && (

                                        <button
                                            onClick={() =>
                                                handleChallengeMode(
                                                    "takbireula"
                                                )
                                            }
                                            disabled={
                                                onTimeStreak < 5
                                            }
                                            className={`rounded-3xl border p-5 text-left transition-all duration-300
                                            ${challengeMode === "takbireula"
                                                    ? "border-green-500 bg-green-500/20 shadow-lg shadow-green-500/20"
                                                    : "border-white/10 bg-white/5 hover:border-green-500/30"
                                                }
                                            ${onTimeStreak < 5
                                                    ? "opacity-40 cursor-not-allowed"
                                                    : ""
                                                }
                                            `}
                                        >

                                            <h3 className="text-xl font-bold">
                                                Takbir-e-Ula
                                            </h3>

                                            <p className="text-gray-400 text-sm mt-2 leading-6">
                                                Pray with imam from the first Takbir for elite consistency.
                                            </p>

                                        </button>

                                    )
                                }

                            </div>

                        </div>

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
                                    {
                                        Object.values(prayerStatus)
                                            .filter(
                                                (status) =>
                                                    status !== "missed"
                                            ).length
                                    }/5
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

                                {
                                    Object.values(prayerStatus)
                                        .filter(
                                            (status) =>
                                                status !== "missed"
                                        ).length
                                }/5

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

                                        const currentStatus =
                                            prayerStatus[
                                            prayer.id
                                            ] || "missed";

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
                                                    onClick={() => {

                                                        if (periodMode) return;

                                                        setSelectedPrayer(
                                                            prayer
                                                        );

                                                        setShowPrayerPopup(
                                                            true
                                                        );

                                                    }}
                                                    disabled={
                                                        periodMode ||
                                                        loadingPrayer === prayer.id
                                                    }
                                                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${periodMode
                                                        ? "bg-pink-500/20 text-pink-300 cursor-not-allowed"

                                                        // MISSED
                                                        : currentStatus === "missed"
                                                            ? "bg-red-500 shadow-lg shadow-red-500/30"

                                                            // TAKBIRE ULA
                                                            : currentStatus === "takbireula"
                                                                ? "bg-green-500 shadow-lg shadow-green-500/30"

                                                                // ON TIME
                                                                : currentStatus === "ontime"
                                                                    ? "bg-yellow-500 shadow-lg shadow-yellow-500/30"

                                                                    // PRAYED
                                                                    : currentStatus === "prayed"
                                                                        ? "bg-blue-500 shadow-lg shadow-blue-500/30"

                                                                        // WITHOUT TAKBIRE
                                                                        : currentStatus === "without_takbire"
                                                                            ? "bg-yellow-500 shadow-lg shadow-yellow-500/30"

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
            <PrayerPopup
                open={showPrayerPopup}
                prayerName={
                    selectedPrayer?.name || ""
                }
                challengeMode={
                    challengeMode
                }
                onClose={() =>
                    setShowPrayerPopup(false)
                }
                onAnswer={(
                    answer
                ) => {

                    if (
                        !selectedPrayer
                    ) return;

                    updatePrayerStatus(
                        selectedPrayer.id,
                        selectedPrayer.name,
                        answer,
                    );
                }}
            />

        </main>
    );
}