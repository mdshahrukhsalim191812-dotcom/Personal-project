import mongoose, { Schema, models, } from "mongoose";

const NamazSchema = new Schema(
    {
        userId: {
            type: String,
            required: true,
        },

        date: {
            type: String,
            required: true,
        },

        fajr: {
            type: String,

            enum: [
                "missed",
                "prayed",
                "ontime",
                "takbireula",
            ],

            default: "missed",
        },

        zuhr: {
            type: String,

            enum: [
                "missed",
                "prayed",
                "ontime",
                "takbireula",
            ],

            default: "missed",
        },

        asr: {
            type: String,

            enum: [
                "missed",
                "prayed",
                "ontime",
                "takbireula",
            ],

            default: "missed",
        },

        maghrib: {
            type: String,

            enum: [
                "missed",
                "prayed",
                "ontime",
                "takbireula",
            ],

            default: "missed",
        },

        isha: {
            type: String,

            enum: [
                "missed",
                "prayed",
                "ontime",
                "takbireula",
            ],

            default: "missed",
        },
        periodMode: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true,
    }
);

const Namaz =
    models.Namaz ||
    mongoose.model(
        "Namaz",
        NamazSchema
    );

export default Namaz;