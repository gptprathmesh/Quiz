import React from 'react'

function ResultScreen({ score, onRestartQuiz }) {
    return (
        <div className="relative flex min-h-110 w-full max-w-2xl flex-col items-center justify-center overflow-hidden rounded-3xl border border-indigo-400/20 bg-[#0B1020] p-8 text-center shadow-2xl shadow-indigo-950/40 md:p-12">

            {/* Background glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/10 blur-[100px]"></div>
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]"></div>

            {/* Heading */}
            <div className="mb-8">
                <span className="rounded-full border border-indigo-400/20 bg-indigo-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-indigo-300">
                    Quiz Completed
                </span>
            </div>

            {/* Trophy */}
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/10 text-5xl shadow-lg shadow-violet-900/20">
                🏆
            </div>

            {/* Result title */}
            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                Well Done!
            </h1>

            <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400 md:text-base">
                You've completed the challenge. Here's how you performed.
            </p>

            {/* Score card */}
            <div className="mt-9 w-full max-w-sm rounded-2xl border border-white/10 bg-white/4 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
                    Your Final Score
                </p>

                <div className="my-4 flex items-baseline justify-center gap-2">
                    <span className="bg-linear-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-6xl font-black text-transparent">
                        {score}
                    </span>
                    <span className="text-xl font-semibold text-slate-500">
                        / 10
                    </span>
                </div>

                <p className="mt-3 text-sm font-medium text-emerald-400">
                    {score * 10}% Accuracy
                </p>
            </div>

            {/* Bottom message */}
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-slate-600">
                Keep learning. Keep building.
            </p>

            <button onClick={onRestartQuiz}
                className="mt-8 flex w-full max-w-sm items-center justify-center gap-3 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-lg shadow-indigo-950/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/30 active:translate-y-0 active:scale-[0.98]"
            >
                <span>↻</span>
                Restart Quiz
            </button>

        </div>
    );
}

export default ResultScreen;
