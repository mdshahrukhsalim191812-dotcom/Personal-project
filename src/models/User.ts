import mongoose, {
    Schema,
    models,
} from "mongoose";

const UserSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },

        password: {
            type: String,
            required: true,
        },

        gender: {
            type: String,

            enum: [
                "male",
                "female",
            ],

            required: true,
        },
        periodMode: {

            type: Boolean,

            default: false,
        },
        challengeMode: {

            type: String,

            enum: [
                "normal",
                "ontime",
                "takbireula",
            ],

            default: "normal",
        },
        normalStreak: {
            type: Number,
            default: 0,
        },

        onTimeStreak: {
            type: Number,
            default: 0,
        },

        takbireMissCount: {
            type: Number,
            default: 0,
        },
    },

    {
        timestamps: true,
    }
);

const User =
    models.User ||
    mongoose.model(
        "User",
        UserSchema
    );

export default User;