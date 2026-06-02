import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "../auth/[...nextauth]/route";

import connectDB from "@/lib/mongodb";

import NamazDiary from "@/models/NamazDiary";

export async function POST(req: Request) {

    try {

        await connectDB();
        const session = await getServerSession(authOptions);
        const body = await req.json();

        if (!session) {
            return NextResponse.json({
                message: "Unauthorized",
            }, {
                status: 401,
            });
        }

        const today = new Date()
            .toISOString()
            .split("T")[0];

        const existingEntry =
            await NamazDiary.findOne({
                userId: session.user.id,
                date: {
                    $regex: today,
                },
            });

        if (existingEntry) {

            existingEntry[
                body.prayer
            ] = body.completed;

            await existingEntry.save();

            return Response.json({
                message:
                    "Prayer updated",
            });
        }

        const newEntry =
            await NamazDiary.create({

                userId:
                    session.user.id,

                date:
                    new Date().toISOString(),

                fajr:
                    body.prayer ===
                    "fajr",

                zuhr:
                    body.prayer ===
                    "zuhr",

                asr:
                    body.prayer ===
                    "asr",

                maghrib:
                    body.prayer ===
                    "maghrib",

                isha:
                    body.prayer ===
                    "isha",
            });

        return Response.json({
            message:
                "Prayer saved",
            data: newEntry,
        });

        return NextResponse.json({
            message: "Saved Successfully",
            data: newEntry,
        });

    } catch (error) {

        console.log(error);

        return NextResponse.json(
            {
                message: "Server Error",
            },
            {
                status: 500,
            }
        );
    }
}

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
                { status: 401 }
            );
        }

        await connectDB();

        const entry =
            await NamazDiary.findOne({
                userId:
                    session.user.id,
            }).sort({
                createdAt: -1,
            });

        return NextResponse.json(
            entry
        );

    } catch (error) {

        console.error(error);

        return NextResponse.json(
            {
                message:
                    "Server Error",
            },
            { status: 500 }
        );
    }
}