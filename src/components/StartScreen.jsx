import React from 'react'

function StartScreen({ username, onStartQuiz }) {
    return (

        <div className="relative isolate flex min-h-110 w-full max-w-2xl flex-col items-center justify-between overflow-hidden rounded-3xl border border-indigo-400/20 bg-[#0B1020] p-8 text-center shadow-2xl shadow-indigo-950/40 md:p-12">

            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
                style={{
                    backgroundImage: "linear-gradient(rgba(129,140,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(129,140,248,0.5) 1px, transparent 1px)",
                    backgroundSize: "32px 32px"
                }}>
            </div>

            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-violet-600/20 blur-[100px]"></div>
            <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]"></div>

            {/* Header */}
            <div className="relative">
                <div className="flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-5 py-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
                    <h1 className="text-xs font-bold tracking-[0.3em] text-indigo-200">
                        QUIZ APP
                    </h1>
                </div>
            </div>

            {/* Main content */}
            <div className="relative my-12 flex flex-col items-center gap-5">

                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300">
                    &lt; Ready to begin? /&gt;
                </span>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
                    Think you know
                    <span className="mt-2 block bg-linear-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                        your code?
                    </span>
                </h2>

                <p className="max-w-md text-sm leading-7 text-slate-400 md:text-base">
                    Welcome, <span className="font-semibold text-indigo-300">{username}</span>.
                    Put your programming knowledge to the test with 10 carefully
                    selected questions.
                </p>

                {/* Quiz details */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                    <span className="rounded-xl border border-white/10 bg-white/4 px-4 py-2 text-xs text-slate-300">
                        <span className="font-bold text-white">10</span> Questions
                    </span>
                    <span className="rounded-xl border border-white/10 bg-white/4 px-4 py-2 text-xs text-slate-300">
                        <span className="font-bold text-white">4</span> Options
                    </span>
                    <span className="rounded-xl border border-white/10 bg-white/4 px-4 py-2 text-xs text-slate-300">
                        <span className="font-bold text-white">∞</span> Possibilities
                    </span>
                </div>
            </div>

            {/* CTA */}
            <button
                onClick={onStartQuiz}
                className="group relative flex w-full max-w-xs items-center justify-center gap-3 overflow-hidden rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-lg shadow-indigo-950/50 transition-all duration-300 hover:-translate-y-1 hover:from-violet-500 hover:to-indigo-500 hover:shadow-xl hover:shadow-violet-900/30 active:translate-y-0 active:scale-[0.98]"
            >
                <span>Start the Quiz</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>

            <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.25em] text-slate-600">
                Learn · Think · Execute
            </p>

        </div>

    );
}

export default StartScreen