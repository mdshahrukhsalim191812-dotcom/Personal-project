export type ChallengeMode =
    | "normal"
    | "ontime"
    | "takbireula";

export type ChallengeResult = {
    challengeMode: ChallengeMode;
    normalStreak: number;
    onTimeStreak: number;
    takbireMissCount: number;
    unlockedOnTime: boolean;
    unlockedTakbireUla: boolean;
};

export function processChallenge(
    currentMode: ChallengeMode,

    prayerStatus: string,

    normalStreak: number,

    onTimeStreak: number,

    takbireMissCount: number
): ChallengeResult {

    let mode =
        currentMode;

    let normal =
        normalStreak;

    let onTime =
        onTimeStreak;

    let takbireMiss =
        takbireMissCount;

    // =====================================
    // NORMAL MODE
    // =====================================

    if (mode === "normal") {

        if (
            prayerStatus === "prayed"
        ) {

            normal++;

        }

        if (
            prayerStatus === "missed"
        ) {

            normal = 0;

        }
    }

    // =====================================
    // ON TIME MODE
    // =====================================

    if (mode === "ontime") {

        if (
            prayerStatus === "ontime"
        ) {

            onTime++;

        }

        if (
            prayerStatus === "prayed"
        ) {

            onTime = 0;

        }

        if (
            prayerStatus === "missed"
        ) {

            onTime = 0;

        }
    }

    // =====================================
    // TAKBIRE ULA MODE
    // =====================================

    if (mode === "takbireula") {

        if (
            prayerStatus === "takbireula"
        ) {

            takbireMiss = 0;

        }

        if (
            prayerStatus === "without_takbire"
        ) {

            takbireMiss++;

        }

        if (
            prayerStatus === "missed"
        ) {

            takbireMiss++;

        }

        // Downgrade To OnTime
        if (
            takbireMiss >= 5
        ) {

            mode = "ontime";

            takbireMiss = 0;
        }
    }

    return {
        challengeMode: mode,

        normalStreak: normal,

        onTimeStreak: onTime,

        takbireMissCount: takbireMiss,

        unlockedOnTime:
            normal >= 3,

        unlockedTakbireUla:
            onTime >= 5,
    };
}