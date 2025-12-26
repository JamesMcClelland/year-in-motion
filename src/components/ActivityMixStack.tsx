import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

function ActivityMixStack({ activityMix }: { activityMix: any }) {
    //Get the top 3 activities, calculate the remainder as 'Other' in a variable to be used later
    const items = useMemo(() => {
        if (!activityMix.byType || activityMix.byType.length === 0) return [];
        return activityMix.byType.slice(0, Math.min(3, activityMix.byType.length))
    }, [activityMix.byType]);

    const remainingPercentage = useMemo(() => {
        if (!activityMix.byType || activityMix.byType.length === 0) return 0;
        const topItems = activityMix.byType.slice(0, Math.min(3, activityMix.byType.length));
        const topPct = topItems.reduce((sum: number, item: any) => sum + item.pct, 0);
        return Math.max(0, 1 - topPct);
    }, [activityMix.byType]);

    const remainingTypeCount = useMemo(() => {
        if (!activityMix.byType || activityMix.byType.length <= 3) return 0;
        return activityMix.byType.length - 3;
    }, [activityMix.byType]);

    const [visibleCount, setVisibleCount] = useState(0);
    const runIdRef = useRef(0);

    // Timing (single row, fully complete)
    const rowInDuration = 0.35;
    const barDuration = 0.5;
    const revealDuration = 0.25;
    const gap = 0.15;

    const barDelay = rowInDuration + 0.1;
    const afterBarDelay = barDelay + barDuration;

    const rowTotalMs = (afterBarDelay + revealDuration + gap) * 1000;

    useEffect(() => {
        runIdRef.current += 1;
        const runId = runIdRef.current;

        // always clear by invalidating runId; timers check it before setting state
        let timer: number | undefined;

        // Defer the initial state set to avoid synchronous setState-in-effect warnings
        timer = window.setTimeout(() => {
            if (runIdRef.current !== runId) return;

            const startCount = items.length ? 1 : 0;
            setVisibleCount(startCount);

            if (items.length <= 1) return;

            let k = startCount;
            const tick = () => {
                if (runIdRef.current !== runId) return;

                k += 1;
                if (k <= items.length) {
                    setVisibleCount(k);
                    timer = window.setTimeout(tick, rowTotalMs);
                }
            };

            timer = window.setTimeout(tick, rowTotalMs);
        }, 0);

        return () => {
            runIdRef.current += 1; // invalidate any pending timers
            if (timer) window.clearTimeout(timer);
        };
    }, [items.length, rowTotalMs]); // reset when dataset size/timing changes

    // Take the last N items (least..), but keep their ORIGINAL order
    // so each new (more popular) item appears ABOVE the previous ones.
    const visibleItems = useMemo(() => {
        if (!items.length || visibleCount <= 0) return [];
        return items.slice(Math.max(0, items.length - visibleCount));
    }, [items, visibleCount]);

    const isAllVisible = visibleCount >= items.length;

    return (
        <div className="w-full max-w-3xl space-y-6">
            <AnimatePresence initial={false}>
                {visibleItems.map((t: any, idx: any) => {
                    const isTopMostPopular = isAllVisible && idx === 0;

                    return (
                        <motion.div
                            key={t.type}
                            layout
                            initial={{ opacity: 0, y: -18 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: isTopMostPopular ? [1, 1.03, 1] : 1
                            }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                                opacity: { duration: rowInDuration },
                                y: { duration: rowInDuration },
                                ...(isTopMostPopular
                                    ? {
                                        scale: {
                                            delay: afterBarDelay + revealDuration + 0.1,
                                            duration: 0.4,
                                            ease: "easeOut"
                                        }
                                    }
                                    : {})
                            }}
                            className="relative"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-3xl font-bold text-slate-900">{t.type}</span>

                                <motion.div
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: afterBarDelay, duration: revealDuration }}
                                    className="text-right"
                                >
                                    <div className="text-2xl font-black text-slate-700">{t.count}</div>
                                    <div className="text-sm text-slate-500">{t.distanceKm.toFixed(1)} km</div>
                                </motion.div>
                            </div>

                            <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${t.pct * 100}%` }}
                                    transition={{ delay: barDelay, duration: barDuration, ease: "easeOut" }}
                                    className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full"
                                />
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: afterBarDelay, duration: revealDuration }}
                                className="text-right text-lg font-bold text-slate-600 mt-1"
                            >
                                {(t.pct * 100).toFixed(0)}%
                            </motion.div>
                        </motion.div>
                    );
                })}
                {/*Show a simple subtext of the other activities saying "X% additionally between X sports" it should only show when everything else is rendered*/}
                {remainingPercentage > 0 && visibleCount >= items.length && (
                    <motion.div
                        key="other"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: afterBarDelay + revealDuration, duration: 0.3 }}
                        className="text-sm text-slate-500 italic mt-2"
                    >
                        + {(remainingPercentage * 100).toFixed(0)}% additionally between {remainingTypeCount}{" "}
                        {remainingTypeCount === 1 ? "sport" : "sports"}
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
}

export default ActivityMixStack;