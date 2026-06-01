"use client";

import { useState } from "react";

import { signIn } from "next-auth/react";

import { useRouter } from "next/navigation";

import Link from "next/link";

import {
    Lock,
    Mail,
    ArrowRight,
} from "lucide-react";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    async function handleLogin(
        e: React.FormEvent
    ) {
        e.preventDefault();

        setLoading(true);

        const result = await signIn(
            "credentials",
            {
                email,
                password,
                redirect: false,
            }
        );

        setLoading(false);

        // Login Failed
        if (result?.error) {
            alert("Invalid email or password");
            return;
        }

        // Success
        router.push("/namaz_diary");
    }

    return (
        <section className="min-h-screen bg-black text-white overflow-hidden relative flex items-center justify-center px-6">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 blur-[150px]" />

            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px]" />

            {/* Big Background Text */}
            <div className="absolute text-[280px] md:text-[380px] font-black text-white/[0.03] select-none">
                SS
            </div>

            {/* Login Card */}
            <div className="relative z-10 w-full max-w-md bg-white/[0.03] border border-white/10 backdrop-blur-2xl rounded-[40px] p-8 md:p-10 shadow-[0_0_80px_rgba(37,99,235,0.15)]">
                {/* Logo */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="text-5xl font-black leading-none">
                        <span className="text-white">
                            S
                        </span>

                        <span className="text-blue-500">
                            S
                        </span>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-wide leading-none">
                            SHAHRUKH
                        </h1>

                        <p className="text-blue-500 text-sm tracking-[4px] mt-1 uppercase">
                            SALIM
                        </p>
                    </div>
                </div>

                {/* Heading */}
                <div className="text-center mb-10">
                    <p className="text-blue-500 uppercase tracking-[6px] text-sm mb-3">
                        Welcome Back
                    </p>

                    <h2 className="text-4xl font-black leading-tight">
                        Login to Your
                        <span className="text-blue-500">
                            {" "}
                            Account
                        </span>
                    </h2>

                    <p className="text-gray-400 mt-4 text-sm leading-7">
                        Continue your journey of discipline,
                        productivity and daily Namaz
                        tracking.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleLogin}
                    className="space-y-6"
                >
                    {/* Email */}
                    <div>
                        <label className="text-sm text-gray-300 mb-3 block tracking-wide">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={20}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                            />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                className="w-full bg-black/40 border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none focus:border-blue-500 transition duration-300"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm text-gray-300 mb-3 block tracking-wide">
                            Password
                        </label>

                        <div className="relative">
                            <Lock
                                size={20}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                            />

                            <input
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                                className="w-full bg-black/40 border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none focus:border-blue-500 transition duration-300"
                            />
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 transition duration-300 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-500/20"
                    >
                        {loading
                            ? "Logging in..."
                            : "Login"}

                        {!loading && (
                            <ArrowRight size={22} />
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        Don’t have an account?{" "}
                        <Link
                            href="/register"
                            className="text-blue-500 hover:text-blue-400 transition"
                        >
                            Create Account
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}