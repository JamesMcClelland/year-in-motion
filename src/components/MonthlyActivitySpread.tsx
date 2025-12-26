import { motion } from "framer-motion";

type MonthlyRow = {
    month: string; // YYYY-MM
    activities: number;
    distanceKm: number;
    movingTimeSec: number;
};

function buildYearMonths(year: number): string[] {
    return Array.from({ length: 12 }, (_, i) => {
        const m = String(i + 1).padStart(2, "0");
        return `${year}-${m}`;
    });
}

function monthLabel(yyyyMm: string) {
    const [y, m] = yyyyMm.split("-").map(Number);
    const d = new Date(y, (m ?? 1) - 1, 1);
    return d.toLocaleString("en-GB", { month: "short" }); // Jan, Feb...
}

function getYearFromData(rows: MonthlyRow[], fallbackYear = new Date().getFullYear()) {
    const first = rows?.[0]?.month;
    const y = first ? Number(first.split("-")[0]) : NaN;
    return Number.isFinite(y) ? y : fallbackYear;
}

export default function MonthlyActivitySpread({monthly}: { monthly: any }) {
        const raw: MonthlyRow[] = monthly ?? [];

        const year = getYearFromData(raw);
        const allMonths = buildYearMonths(year);

        const byMonth = new Map(raw.map(r => [r.month, r]));
        const months: MonthlyRow[] = allMonths.map(month => {
            const found = byMonth.get(month);
            return (
                found ?? {
                    month,
                    activities: 0,
                    distanceKm: 0,
                    movingTimeSec: 0
                }
            );
        });

        const maxDistance = Math.max(1, ...months.map(x => x.distanceKm));

        return (
            <div className="w-full max-w-100">
                {/* Mobile: horizontal snap scroller. Desktop: grid. */}
                <div className="w-full max-w-6xl">
                    <div className="grid grid-cols-4 gap-3 sm:gap-4">
                        {months.map((mon, i) => {
                            const heightPct = (mon.distanceKm / maxDistance) * 100; // <-- activities-based
                            const isZero = mon.distanceKm === 0;

                            return (
                                <motion.div
                                    key={mon.month}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + (i * 0.25), type: "spring", stiffness: 140, damping: 18 }}
                                    className="rounded-2xl bg-white/5 border border-white/10 p-2 sm:p-3"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="text-white/80 text-xs sm:text-sm font-bold">
                                            {monthLabel(mon.month)}
                                        </div>
                                        <div
                                            className={`text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full border ${
                                                isZero
                                                    ? "text-white/40 border-white/10 bg-white/0"
                                                    : "text-cyan-200 border-cyan-300/20 bg-cyan-500/10"
                                            }`}
                                        >
                                            {mon.activities}
                                        </div>
                                    </div>

                                    <div className="relative h-16 sm:h-20 rounded-xl bg-black/20 border border-white/5 overflow-hidden">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${Math.max(4, heightPct)}%` }}
                                            transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                                            className={`absolute bottom-0 inset-x-0 ${
                                                isZero ? "bg-white/10" : "bg-gradient-to-t from-blue-500 to-cyan-400"
                                            }`}
                                        />
                                    </div>

                                    <div className="mt-2">
                                        <div className="text-[12px] sm:text-sm text-white/60">
                                            {mon.distanceKm.toFixed(0)} km
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );

};