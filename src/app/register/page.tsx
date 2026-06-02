"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import Link from "next/link";

import {
    User,
    Mail,
    Lock,
    ArrowRight,
} from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();

    const [name, setName] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [gender, setGender] =
        useState("male");

    const [loading, setLoading] =
        useState(false);

    async function handleRegister(
        e: React.FormEvent
    ) {
        e.preventDefault();

        setLoading(true);

        try {
            const response = await fetch(
                "/api/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password,
                        gender,
                    }),
                }
            );

            const data =
                await response.json();

            setLoading(false);

            // Error
            if (!response.ok) {
                alert(
                    data.message ||
                    "Registration failed"
                );

                return;
            }

            // Success
            alert(
                "Account created successfully"
            );

            router.push("/login");
        } catch (error) {
            setLoading(false);

            alert("Something went wrong");
        }
    }

    return (
        <section className="min-h-screen bg-black text-white overflow-hidden relative flex items-center justify-center px-6 py-10">
            {/* Glow Effects */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 blur-[150px]" />

            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[150px]" />

            {/* Big Background Text */}
            <div className="absolute text-[180px] md:text-[320px] font-black text-white/[0.03] select-none">
                SS
            </div>

            {/* Register Card */}
            <div className="relative z-10 w-full max-w-md bg-white/[0.03] border border-white/10 backdrop-blur-2xl rounded-[40px] p-8 md:p-10 shadow-[0_0_80px_rgba(37,99,235,0.15)]">
                {/* Logo */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="text-5xl font-black">
                        <span className="text-white">
                            S
                        </span>

                        <span className="text-blue-500">
                            S
                        </span>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-wide">
                            SHAHRUKH
                        </h1>

                        <p className="text-blue-500 text-sm tracking-[4px] uppercase">
                            SALIM
                        </p>
                    </div>
                </div>

                {/* Heading */}
                <div className="text-center mb-10">
                    <p className="text-blue-500 uppercase tracking-[6px] text-sm mb-3">
                        Create Account
                    </p>

                    <h2 className="text-4xl font-black leading-tight">
                        Join
                        <span className="text-blue-500">
                            {" "}
                            Namaz Diary
                        </span>
                    </h2>

                    <p className="text-gray-400 mt-4 text-sm leading-7">
                        Start tracking your daily
                        prayers and build
                        consistency in your worship
                        journey.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleRegister}
                    className="space-y-6"
                >
                    {/* Name */}
                    <div>
                        <label className="block mb-3 text-gray-300 text-sm">
                            Full Name
                        </label>

                        <div className="relative">
                            <User
                                size={20}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                            />

                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) =>
                                    setName(
                                        e.target.value
                                    )
                                }
                                required
                                className="w-full bg-black/40 border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none focus:border-blue-500 transition"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-3 text-gray-300 text-sm">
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
                                    setEmail(
                                        e.target.value
                                    )
                                }
                                required
                                className="w-full bg-black/40 border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none focus:border-blue-500 transition"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block mb-3 text-gray-300 text-sm">
                            Password
                        </label>

                        <div className="relative">
                            <Lock
                                size={20}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                            />

                            <input
                                type="password"
                                placeholder="Create password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                                required
                                className="w-full bg-black/40 border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none focus:border-blue-500 transition"
                            />
                        </div>
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block mb-3 text-gray-300 text-sm">
                            Gender
                        </label>

                        <select
                            value={gender}
                            onChange={(e) =>
                                setGender(
                                    e.target.value
                                )
                            }
                            className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-blue-500 transition text-white"
                        >
                            <option
                                value="male"
                                className="bg-black"
                            >
                                Male
                            </option>

                            <option
                                value="female"
                                className="bg-black"
                            >
                                Female
                            </option>
                        </select>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 transition duration-300 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-500/20"
                    >
                        {loading
                            ? "Creating Account..."
                            : "Create Account"}

                        {!loading && (
                            <ArrowRight size={22} />
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        Already have an
                        account?{" "}
                        <Link
                            href="/login"
                            className="text-blue-500 hover:text-blue-400 transition"
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}