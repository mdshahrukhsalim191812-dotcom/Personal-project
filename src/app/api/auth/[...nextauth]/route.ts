import NextAuth from "next-auth";

import CredentialsProvider from "next-auth/providers/credentials";

import bcrypt from "bcryptjs";

import connectDB from "@/lib/mongodb";

import User from "@/models/User";

export const authOptions = {

    providers: [

        CredentialsProvider({

            name: "credentials",

            credentials: {

                email: {},

                password: {},
            },

            async authorize(credentials) {

                await connectDB();

                const user =
                    await User.findOne({
                        email:
                            credentials?.email,
                    });

                if (!user) {

                    throw new Error(
                        "User not found"
                    );
                }

                const isPasswordCorrect =
                    await bcrypt.compare(
                        credentials!.password,
                        user.password
                    );

                if (
                    !isPasswordCorrect
                ) {

                    throw new Error(
                        "Invalid password"
                    );
                }

                return {

                    id: user._id.toString(),

                    name: user.name,

                    email: user.email,

                    gender: user.gender,
                };
            },
        }),
    ],

    session: {

        strategy: "jwt" as const,
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.gender = user.gender;
            }

            return token;
        },

        async session({
            session,
            token,
        }) {
            if (session.user) {
                session.user.id =
                    token.id as string;

                session.user.gender =
                    token.gender as string;
            }

            return session;
        },
    },

    secret:
        process.env.NEXTAUTH_SECRET,

    pages: {

        signIn: "/login",
    },
};

const handler =
    NextAuth(authOptions);

export {
    handler as GET,
    handler as POST,
};