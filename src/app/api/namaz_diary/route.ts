import { NextResponse } from "next/server";

import { getServerSession } from "next-auth";

import { authOptions } from "../auth/[...nextauth]/route";

import connectDB from "@/lib/mongodb";

import NamazDiary from "@/models/NamazDiary";


// ========================================
// POST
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

        const {
            prayer,
            completed,
            periodMode,
        } = body;

        // Today's Date
        const today = new Date()
            .toISOString()
            .split("T")[0];

        // Find Today's Entry
        const existingEntry =
            await NamazDiary.findOne({

                userId:
                    session.user.id,

                date: {
                    $regex: today,
                },
            });

        // ========================================
        // UPDATE EXISTING ENTRY
        // ========================================

        if (existingEntry) {

            // Update Prayer
            if (prayer) {

                existingEntry[
                    prayer
                ] = completed;

            }

            // Update Period Mode
            if (
                typeof periodMode ===
                "boolean"
            ) {

                existingEntry.periodMode =
                    periodMode;

            }

            await existingEntry.save();

            return NextResponse.json({
                message:
                    "Updated Successfully",

                data: existingEntry,
            });
        }

        // ========================================
        // CREATE NEW ENTRY
        // ========================================

        const newEntry =
            await NamazDiary.create({

                userId:
                    session.user.id,

                date:
                    new Date().toISOString(),

                fajr:
                    prayer === "fajr"
                        ? completed
                        : false,

                zuhr:
                    prayer === "zuhr"
                        ? completed
                        : false,

                asr:
                    prayer === "asr"
                        ? completed
                        : false,

                maghrib:
                    prayer ===
                        "maghrib"
                        ? completed
                        : false,

                isha:
                    prayer === "isha"
                        ? completed
                        : false,

                periodMode:
                    periodMode || false,
            });

        return NextResponse.json({

            message:
                "Prayer Saved Successfully",

            data: newEntry,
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
// GET
// ========================================

export async function GET() {

    try {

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

        await connectDB();

        const today = new Date()
            .toISOString()
            .split("T")[0];

        // Get Today's Entry
        const entry =
            await NamazDiary.findOne({

                userId:
                    session.user.id,

                date: {
                    $regex: today,
                },

            }).sort({
                createdAt: -1,
            });

        return NextResponse.json(
            entry
        );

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