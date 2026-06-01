"use client";

import { signOut, useSession } from "next-auth/react";

import { useRouter } from "next/navigation";

import { useEffect } from "react";

export default function DashboardPage() {
    const { data: session, status } =
        useSession();

    const router = useRouter();

    // Protect Route
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    // Loading
    if (status === "loading") {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 blur-[150px]" />

            {/* Card */}
            <div className="relative z-10 bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-10 w-full max-w-2xl text-center">
                <p className="text-blue-500 uppercase tracking-[6px] text-sm mb-4">
                    Dashboard
                </p>

                <h1 className="text-5xl font-black mb-6">
                    Assalamu Alaikum,
                    <span className="text-blue-500">
                        {" "}
                        {session?.user?.name}
                    </span>
                </h1>

                <p className="text-gray-400 text-lg leading-8 mb-10">
                    Welcome to your Namaz Diary
                    dashboard.
                </p>

                {/* Logout Button */}
                <button
                    onClick={() =>
                        signOut({
                            callbackUrl: "/login",
                        })
                    }
                    className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-2xl font-semibold"
                >
                    Logout
                </button>
            </div>
        </section>
    );
}