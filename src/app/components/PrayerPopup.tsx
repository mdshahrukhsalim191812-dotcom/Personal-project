type Props = {
    open: boolean;
    prayerName: string;
    onClose: () => void;
    challengeMode: string;
    onAnswer: (
        answer: string
    ) => void;
};

export default function PrayerPopup({
    open,
    prayerName,
    onClose,
    onAnswer,
    challengeMode,
}: Props) {

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-md flex items-center justify-center">

            <div className="w-full max-w-md bg-[#0b1120] border border-white/10 rounded-[35px] p-8">

                <h2 className="text-3xl font-black leading-tight">

                    {
                        challengeMode === "normal"
                            ? `Did you pray ${prayerName}?`

                            : challengeMode === "ontime"
                                ? `Did you pray ${prayerName} on time?`

                                : `Did you catch first Takbir in ${prayerName}?`
                    }

                </h2>
                <div className="space-y-4 mt-8">

                    {
                        challengeMode === "normal" && (

                            <>
                                <button
                                    onClick={() => {

                                        onAnswer(
                                            "prayed"
                                        );

                                        onClose();
                                    }}
                                    className="w-full bg-blue-500 hover:bg-blue-600 py-4 rounded-2xl font-semibold"
                                >
                                    Prayed
                                </button>

                                <button
                                    onClick={() => {

                                        onAnswer(
                                            "missed"
                                        );

                                        onClose();
                                    }}
                                    className="w-full bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-semibold"
                                >
                                    Missed
                                </button>
                            </>
                        )
                    }

                    {
                        challengeMode === "ontime" && (

                            <>
                                <button
                                    onClick={() => {

                                        onAnswer(
                                            "ontime"
                                        );

                                        onClose();
                                    }}
                                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-4 rounded-2xl font-semibold"
                                >
                                    On Time
                                </button>

                                <button
                                    onClick={() => {

                                        onAnswer(
                                            "prayed"
                                        );

                                        onClose();
                                    }}
                                    className="w-full bg-blue-500 hover:bg-blue-600 py-4 rounded-2xl font-semibold"
                                >
                                    Prayed But Late
                                </button>
                            </>
                        )
                    }

                    {
                        challengeMode === "takbireula" && (

                            <>
                                <button
                                    onClick={() => {

                                        onAnswer(
                                            "takbireula"
                                        );

                                        onClose();
                                    }}
                                    className="w-full bg-green-500 hover:bg-green-600 py-4 rounded-2xl font-semibold"
                                >
                                    Takbire Ula
                                </button>

                                <button
                                    onClick={() => {

                                        onAnswer(
                                            "without_takbire"
                                        );

                                        onClose();
                                    }}
                                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-4 rounded-2xl font-semibold"
                                >
                                    Without Takbire Ula
                                </button>
                            </>
                        )
                    }

                    <button
                        onClick={onClose}
                        className="w-full border border-white/10 hover:bg-white/10 py-4 rounded-2xl font-semibold"
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>
    );
}