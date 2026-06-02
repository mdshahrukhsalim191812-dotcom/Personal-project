import { getServerSession } from "next-auth";

import { authOptions } from "../api/auth/[...nextauth]/route";

import { redirect } from "next/navigation";

import NamazDiaryClient from "./NamazDiaryClient";

export default async function NamazDiaryPage() {
    const session =
        await getServerSession(authOptions);

    // Protect Route
    if (!session) {
        redirect("/login");
    }

    return (
        <NamazDiaryClient
            userName={
                session.user?.name || "User"
            }
            gender={
                session.user?.gender || "male"
            }
        />
    );
}