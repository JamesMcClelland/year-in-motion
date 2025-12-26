import {motion} from 'framer-motion';
import {
    Activity,
    Backpack,
    Calendar,
    Clock,
    Footprints,
    Target,
    Trophy,
    Zap
} from 'lucide-react';
import ActivityMixStack from "./ActivityMixStack.tsx";
import MonthlyActivitySpread from "./MonthlyActivitySpread.tsx";
import RunStatsCard from "./RunStatsCard.tsx";
import PercentChange from "./PercentChange.tsx";
import type {Metrics} from "../metrics.ts";
import type { JSX } from "react";

export function metricStories(metrics: Metrics): Array<{ id: number; bg: string; accent?: string; content: JSX.Element }> {
    const m = metrics.slideMetrics;
    const lastYearM = metrics.previousYearMetrics;

    return [
        // Slide 1: Big Numbers
        {
            id: 1,
            bg: 'bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950',
            accent: '#10b981',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden p-2">
                    {/* Background Pattern */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.1 }}
                        transition={{ duration: 1.4 }}
                        className="absolute inset-0"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                            backgroundSize: '40px 40px'
                        }}
                    />

                    <motion.div
                        initial={{ scale: 0.95, rotate: -10, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="absolute top-12 text-white/5 text-[9rem] font-black"
                    >
                        2025
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: -40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.9, ease: 'easeOut' }}
                        className="text-6xl font-black text-white mb-8 tracking-tighter"
                        style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '-0.05em' }}
                    >
                        YOUR YEAR
                    </motion.h1>

                    <div className="flex flex-col items-center gap-10 p-6">

                        {/* Activities */}
                        <div className="flex flex-col items-center text-center">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.2, duration: 0.6 }}
                                className="text-4xl font-black text-white mb-2"
                            >
                                {m.totals.activities}
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 0.6, y: 0 }}
                                transition={{ delay: 1.35, duration: 0.5 }}
                                className="text-white text-lg uppercase tracking-wider mb-2"
                            >
                                Activities
                            </motion.div>

                            <PercentChange
                                lastYearTotal={lastYearM?.slideMetrics.totals?.activities}
                                thisYearTotal={m.totals.activities}
                                delaySeconds={1.6}
                            />
                        </div>

                        {/* Distance */}
                        <div className="flex flex-col items-center text-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 2.2, duration: 0.6, ease: 'easeOut' }}
                                className="text-4xl font-black text-emerald-400 mb-2"
                            >
                                {m.totals.distanceKm.toFixed(0)}
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 0.6, y: 0 }}
                                transition={{ delay: 2.35, duration: 0.5 }}
                                className="text-white text-lg uppercase tracking-wider mb-2"
                            >
                                Kilometers
                            </motion.div>

                            <PercentChange
                                lastYearTotal={lastYearM?.slideMetrics.totals?.distanceKm}
                                thisYearTotal={m.totals.distanceKm}
                                delaySeconds={2.6}
                            />
                        </div>

                        {/* Moving Time */}
                        <div className="flex flex-col items-center text-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 3.2, duration: 0.6, ease: 'easeOut' }}
                                className="text-4xl font-black text-white mb-2"
                            >
                                {m.totals.movingTimeHMS.split(':')[0]}h
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 0.6, y: 0 }}
                                transition={{ delay: 3.35, duration: 0.5 }}
                                className="text-white text-lg uppercase tracking-wider mb-2"
                            >
                                Moving Time
                            </motion.div>

                            <PercentChange
                                lastYearTotal={lastYearM?.slideMetrics.totals?.movingTimeSec}
                                thisYearTotal={m.totals.movingTimeSec}
                                delaySeconds={3.6}
                            />

                            <motion.div initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 4.1, duration: 0.6 }}
                                        className={'text-sm text-white/40 mt-4'}>
                                * Year-over-year comparisons are against 2024
                            </motion.div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 4.1, duration: 0.6 }}
                        className="absolute bottom-12"
                    >
                        <Footprints className="w-16 h-16 text-emerald-400/30" />
                    </motion.div>
                </div>
            )
        },

        // Slide 2: Activity Mix
        {
            id: 2,
            bg: 'bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50',
            accent: '#10b981',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
                    <motion.h2
                        initial={{opacity: 0, x: -100}}
                        animate={{opacity: 1, x: 0}}
                        transition={{type: "spring", stiffness: 50}}
                        className="text-6xl font-black mb-4 text-slate-900 z-20"
                        style={{fontFamily: "'Inter', sans-serif"}}
                    >
                        ACTIVITY MIX
                    </motion.h2>

                    <ActivityMixStack activityMix={metrics.slideMetrics.activityMix} />
                    <motion.div
                        initial={{scale: 0, rotate: 0}}
                        animate={{scale: 1, rotate: 360}}
                        transition={{delay: 1, duration: 1, type: "spring"}}
                        className="absolute top-12 right-12 z-10"
                    >
                        <Activity className="w-24 h-24 text-orange-300"/>
                    </motion.div>
                </div>
            )
        },

        // Slide 3: Consistency
        {
            id: 3,
            bg: 'bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900',
            accent: '#10b981',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-white">
                    <motion.div
                        initial={{opacity: 0, scale: 0}}
                        animate={{opacity: 0.1, scale: 1}}
                        transition={{duration: 1}}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <Calendar className="w-[40rem] h-[40rem] text-white"/>
                    </motion.div>

                    <motion.h2
                        initial={{opacity: 0, y: -30}}
                        animate={{opacity: 1, y: 0}}
                        className="text-5xl font-black mb-8"
                    >
                        CONSISTENCY
                    </motion.h2>

                    <motion.p
                        initial={{opacity: 0, y: -10}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.4}}
                        className="text-lg text-white/70 max-w-2xl text-center mb-10"
                    >
                        Here's to your dedication! These stats highlight your efforts throughout the year.
                    </motion.p>

                    <div className="flex gap-8 relative z-10">
                        <motion.div
                            initial={{opacity: 0, scale: 0}}
                            animate={{opacity: 1, scale: 1}}
                            transition={{delay: 1.5, type: "spring", stiffness: 150}}
                            className="text-center"
                        >
                            <div className="mb-4">
                                <Calendar className="w-16 h-16 mx-auto text-emerald-400"/>
                            </div>
                            <div className="text-5xl font-black text-emerald-400 mb-2">
                                {m.consistency.activeDays}
                            </div>
                            <div className="text-xl text-white/70 uppercase tracking-wider">
                                Active Days
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{opacity: 0, scale: 0}}
                            animate={{opacity: 1, scale: 1}}
                            transition={{delay: 2.5, type: "spring", stiffness: 150}}
                            className="text-center"
                        >
                            <div className="mb-4">
                                <Target className="w-16 h-16 mx-auto text-cyan-400"/>
                            </div>
                            <div className="text-5xl font-black text-cyan-400 mb-2">
                                {m.consistency.activeWeeks}
                            </div>
                            <div className="text-xl text-white/70 uppercase tracking-wider">
                                Active Weeks
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{opacity: 0, scale: 0}}
                            animate={{opacity: 1, scale: 1}}
                            transition={{delay: 3.5, type: "spring", stiffness: 150}}
                            className="text-center"
                        >
                            <div className="mb-4">
                                <Zap className="w-16 h-16 mx-auto text-yellow-400"/>
                            </div>
                            <div className="text-5xl font-black text-yellow-400 mb-2">
                                {m.consistency.longestStreakDays}
                            </div>
                            <div className="text-xl text-white/70 uppercase tracking-wider">
                                Day Streak
                            </div>
                        </motion.div>
                    </div>
                </div>
            )
        },
        {
            id: 4,
            bg: 'bg-gradient-to-br from-indigo-950 via-blue-900 to-purple-900',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-white">
                    <motion.div
                        initial={{rotate: 0, opacity: 0}}
                        animate={{rotate: 360, opacity: 0.15}}
                        transition={{duration: 20, repeat: Infinity, ease: "linear"}}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <Clock className="w-[50rem] h-[50rem]"/>
                    </motion.div>

                    <motion.h2
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        transition={{delay: 0.5}}
                        className="text-5xl font-black mb-16"
                    >
                        WHEN YOU TRAIN
                    </motion.h2>

                    <div className="grid grid-cols-1 gap-8 relative z-10">
                        <motion.div
                            initial={{opacity: 0, x: -50}}
                            animate={{opacity: 1, x: 0}}
                            transition={{delay: 1.5, duration: 0.6}}
                            className="text-center p-8 bg-white/10 rounded-3xl backdrop-blur-sm"
                        >
                            <div className="text-5xl font-black text-blue-400 mb-3">
                                {m.timePatterns.mostCommonDayOfWeek}
                            </div>
                            <div className="text-lg text-white/70 uppercase tracking-wider">
                                Favourite Day
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{opacity: 0, x: 50}}
                            animate={{opacity: 1, x: 0}}
                            transition={{delay: 2.5, duration: 0.6}}
                            className="text-center p-8 bg-white/10 rounded-3xl backdrop-blur-sm"
                        >
                            <div className="text-5xl font-black text-purple-400 mb-3">
                                {m.timePatterns.mostCommonHourLabel}
                            </div>
                            <div className="text-lg text-white/70 uppercase tracking-wider">
                                Peak Hour
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{opacity: 0, y: 50}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 3.5}}
                        className="mt-8 text-center"
                    >
                        <div className="text-2xl font-bold mb-2">
                            Weekend vs Weekday
                        </div>
                        <div className="flex items-center gap-4 justify-center">
                            <div className="text-4xl font-black text-indigo-400">
                                {m.timePatterns.weekendVsWeekday.weekend}
                            </div>
                            <div className="text-3xl font-bold text-white/50">/</div>
                            <div className="text-4xl font-black text-pink-400">
                                {m.timePatterns.weekendVsWeekday.weekday}
                            </div>
                            <div className="text-lg text-white/70 ml-2">
                                ({(m.timePatterns.weekendVsWeekday.weekendPct * 100).toFixed(0)}% weekend)
                            </div>
                        </div>
                    </motion.div>
                </div>
            )
        },

        // Slide 5: Monthly Progression
        {
            id: 5,
            bg: 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-white">
                    <motion.h2
                        initial={{opacity: 0, y: -30}}
                        animate={{opacity: 1, y: 0}}
                        className="text-5xl font-black mb-8"
                    >
                        MONTH BY MONTH
                    </motion.h2>


                    <motion.p
                        initial={{opacity: 0, y: -10}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.4}}
                        className="text-lg text-white/70 max-w-2xl text-center mb-10"
                    >
                        How your year unfolded, one month at a time.
                    </motion.p>

                    <MonthlyActivitySpread monthly={m.monthlyProgression.monthly} />
                </div>
            )
        },

        // Slide 6: Personal Bests
        {
            id: 6,
            bg: 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
                    <motion.div
                        initial={{scale: 0, rotate: -180}}
                        animate={{scale: 1, rotate: 0}}
                        transition={{type: "spring", stiffness: 100}}
                        className="absolute top-8"
                    >
                        <Trophy className="w-32 h-32 text-yellow-200/30"/>
                    </motion.div>

                    <motion.h2
                        initial={{opacity: 0, scale: 0.5}}
                        animate={{opacity: 1, scale: 1}}
                        transition={{type: "spring", stiffness: 150}}
                        className="text-6xl font-black mb-8 text-white drop-shadow-2xl"
                    >
                        YEARLY BESTS
                    </motion.h2>

                    <div className="space-y-6 max-w-3xl w-full">
                        {/* Fastest 1K */}
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.8, type: "spring", stiffness: 160, damping: 18 }}
                            whileHover={{ scale: 1.02 }}
                            className="relative overflow-hidden rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 bg-gradient-to-br from-orange-50 via-white to-amber-50"
                        >
                            <motion.div
                                aria-hidden
                                className="absolute top-2 right-3 h-16 w-16 rounded-full bg-orange-400/20 blur-2x"
                                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.85, 0.6] }}
                                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="text-3xl leading-none">
                                            <motion.div
                                                animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.1, 1] }}
                                                transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
                                            >
                                                🔥
                                            </motion.div>
                                        </div>
                                        <div className="text-xl sm:text-2xl font-black text-slate-800">Fastest 1K</div>
                                    </div>
                                    <div className="text-5xl sm:text-6xl font-black tracking-tight text-slate-900 mb-1">
                                        {m.personalBests.fastestAvgPaceOver1k?.pace}
                                    </div>
                                    <div className="text-slate-600 italic">
                                        {m.personalBests.fastestAvgPaceOver1k?.activity.name}
                                    </div>
                                </div>

                                <motion.div
                                    className="shrink-0 text-xs font-bold px-3 py-2 rounded-full bg-orange-500 text-white shadow-lg"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.45 }}
                                >
                                    PB
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Fastest 5K */}
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 1.6, type: "spring", stiffness: 160, damping: 18 }}
                            whileHover={{ scale: 1.02 }}
                            className="relative overflow-hidden rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 bg-gradient-to-br from-cyan-50 via-white to-sky-50"
                        >
                            <motion.div
                                aria-hidden
                                className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-cyan-400/20 blur-2xl"
                                animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }}
                                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="text-3xl leading-none">
                                            {/*Shake the lightning bolt up and down, and shimmer it*/}
                                            <motion.div
                                                animate={{ y: [0, 2, 3, 4, 3, 0], scale: [1, 1.1, 1, 1.05, 1, 1] }}
                                                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                                            >
                                                ⚡
                                            </motion.div>
                                        </div>
                                        <div className="text-xl sm:text-2xl font-black text-slate-800">Fastest 5K</div>
                                    </div>
                                    <div className="text-5xl sm:text-6xl font-black tracking-tight text-slate-900 mb-1">
                                        {m.personalBests.fastestAvgPaceOver5k?.pace}
                                    </div>
                                    <div className="text-slate-600 italic">
                                        {m.personalBests.fastestAvgPaceOver5k?.activity.name}
                                    </div>
                                </div>

                                <motion.div
                                    className="shrink-0 text-xs font-bold px-3 py-2 rounded-full bg-cyan-600 text-white shadow-lg"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    PB
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Longest Run */}
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 2.4, type: "spring", stiffness: 160, damping: 18 }}
                            whileHover={{ scale: 1.02 }}
                            className="relative overflow-hidden rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50"
                        >
                            <motion.div
                                aria-hidden
                                className="absolute -top-12 left-1/2 -translate-x-1/2 h-48 w-48 rounded-full bg-violet-400/20 blur-2xl"
                                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.85, 0.5] }}
                                transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
                            />

                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="text-3xl leading-none">
                                            <motion.span
                                                animate={{ x: [0, 4, 0] }}
                                                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                                            >
                                                🏁
                                            </motion.span>
                                        </div>
                                        <div className="text-xl sm:text-2xl font-black text-slate-800">Longest {m.personalBests.longestSingleActivity?.type}</div>
                                    </div>

                                    <div className="text-5xl sm:text-6xl font-black tracking-tight text-slate-900 mb-1">
                                        {m.personalBests.longestSingleActivity?.distanceKm.toFixed(1)} km
                                    </div>

                                    <div className="text-slate-600 italic">
                                        {m.personalBests.longestSingleActivity?.name}
                                    </div>
                                </div>

                                <motion.div
                                    className="shrink-0 text-xs font-bold px-3 py-2 rounded-full bg-violet-600 text-white shadow-lg"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.75 }}
                                >
                                    Epic
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            )
        },

        // Slide 7: Gear
        {
            id: 7,
            bg: 'bg-gradient-to-br from-slate-100 via-stone-100 to-zinc-200',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
                    <motion.div
                        initial={{scale: 0, rotate: -180}}
                        animate={{scale: 1, rotate: 0}}
                        transition={{type: "spring", stiffness: 100}}
                        className="absolute top-12 right-12"
                    >
                        <Backpack className="w-32 h-32 text-slate-900/10"/>
                    </motion.div>
                    <motion.h2
                        initial={{opacity: 0, y: -30}}
                        animate={{opacity: 1, y: 0}}
                        className="text-5xl font-black mb-16 text-slate-900"
                    >
                        YOUR GEAR
                    </motion.h2>

                    <div className="space-y-6 w-full max-w-2xl">
                        {/*Only use the first 5 items of gear */}
                        {m.gear.gearBreakdown.slice(0, 3).map((g, i: number) => (
                            <motion.div
                                key={g.gear}
                                initial={{opacity: 0, scale: 0.8}}
                                animate={{opacity: 1, scale: 1}}
                                transition={{delay: 0.5 + i * 0.2, type: "spring"}}
                                className="bg-white p-8 rounded-2xl shadow-xl border-4 border-slate-900"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div>
                                            <div className="text-2xl font-black text-slate-900">{g.gear}</div>
                                            <div className="text-slate-600 font-medium">{g.activities} activities</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-4xl font-black text-slate-900">
                                            {g.distanceKm.toFixed(0)}
                                        </div>
                                        <div className="text-slate-600 font-bold">kilometers</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )
        },

        // Slide 8: Effort & Intensity
        {
            id: 8,
            bg: 'bg-gradient-to-br from-purple-900 via-fuchsia-900 to-pink-900',
            content: (
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-white">
                    <motion.div
                        initial={{scale: 0}}
                        animate={{scale: [1, 1.2, 1]}}
                        transition={{duration: 2, repeat: Infinity}}
                        className="absolute inset-0 flex items-center justify-center opacity-10"
                    >
                        <Zap className="w-[60rem] h-[60rem]"/>
                    </motion.div>

                    <motion.h2
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        className="text-6xl font-black mb-20 relative z-10"
                    >
                        INTENSITY
                    </motion.h2>

                    <div className="space-y-12 relative z-10">
                        <motion.div
                            initial={{opacity: 0, scale: 0}}
                            animate={{opacity: 1, scale: 1}}
                            transition={{delay: 0.6, type: "spring"}}
                            className="text-center"
                        >
                            <div className="text-7xl font-black text-fuchsia-400 mb-3">
                                {m.effortAndIntensity.avgSessionDurationHMS}
                            </div>
                            <div className="text-2xl text-white/80">Average Session</div>
                        </motion.div>

                        <motion.div
                            initial={{opacity: 0, scale: 0}}
                            animate={{opacity: 1, scale: 1}}
                            transition={{delay: 1, type: "spring"}}
                            className="text-center"
                        >
                            <div className="text-5xl font-bold text-pink-400 mb-3">
                                {m.effortAndIntensity.medianSessionDurationHMS}
                            </div>
                            <div className="text-xl text-white/70">Median Session</div>
                        </motion.div>

                        <motion.div
                            initial={{opacity: 0, y: 30}}
                            animate={{opacity: 1, y: 0}}
                            transition={{delay: 2}}
                            className="flex gap-4 justify-center"
                        >
                            <div className="text-center bg-white/10 px-8 py-6 rounded-2xl backdrop-blur-sm">
                                <div className="text-3xl font-black text-purple-300">
                                    {m.effortAndIntensity.durationSplitCounts.short}
                                </div>
                                <div className="text-sm text-white/70 uppercase tracking-wider">Short</div>
                            </div>
                            <div className="text-center bg-white/10 px-8 py-6 rounded-2xl backdrop-blur-sm">
                                <div className="text-3xl font-black text-fuchsia-300">
                                    {m.effortAndIntensity.durationSplitCounts.medium}
                                </div>
                                <div className="text-sm text-white/70 uppercase tracking-wider">Medium</div>
                            </div>
                            <div className="text-center bg-white/10 px-8 py-6 rounded-2xl backdrop-blur-sm">
                                <div className="text-3xl font-black text-pink-300">
                                    {m.effortAndIntensity.durationSplitCounts.long}
                                </div>
                                <div className="text-sm text-white/70 uppercase tracking-wider">Long</div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            )
        },
        //
        // // Slide 9: Highlights
        // {
        //     id: 9,
        //     bg: 'bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600',
        //     content: (
        //         <div
        //             className="relative w-full h-full flex flex-col items-center justify-center p-16 text-white overflow-hidden">
        //             {[...Array(20)].map((_, i) => (
        //                 <motion.div
        //                     key={i}
        //                     initial={{opacity: 0, scale: 0}}
        //                     animate={{opacity: [0, 1, 0], scale: [0, 1, 0]}}
        //                     transition={{
        //                         duration: 3,
        //                         delay: i * 0.2,
        //                         repeat: Infinity,
        //                         repeatDelay: 3
        //                     }}
        //                     className="absolute w-2 h-2 bg-white rounded-full"
        //                     style={{
        //                         left: `${Math.random() * 100}%`,
        //                         top: `${Math.random() * 100}%`
        //                     }}
        //                 />
        //             ))}
        //
        //             <motion.h2
        //                 initial={{opacity: 0, scale: 0}}
        //                 animate={{opacity: 1, scale: 1}}
        //                 transition={{type: "spring", stiffness: 150}}
        //                 className="text-7xl font-black mb-20 drop-shadow-2xl"
        //             >
        //                 HIGHLIGHTS
        //             </motion.h2>
        //
        //             <div className="space-y-10 relative z-10">
        //                 <motion.div
        //                     initial={{opacity: 0, x: -100}}
        //                     animate={{opacity: 1, x: 0}}
        //                     transition={{delay: 0.3}}
        //                     className="bg-white/20 backdrop-blur-md p-8 rounded-3xl border-2 border-white/30"
        //                 >
        //                     <div className="flex items-center gap-4 mb-3">
        //                         <Mountain className="w-10 h-10"/>
        //                         <div className="text-2xl font-bold">Biggest Climb</div>
        //                     </div>
        //                     <div className="text-6xl font-black mb-2">
        //                         {m.highlights.biggestElevationActivity?.elevationGainM}m
        //                     </div>
        //                     <div className="text-xl italic opacity-90">
        //                         {m.highlights.biggestElevationActivity?.name}
        //                     </div>
        //                 </motion.div>
        //
        //                 <motion.div
        //                     initial={{opacity: 0, x: 100}}
        //                     animate={{opacity: 1, x: 0}}
        //                     transition={{delay: 0.5}}
        //                     className="bg-white/20 backdrop-blur-md p-8 rounded-3xl border-2 border-white/30"
        //                 >
        //                     <div className="flex items-center gap-4 mb-3">
        //                         <Zap className="w-10 h-10"/>
        //                         <div className="text-2xl font-bold">Lightning Fast</div>
        //                     </div>
        //                     <div className="text-6xl font-black mb-2">
        //                         {m.highlights.fastestPaceActivity?.pace}
        //                     </div>
        //                     <div className="text-xl italic opacity-90">
        //                         {m.highlights.fastestPaceActivity?.name}
        //                     </div>
        //                 </motion.div>
        //
        //                 <motion.div
        //                     initial={{opacity: 0, x: -100}}
        //                     animate={{opacity: 1, x: 0}}
        //                     transition={{delay: 0.7}}
        //                     className="bg-white/20 backdrop-blur-md p-8 rounded-3xl border-2 border-white/30"
        //                 >
        //                     <div className="flex items-center gap-4 mb-3">
        //                         <Target className="w-10 h-10"/>
        //                         <div className="text-2xl font-bold">Epic Distance</div>
        //                     </div>
        //                     <div className="text-6xl font-black mb-2">
        //                         {m.highlights.longestActivity?.distanceKm.toFixed(1)}km
        //                     </div>
        //                     <div className="text-xl italic opacity-90">
        //                         {m.highlights.longestActivity?.name}
        //                     </div>
        //                 </motion.div>
        //             </div>
        //         </div>
        //     )
        // },
        //
        // // Slide 10: Summary
        {
            id: 10,
            bg: 'bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950',
            content: (
                <RunStatsCard data={m.summary} />
            )
        }
    ];
}


export default metricStories;
