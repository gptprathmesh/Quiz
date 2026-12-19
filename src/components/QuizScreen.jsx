import { React, useState } from 'react'

function QuizScreen({ data, onFinish, key }) {
    const [id, setId] = useState(1);
    const [score, setScore] = useState(0);
    const [res, setRes] = useState("quiz");
    const [selectedOption, setSelectedOption] = useState(null);

    function validate(option) {
        if (res !== "quiz") return;

        setSelectedOption(option);

        if (data[id - 1].options[option] === data[id - 1].answer) {
            setRes("correct");
            setScore(prev => prev + 1);
        } else {
            setRes("wrong");
        }
    }

    function next(id) {
        if (id < data.length) {
            setId(id + 1);
            setRes("quiz");
            setSelectedOption(null);
        } else {
            onFinish(score);
        }
    }

    return (

        <div className="relative flex min-h-110 w-full max-w-2xl flex-col items-center rounded-3xl border border-indigo-400/20 bg-[#0B1020] p-8 text-center shadow-2xl shadow-indigo-950/40 md:p-12">

            {/* Score */}
            <div className="mb-8 flex w-full items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-300">
                    Quiz in progress
                </span>
                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm font-semibold text-violet-300">
                    Score: {score}
                </span>
            </div>

            {/* Question */}
            <div className="mb-8 w-full">
                <h1 className="mb-4 text-sm font-semibold tracking-widest text-slate-500">
                    QUESTION {id} / {data.length}
                </h1>

                <h2 className="text-xl font-bold leading-relaxed text-white md:text-2xl">
                    {data[id - 1].question}
                </h2>
            </div>

            {/* Options */}
            {/* Options */}
            <div className="flex w-full flex-col gap-3">
                {data[id - 1].options.map((option, index) => (
                    <button
                        key={index}
                        disabled={res !== "quiz"}
                        onClick={() => validate(index)}
                        className={`rounded-xl border p-4 text-left transition-all duration-200
                ${res === "quiz"
                                ? "border-white/10 bg-white/4 text-slate-200 hover:border-indigo-400/50 hover:bg-indigo-500/10 active:scale-[0.98]"
                                : selectedOption === index
                                    ? res === "correct"
                                        ? "border-2 border-emerald-500 bg-emerald-500/10 text-emerald-300"
                                        : "border-2 border-rose-500 bg-rose-500/10 text-rose-300"
                                    : "border-white/5 bg-slate-900/50 text-slate-500 opacity-40 cursor-not-allowed"
                            }
            `}
                    >
                        <span className="mr-3 font-bold text-indigo-400">
                            {String.fromCharCode(65 + index)}.
                        </span>
                        {option}
                    </button>
                ))}
            </div>

            {/* Feedback */}
            <div className="mt-6 flex w-full flex-col items-center gap-4">

                {res === "correct" && (
                    <p className="font-semibold text-emerald-400">
                        ✓ Correct answer!
                    </p>
                )}

                {res === "wrong" && (
                    <p className="font-semibold text-rose-400">
                        ✕ Incorrect answer!
                    </p>
                )}

                {res === "quiz" && (
                    <p className="text-sm text-slate-500">
                        Select an option to continue.
                    </p>
                )}

                <button
                    disabled={res === "quiz"}
                    onClick={() => next(id)}
                    className="w-full rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 p-3 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-900/40 disabled:cursor-not-allowed disabled:from-slate-700 disabled:to-slate-800 disabled:text-slate-500 disabled:shadow-none disabled:transform-none"
                >
                    Next Question →
                </button>

            </div>
        </div>

    )
}
export default QuizScreen;