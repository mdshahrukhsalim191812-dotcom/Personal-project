import { NextResponse } from "next/server";

import { getServerSession } from "next-auth";

import { authOptions } from "../auth/[...nextauth]/route";

import connectDB from "@/lib/mongodb";

import NamazDiary from "@/models/NamazDiary";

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

        // Get All User Entries
        const entries =
            await NamazDiary.find({

                userId:
                    session.user.id,

            }).sort({
                date: -1,
            });

        let streak = 0;

        // Loop Through Entries
        for (const entry of entries) {

            // Female Period Protection
            if (
                entry.periodMode === true
            ) {

                streak++;

                continue;
            }

            // Count completed prayers
            const completedCount = [

                entry.fajr,
                entry.zuhr,
                entry.asr,
                entry.maghrib,
                entry.isha,

            ].filter(Boolean).length;

            // Full Day Completed
            if (completedCount === 5) {

                streak++;

            } else {

                break;
            }
        }

        return NextResponse.json({
            streak,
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