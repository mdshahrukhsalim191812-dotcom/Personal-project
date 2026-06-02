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
            type: Boolean,
            default: false,
        },

        zuhr: {
            type: Boolean,
            default: false,
        },

        asr: {
            type: Boolean,
            default: false,
        },

        maghrib: {
            type: Boolean,
            default: false,
        },

        isha: {
            type: Boolean,
            default: false,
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