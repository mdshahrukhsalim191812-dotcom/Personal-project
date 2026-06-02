import { getServerSession } from "next-auth";

import { authOptions } from "../api/auth/[...nextauth]/route";

import { redirect } from "next/navigation";

import connectDB from "@/lib/mongodb";

import NamazDiary from "@/models/NamazDiary";

import Navbar from "../components/Navbar";

import {
    CheckCircle2,
    XCircle,
    CalendarDays,
} from "lucide-react";

export default async function HistoryPage() {
    // Check Login
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }

    // Connect DB
    await connectDB();

    // Fetch History
    const history = await NamazDiary.find({
        userId: session.user.id,
    }).sort({
        createdAt: -1,
    });

    return (
        <main className="min-h-screen bg-black text-white overflow-hidden relative">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[140px]" />

            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 blur-[140px]" />

            {/* Navbar */}
            <Navbar />

            {/* Page */}
            <section className="relative z-10 px-4 md:px-10 py-10">
                {/* Heading */}
                <div className="mb-12">
                    <p className="uppercase tracking-[6px] text-blue-500 text-sm mb-4">
                        Prayer History
                    </p>

                    <h1 className="text-5xl md:text-7xl font-black leading-tight">
                        Salah
                        <span className="block text-blue-500">
                            Calendar
                        </span>
                    </h1>

                    <p className="text-gray-400 mt-6 text-lg leading-8 max-w-2xl">
                        View your daily prayer
                        consistency in beautiful
                        calendar style.
                    </p>
                </div>

                {/* Empty */}
                {history.length === 0 && (
                    <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 text-center backdrop-blur-xl">
                        <CalendarDays
                            size={70}
                            className="mx-auto text-blue-500 mb-6"
                        />

                        <h2 className="text-3xl font-bold">
                            No History Found
                        </h2>

                        <p className="text-gray-400 mt-4">
                            Start tracking your
                            prayers to build your
                            Salah history.
                        </p>
                    </div>
                )}

                {/* Calendar Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {history.map((entry: any) => {
                        const completed = [
                            entry.fajr,
                            entry.zuhr,
                            entry.asr,
                            entry.maghrib,
                            entry.isha,
                        ].filter(Boolean).length;

                        const progress = Math.round(
                            (completed / 5) * 100
                        );

                        return (
                            <div
                                key={entry._id}
                                className="bg-white/5 border border-white/10 rounded-[40px] p-7 backdrop-blur-2xl hover:border-blue-500/30 transition-all duration-300"
                            >
                                {/* Top */}
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <p className="text-gray-400 text-sm uppercase tracking-[3px]">
                                            Date
                                        </p>

                                        <h2 className="text-2xl font-black mt-2">
                                            {new Date(
                                                entry.date
                                            ).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                }
                                            )}
                                        </h2>
                                    </div>

                                    {/* Circle */}
                                    <div className="w-20 h-20 rounded-full border-[8px] border-blue-500 flex items-center justify-center text-xl font-black">
                                        {progress}%
                                    </div>
                                </div>

                                {/* Progress */}
                                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-8">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                                        style={{
                                            width: `${progress}%`,
                                        }}
                                    />
                                </div>

                                {/* Prayer Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Fajr */}
                                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">
                                                Fajr
                                            </span>

                                            {entry.fajr ? (
                                                <CheckCircle2 className="text-green-400" />
                                            ) : (
                                                <XCircle className="text-red-400" />
                                            )}
                                        </div>
                                    </div>

                                    {/* Zuhr */}
                                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">
                                                Zuhr
                                            </span>

                                            {entry.zuhr ? (
                                                <CheckCircle2 className="text-green-400" />
                                            ) : (
                                                <XCircle className="text-red-400" />
                                            )}
                                        </div>
                                    </div>

                                    {/* Asr */}
                                    <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">
                                                Asr
                                            </span>

                                            {entry.asr ? (
                                                <CheckCircle2 className="text-green-400" />
                                            ) : (
                                                <XCircle className="text-red-400" />
                                            )}
                                        </div>
                                    </div>

                                    {/* Maghrib */}
                                    <div className="bg-pink-500/10 border border-pink-500/20 rounded-2xl p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">
                                                Maghrib
                                            </span>

                                            {entry.maghrib ? (
                                                <CheckCircle2 className="text-green-400" />
                                            ) : (
                                                <XCircle className="text-red-400" />
                                            )}
                                        </div>
                                    </div>

                                    {/* Isha */}
                                    <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 col-span-2">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">
                                                Isha
                                            </span>

                                            {entry.isha ? (
                                                <CheckCircle2 className="text-green-400" />
                                            ) : (
                                                <XCircle className="text-red-400" />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom */}
                                <div className="mt-8 text-center">
                                    <span className="text-sm text-gray-400">
                                        {completed}/5 prayers
                                        completed
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Bottom Line */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        </main>
    );
}