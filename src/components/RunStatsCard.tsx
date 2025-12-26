import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Calendar, TrendingUp, Clock, Route, Zap, Award } from 'lucide-react';
import StatCard from "./StatCard.tsx";

interface RunSummaryProps {
    data: {
        totalDistanceKm: number;
        activeDays: number;
        totalActivities: number;
        totalMovingTimeHMS: string;
        longestActivityText: string;
        longestActivity: number | string;
        bestMonth: string;
    };
}

const RunSummary = ({ data }: RunSummaryProps) => {
    const [isLoaded, setIsLoaded] = useState(false);


    useEffect(() => {
        const id = requestAnimationFrame(() => setIsLoaded(true));
        return () => cancelAnimationFrame(id);
    }, []);

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
            }
        }
    };

    const item: Variants = {
        hidden: { opacity: 0, y: 30 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white overflow-hidden">
            {/* Ambient background effects */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-md mx-auto px-6 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-6"
                >
                    <div className="inline-block">
                        <div className="text-amber-400 text-sm font-light tracking-[0.3em] mb-2 uppercase">
                            Year In Review
                        </div>
                        <h1 className="text-5xl font-black tracking-tighter bg-gradient-to-br from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-2">
                            2025
                        </h1>
                        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                    </div>
                </motion.div>

                {/* Hero Stat */}
                {/* Compact Hero Stat */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
                    className="relative mb-4 flex items-center justify-between gap-6
             bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent
             backdrop-blur-md rounded-2xl px-6 py-5
             border border-amber-400/20 overflow-hidden"
                >
                    {/* Subtle grid texture */}
                    <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')]"/>

                    <div className="relative flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/20">
                            <Zap className="w-6 h-6 text-amber-400" strokeWidth={1.6} />
                        </div>

                        <div>
                            <div className="text-xs uppercase tracking-widest text-zinc-400">
                                Total Distance
                            </div>
                            <div className="text-sm text-amber-400 font-light">
                                kilometers conquered
                            </div>
                        </div>
                    </div>

                    <div className="relative text-right">
                        <div className="text-5xl md:text-5xl font-black tracking-tight text-white leading-none">
                            {Math.round(data.totalDistanceKm)}
                        </div>
                    </div>
                </motion.div>


                {/* Stats Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate={isLoaded ? "show" : "hidden"}
                    className="grid grid-cols-2 gap-4 mb-2"
                >
                    <StatCard
                        icon={Calendar}
                        label="Active Days"
                        value={data.activeDays}
                        accent="text-blue-400"
                        item={item}
                    />
                    <StatCard
                        icon={TrendingUp}
                        label="Activities"
                        value={data.totalActivities}
                        accent="text-emerald-400"
                    />
                    <StatCard
                        icon={Clock}
                        label="Moving Time"
                        value={data.totalMovingTimeHMS}
                        accent="text-purple-400"
                    />
                    <StatCard
                        icon={Route}
                        label={`Longest ${data.longestActivityText}`}
                        value={data.longestActivity}
                        accent="text-rose-400"
                    />
                </motion.div>

                {/* Best Month Highlight */}
                <motion.div
                    variants={item}
                    initial="hidden"
                    animate={isLoaded ? "show" : "hidden"}
                    className="relative bg-gradient-to-r from-zinc-900/80 to-zinc-950/80 backdrop-blur-sm rounded-2xl p-4 border border-zinc-800/50 text-center"
                >
                    <Award className="w-8 h-8 mx-auto mb-3 text-amber-400" strokeWidth={1.5} />
                    <div className="text-zinc-400 text-sm font-light tracking-wide mb-1 uppercase">
                        Peak Performance
                    </div>
                    <div className="text-2xl font-bold text-amber-400 tracking-tight">
                        {data.bestMonth}
                    </div>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-2 text-center"
                >
                    <div className="text-zinc-500 text-xs font-light tracking-wider uppercase mt-6">
                        Every move counts, check yours FREE at <br/><span className="text-amber-400 font-semibold normal-case">motion.jamshack.dev</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default RunSummary;