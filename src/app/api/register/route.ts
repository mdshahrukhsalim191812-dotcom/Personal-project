import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
    try {
        const { name, email, password, gender } = await req.json();

        // Connect Database
        await connectDB();

        // Check Existing User
        const existingUser = await User.findOne({
            email,
        });

        if (existingUser) {
            return NextResponse.json(
                {
                    message: "User already exists",
                },
                {
                    status: 400,
                }
            );
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        // Create User
        await User.create({
            name,
            email,
            password: hashedPassword,
            gender,
        });

        return NextResponse.json(
            {
                message: "User registered successfully",
            },
            {
                status: 201,
            }
        );
    } catch (error) {

        console.error("Error in registration:", error);

        return NextResponse.json(
            {
                message: "Something went wrong",
            },
            {
                status: 500,
            }
        );
    }
}