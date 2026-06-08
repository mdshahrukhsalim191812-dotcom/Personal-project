import { NextResponse } from "next/server";

import { getServerSession } from "next-auth";

import { authOptions } from "../auth/[...nextauth]/route";

import connectDB from "@/lib/mongodb";

import User from "@/models/User";

// ========================================
// UPDATE USER SETTINGS
// ========================================

export async function POST(req: Request) {

    try {

        await connectDB();

        const session =
            await getServerSession(
                authOptions
            );

        if (!session) {

            return NextResponse.json(
                {
                    message:
                        "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }

        const body =
            await req.json();

        // ========================================
        // FIND USER
        // ========================================

        const user =
            await User.findById(
                session.user.id
            );

        if (!user) {

            return NextResponse.json(
                {
                    message:
                        "User not found",
                },
                {
                    status: 404,
                }
            );
        }

        // ========================================
        // UPDATE PERIOD MODE
        // ========================================

        if (
            typeof body.periodMode ===
            "boolean"
        ) {

            user.periodMode =
                body.periodMode;
        }

        // ========================================
        // UPDATE CHALLENGE MODE
        // ========================================

        if (body.challengeMode) {

            // Girls cannot use takbireula
            if (
                user.gender ===
                "female" &&
                body.challengeMode ===
                "takbireula"
            ) {

                return NextResponse.json(
                    {
                        message:
                            "This mode is not available",
                    },
                    {
                        status: 400,
                    }
                );
            }

            user.challengeMode =
                body.challengeMode;
        }
        
        // ========================================
        // UPDATE STREAKS
        // ========================================

        if (
            typeof body.normalStreak ===
            "number"
        ) {

            user.normalStreak =
                body.normalStreak;
        }

        if (
            typeof body.onTimeStreak ===
            "number"
        ) {

            user.onTimeStreak =
                body.onTimeStreak;
        }

        if (
            typeof body.takbireMissCount ===
            "number"
        ) {

            user.takbireMissCount =
                body.takbireMissCount;
        }

        // ========================================
        // SAVE USER
        // ========================================

        await user.save();

        return NextResponse.json({
            message:
                "Settings updated successfully",

            periodMode:
                user.periodMode,

            challengeMode:
                user.challengeMode,
        });

    } catch (error) {

        console.log(error);

        return NextResponse.json(
            {
                message:
                    "Server Error",
            },
            {
                status: 500,
            }
        );
    }
}

// ========================================
// GET USER SETTINGS
// ========================================

export async function GET() {

    try {

        await connectDB();

        const session =
            await getServerSession(
                authOptions
            );

        if (!session) {

            return NextResponse.json(
                {
                    message:
                        "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }

        const user =
            await User.findById(
                session.user.id
            );

        if (!user) {

            return NextResponse.json(
                {
                    message:
                        "User not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json({

            gender:
                user.gender,

            periodMode:
                user.periodMode,

            challengeMode:
                user.challengeMode,

            normalStreak:
                user.normalStreak || 0,

            onTimeStreak:
                user.onTimeStreak || 0,

            takbireMissCount:
                user.takbireMissCount || 0,
        });

    } catch (error) {

        console.log(error);

        return NextResponse.json(
            {
                message:
                    "Server Error",
            },
            {
                status: 500,
            }
        );
    }
}