// Ported and typed versions of the CSV parsing and metrics logic from example.html

export type Activity = {
    id: string | null;
    name: string | null;
    type: string;
    gear: string | null;
    date: Date;
    dateKey: string;
    monthKey: string;
    distanceM: number;
    movingS: number | null;
    elapsedS: number | null;
    elevationGainM: number;
    avgHr?: number | null;
    maxHr?: number | null;
    calories?: number | null;
    commute: boolean;
};

export type SummarisedActivity = {
    id: string | null;
    name: string | null;
    type: string;
    date: string;
    distanceKm: number;
    movingTimeHMS: string | null;
    elevationGainM: number;
    gear: string | null;
    commute: boolean;
    pace?: string | null;
};

export type MonthlyEntry = {
    month: string;
    activities: number;
    distanceKm: number;
    movingTimeSec: number;
};

export type PersonalBests = {
    fastestAvgPaceOver1k: { activity: SummarisedActivity; pace: string | null } | null;
    fastestAvgPaceOver5k: { activity: SummarisedActivity; pace: string | null } | null;
    longestSingleActivity: SummarisedActivity | null;
    biggestElevationDay: SummarisedActivity | null;
};

export type Metrics = {
    scope: { requestedYear: number | null; yearUsed: number | 'all' | string; activitiesConsidered: number };
    slideMetrics: {
        totals: { activities: number; distanceKm: number; movingTimeSec: number; movingTimeHMS: string; elevationGainM: number };
        activityMix: { primaryType: string | null; byType: { type: string; count: number; distanceKm: number; pct: number }[] };
        consistency: { activeDays: number; activeWeeks: number; avgActivitiesPerActiveWeek: number; longestStreakDays: number };
        timePatterns: { mostCommonDayOfWeek: string | null; mostCommonHour: number | null; mostCommonHourLabel: string | null; weekendVsWeekday: { weekend: number; weekday: number; weekendPct: number } };
        monthlyProgression: { monthly: MonthlyEntry[]; bestMonthByDistance: MonthlyEntry | null };
        personalBests: PersonalBests;
        gear: { mostUsedGearByDistance: { gear: string; distanceKm: number } | null; gearBreakdown: { gear: string; distanceKm: number; activities: number }[] };
        effortAndIntensity: { avgSessionDurationSec: number | null; avgSessionDurationHMS: string | null; medianSessionDurationSec: number | null; medianSessionDurationHMS: string | null; durationSplitCounts: { short: number; medium: number; long: number }; durationSplitPct: { shortPct: number; mediumPct: number; longPct: number } };
        highlights: { longestActivity: SummarisedActivity | null; biggestElevationActivity: SummarisedActivity | null; fastestPaceActivity: (SummarisedActivity & { pace?: string | null }) | null };
        summary: {
            year: number;
            totalDistanceKm: number;
            totalMovingTimeHMS: string;
            totalActivities: number;
            identityLabel: string;
            activeDays: number;
            longestActivity: string;
            longestActivityText: string;
            bestMonth: string;
        }
    };
    // Optional previous year metrics for comparison
    previousYearMetrics?: Metrics | null;
};

// Utilities
export function parseCSV(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let cur = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        const next = text[i + 1];

        if (inQuotes) {
            if (c === '"' && next === '"') {
                cur += '"';
                i++;
            } else if (c === '"') {
                inQuotes = false;
            } else {
                cur += c;
            }
        } else {
            if (c === '"') {
                inQuotes = true;
            } else if (c === ',') {
                row.push(cur);
                cur = "";
            } else if (c === '\n') {
                row.push(cur);
                rows.push(row);
                row = [];
                cur = "";
            } else if (c === '\r') {
                // ignore
            } else {
                cur += c;
            }
        }
    }

    // last field
    row.push(cur);
    rows.push(row);

    // Trim trailing empty final line if present
    if (rows.length && rows[rows.length - 1].length === 1 && rows[rows.length - 1][0] === "") {
        rows.pop();
    }
    return rows;
}

export function toNumber(v: unknown): number | null {
    if (v == null) return null;
    const s = String(v).trim();
    if (s === "" || s.toLowerCase() === "nan") return null;
    const n = Number(s);
    return Number.isFinite(n) ? n : null;
}

export function safeLower(s: unknown) {
    return (s ?? "").toString().trim().toLowerCase();
}

function pad2(n: number) {
    return String(n).padStart(2, "0");
}

export function formatSecondsToHMS(seconds: number) {
    const s = Math.max(0, Math.round(seconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${pad2(m)}:${pad2(r)}`;
    return `${m}:${pad2(r)}`;
}

function formatPaceSecPerKm(paceSecPerKm: number) {
    if (!Number.isFinite(paceSecPerKm) || paceSecPerKm <= 0) return null;
    const m = Math.floor(paceSecPerKm / 60);
    const s = Math.round(paceSecPerKm % 60);
    return `${m}:${pad2(s)} /km`;
}

function median(nums: number[]) {
    const a = nums.filter(n => Number.isFinite(n)).slice().sort((x, y) => x - y);
    if (!a.length) return null;
    const mid = Math.floor(a.length / 2);
    return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
}

function groupBy<T>(arr: T[], keyFn: (t: T) => string) {
    const m = new Map<string, T[]>();
    for (const item of arr) {
        const k = keyFn(item);
        if (!m.has(k)) m.set(k, []);
        m.get(k)!.push(item);
    }
    return m;
}

export function parseActivityDate(str: string | null | undefined): Date | null {
    const s = (str ?? "").toString().trim();
    if (!s) return null;

    const d = new Date(s);
    if (!Number.isNaN(d.getTime())) return d;

    const fallback = s.replace(/,\s(\d{1,2}:\d{2}:\d{2}\s[AP]M)$/i, " $1");
    const d2 = new Date(fallback);
    if (!Number.isNaN(d2.getTime())) return d2;

    return null;
}

export function dateKeyLocal(d: Date) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function monthKey(d: Date) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
}

export function isWeekend(d: Date) {
    const day = d.getDay();
    return day === 0 || day === 6;
}

function mostCommon(mapLike: Map<string | number, number>) {
    let bestK: string | number | null = null;
    let bestV = -Infinity;
    for (const [k, v] of mapLike.entries()) {
        if (v > bestV) {
            bestV = v;
            bestK = k;
        }
    }
    return bestK == null ? null : { key: String(bestK), value: bestV };
}

export function rowsToObjects(rows: string[][]): Record<string, string>[] {
    if (!rows.length) return [];
    const headers = rows[0].map(h => (h ?? "").toString().trim());
    const objs: Record<string, string>[] = [];

    for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        const o: Record<string, string> = {};
        for (let c = 0; c < headers.length; c++) {
            o[headers[c]] = r[c] ?? "";
        }
        objs.push(o);
    }
    return objs;
}

export function normaliseActivities(raw: Record<string, string>[]): Activity[] {
    const activities: Activity[] = [];

    for (const r of raw) {
        const d = parseActivityDate(r["Activity Date"]);
        if (!d) continue;

        const distanceM = toNumber(r["Distance"]) ?? 0 / 1000;

        if (distanceM != null && distanceM <= 0) continue;

        const movingS = toNumber(r["Moving Time"]) ?? toNumber(r["Elapsed Time"]) ?? toNumber(r["Elapsed Time.1"]);
        const elapsedS = toNumber(r["Elapsed Time"]) ?? toNumber(r["Elapsed Time.1"]);
        const elevGain = toNumber(r["Elevation Gain"]) ?? 0;

        const type = (r["Activity Type"] ?? "").toString().trim() || "Unknown";
        const gear = (r["Activity Gear"] ?? "").toString().trim() || null;

        if (distanceM == null && movingS == null && elapsedS == null) continue;

        activities.push({
            id: (r["Activity ID"] ?? "").toString().trim() || null,
            name: (r["Activity Name"] ?? "").toString().trim() || null,
            type,
            gear,
            date: d,
            dateKey: dateKeyLocal(d),
            monthKey: monthKey(d),
            distanceM: distanceM ?? 0,
            movingS: movingS ?? null,
            elapsedS: elapsedS ?? null,
            elevationGainM: elevGain ?? 0,
            avgHr: toNumber(r["Average Heart Rate"]),
            maxHr: toNumber(r["Max Heart Rate.1"]) ?? toNumber(r["Max Heart Rate"]),
            calories: toNumber(r["Calories"]),
            commute: safeLower(r["Commute"]) === "true"
        });
    }

    return activities;
}

export function inferLatestYear(activities: Activity[]): number {
    let y: number | null = null;
    for (const a of activities) {
        const yr = a.date.getFullYear();
        if (y == null || yr > y) y = yr;
    }
    return y ?? new Date().getFullYear();
}

function computeLongestStreak(sortedDateKeys: string[]) {
    if (!sortedDateKeys.length) return 0;

    const toEpochDay = (k: string) => {
        const [y, m, d] = k.split("-").map(Number);
        const dt = new Date(y, m - 1, d);
        return Math.floor(dt.getTime() / 86400000);
    };

    let best = 1;
    let cur = 1;

    for (let i = 1; i < sortedDateKeys.length; i++) {
        const prev = toEpochDay(sortedDateKeys[i - 1]);
        const now = toEpochDay(sortedDateKeys[i]);
        if (now === prev + 1) {
            cur++;
            if (cur > best) best = cur;
        } else {
            cur = 1;
        }
    }
    return best;
}

function weekKeyLocal(d: Date) {
    const oneJan = new Date(d.getFullYear(), 0, 1);
    const days = Math.floor((d.getTime() - oneJan.getTime()) / 86400000);
    const week = Math.floor((days + oneJan.getDay()) / 7) + 1;
    return `${d.getFullYear()}-W${pad2(week)}`;
}

function dayOfWeekName(n: number) {
    return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][n] ?? null;
}

function maxBy<T>(arr: T[], valueFn: (x: T) => number) {
    let best: T | null = null;
    let bestV = -Infinity;
    for (const x of arr) {
        const v = valueFn(x);
        if (v > bestV) {
            bestV = v;
            best = x;
        }
    }
    return best;
}

function minBy<T>(arr: T[], valueFn: (x: T) => number) {
    let best: T | null = null;
    let bestV = Infinity;
    for (const x of arr) {
        const v = valueFn(x);
        if (v < bestV) {
            bestV = v;
            best = x;
        }
    }
    return best;
}

function maxByMapValue(map: Map<string, number>) {
    let bestK: string | null = null;
    let bestV = -Infinity;
    for (const [k, v] of map.entries()) {
        if (v > bestV) {
            bestV = v;
            bestK = k;
        }
    }
    return bestK == null ? null : { key: bestK, value: bestV };
}

function computePacePBs(scoped: Activity[]) {
    //Only consider running activities for pace PBs
    const withPace = scoped
        .filter(a => a.distanceM > 0 && (a.movingS || a.elapsedS))
        .filter(a => safeLower(a.type) === "run" || safeLower(a.type) === "running")
        .map(a => {
            const t = a.movingS ?? a.elapsedS ?? 0;
            const paceSecPerKm = t / (a.distanceM / 1000);
            return { a, paceSecPerKm };
        })
        .filter(x => Number.isFinite(x.paceSecPerKm) && x.paceSecPerKm > 0);

    const best1k = minBy(withPace.filter(x => x.a.distanceM >= 1000), x => x.paceSecPerKm);
    const best5k = minBy(withPace.filter(x => x.a.distanceM >= 5000), x => x.paceSecPerKm);

    const longest = maxBy(scoped, a => a.distanceM || 0);
    const biggestElev = maxBy(scoped, a => a.elevationGainM || 0);

    return {
        fastestAvgPaceOver1k: best1k
            ? { activity: summariseActivityWithPace(best1k.a), pace: formatPaceSecPerKm(best1k.paceSecPerKm) }
            : null,
        fastestAvgPaceOver5k: best5k
            ? { activity: summariseActivityWithPace(best5k.a), pace: formatPaceSecPerKm(best5k.paceSecPerKm) }
            : null,
        longestSingleActivity: longest ? summariseActivity(longest) : null,
        biggestElevationDay: biggestElev ? summariseActivity(biggestElev) : null
    };
}

export function summariseActivity(a: Activity) {
    return {
        id: a.id,
        name: a.name,
        type: a.type,
        date: a.date.toISOString(),
        distanceKm: (a.distanceM || 0) / 1000,
        movingTimeHMS: a.movingS != null ? formatSecondsToHMS(a.movingS) : null,
        elevationGainM: a.elevationGainM ?? 0,
        gear: a.gear ?? null,
        commute: a.commute
    } as SummarisedActivity;
}

export function summariseActivityWithPace(a: Activity) {
    const t = a.movingS ?? a.elapsedS;
    const pace = (a.distanceM > 0 && t != null) ? formatPaceSecPerKm(t / (a.distanceM / 1000)) : null;
    return { ...summariseActivity(a), pace } as SummarisedActivity & { pace?: string | null };
}

// function buildNarrativeSummary(ctx: {
//     year: number | string | null;
//     totalActivities: number;
//     totalDistanceM: number;
//     totalMovingS: number;
//     activeDays: number;
//     primaryType: string | null;
//     bestMonthByDistance: MonthlyEntry | null;
//     durationSplitPct: { shortPct: number; mediumPct: number; longPct: number };
//     mostCommonDow: { key: string; value: number } | null;
//     mostCommonHour: { key: string; value: number } | null;
// }) {
//     const {
//         year,
//         totalActivities,
//         totalDistanceM,
//         totalMovingS,
//         activeDays,
//         primaryType,
//         bestMonthByDistance,
//         durationSplitPct,
//         mostCommonDow,
//         mostCommonHour
//     } = ctx;
//
//     const bestMonthTxt = bestMonthByDistance
//         ? `${bestMonthByDistance.month} (${bestMonthByDistance.distanceKm.toFixed(1)} km)`
//         : "N/A";
//
//     const commonDay = mostCommonDow ? dayOfWeekName(Number(mostCommonDow.key)) : "N/A";
//     const commonHour = mostCommonHour ? `${pad2(Number(mostCommonHour.key))}:00` : "N/A";
//
//     const style =
//         durationSplitPct.longPct > 0.45 ? "long, endurance-leaning sessions"
//             : durationSplitPct.shortPct > 0.55 ? "short, consistent sessions"
//                 : "a balanced mix of session lengths";
//
//     return `In ${year}, you logged ${totalActivities} activities across ${activeDays} active days, covering ${(totalDistanceM / 1000).toFixed(1)} km in ${formatSecondsToHMS(totalMovingS)}. Your primary activity type was ${primaryType ?? "N/A"}, with your strongest month being ${bestMonthTxt}. You most often trained on ${commonDay} around ${commonHour}, and your training skewed towards ${style}.`;
// }
//
// function buildOneLiner(ctx: { totalActivities: number; activeDays: number; durationSplitPct: { shortPct: number; mediumPct: number; longPct?: number }; bestMonthByDistance: MonthlyEntry | null }) {
//     const { totalActivities, activeDays, durationSplitPct, bestMonthByDistance } = ctx;
//
//     // Ensure longPct is present (some call sites may pass only short/medium)
//     const longPct = typeof durationSplitPct.longPct === 'number'
//         ? durationSplitPct.longPct
//         : Math.max(0, 1 - (durationSplitPct.shortPct ?? 0) - (durationSplitPct.mediumPct ?? 0));
//
//     const consistency =
//         activeDays >= 200 ? "Relentlessly consistent"
//             : activeDays >= 120 ? "Strong consistency"
//                 : activeDays >= 60 ? "Steady momentum"
//                     : "A year of selective efforts";
//
//     const style =
//         longPct > 0.45 ? "built on endurance"
//             : (durationSplitPct.shortPct ?? 0) > 0.55 ? "built on routine"
//                 : "built on balance";
//
//     const peak = bestMonthByDistance ? `peaking in ${bestMonthByDistance.month}` : "with a strong finish";
//
//     return `${consistency}: ${totalActivities} sessions, ${style}, ${peak}.`;
// }

export function computeMetrics(allActivities: Activity[], opts: { year?: number; includePrevious?: boolean } = {}): Metrics {
    const year = opts.year ?? 2025;
    // inferLatestYear(allActivities)
    const includePrevious = opts.includePrevious ?? true;
    const activities = allActivities.filter(a => a.date.getFullYear() === year);

    const scoped = activities.length ? activities : allActivities;

    // Totals
    const totalActivities = scoped.length;
    const totalDistanceM = scoped.reduce((s, a) => s + (a.distanceM || 0), 0);
    const totalMovingS = scoped.reduce((s, a) => s + (a.movingS || 0), 0);
    const totalElevGainM = scoped.reduce((s, a) => s + (a.elevationGainM || 0), 0);

    // Activity mix
    const typeCount = new Map<string, number>();
    const typeDistanceM = new Map<string, number>();
    for (const a of scoped) {
        typeCount.set(a.type, (typeCount.get(a.type) || 0) + 1);
        typeDistanceM.set(a.type, (typeDistanceM.get(a.type) || 0) + (a.distanceM || 0));
    }
    const primaryType = mostCommon(typeCount)?.key ?? null;

    // Consistency
    const activeDaysSet = new Set(scoped.map(a => a.dateKey));
    const activeDays = activeDaysSet.size;

    const dateKeysSorted = [...activeDaysSet].sort(); // YYYY-MM-DD lex sort works
    const longestStreakDays = computeLongestStreak(dateKeysSorted);

    // Avg activities per week (based on ISO-like week buckets from local time)
    const weekKeys = new Set(scoped.map(a => weekKeyLocal(a.date)));
    const activeWeeks = weekKeys.size || 1;
    const avgActivitiesPerActiveWeek = totalActivities / activeWeeks;

    // Time patterns
    const dowCount = new Map(); // 0-6
    const hourCount = new Map(); // 0-23
    let weekendCount = 0;
    let weekdayCount = 0;

    for (const a of scoped) {
        const dow = a.date.getDay();
        dowCount.set(String(dow), (dowCount.get(String(dow)) || 0) + 1);

        const hr = a.date.getHours();
        hourCount.set(String(hr), (hourCount.get(String(hr)) || 0) + 1);

        if (isWeekend(a.date)) weekendCount++;
        else weekdayCount++;
    }

    //Generate an identity label based on spread of activities, if one activity has a majority then use that e.g "Runner", otherwise use a combination of them, e.g. "Runner/Cyclist" if it's more than two types that have a significant portion then use "Multi-athlete"
    let identityLabel = 'Athlete';

    const sortedTypes = [...typeCount.entries()].sort((a, b) => b[1] - a[1]);
    if (sortedTypes.length > 0) {
        const topType = sortedTypes[0];
        if (topType[1] / totalActivities >= 0.7) {
            identityLabel = topType[0];
        } else if (sortedTypes.length === 2) {
            identityLabel = `${sortedTypes[0][0]}/${sortedTypes[1][0]}`;
        } else {
            identityLabel = "Multi-athlete";
        }
    }




    const mostCommonDow = mostCommon(dowCount);
    const mostCommonHour = mostCommon(hourCount);

    const weekendVsWeekday = {
        weekend: weekendCount,
        weekday: weekdayCount,
        weekendPct: totalActivities ? weekendCount / totalActivities : 0
    };

    // Monthly trends
    const byMonth = groupBy(scoped, a => a.monthKey);
    const months = [...byMonth.keys()].sort(); // chronological
    const monthly = months.map(mk => {
        const items = byMonth.get(mk) || [];
        const distM = items.reduce((s, a) => s + (a.distanceM || 0), 0);
        const movS = items.reduce((s, a) => s + (a.movingS || 0), 0);
        return {
            month: mk,
            activities: items.length,
            distanceKm: distM / 1000,
            movingTimeSec: movS
        } as MonthlyEntry;
    });

    const bestMonthByDistance = monthly.reduce((best: MonthlyEntry | null, cur: MonthlyEntry) => (best == null || cur.distanceKm > best.distanceKm ? cur : best), null);

    const bestMonthName = bestMonthByDistance
        ? new Date(Number(bestMonthByDistance.month.split("-")[0]), Number(bestMonthByDistance.month.split("-")[1]) - 1, 1)
            .toLocaleString("en-GB", { month: "long"})
        : "N/A";
    // PB-like stats (computed from average pace of each activity)
    const pb = computePacePBs(scoped);

    // Gear insights
    const gearDistanceM = new Map<string, number>();
    const gearCount = new Map<string, number>();
    for (const a of scoped) {
        if (!a.gear) continue;
        gearCount.set(a.gear, (gearCount.get(a.gear) || 0) + 1);
        gearDistanceM.set(a.gear, (gearDistanceM.get(a.gear) || 0) + (a.distanceM || 0));
    }
    const mostUsedGearByDistance = maxByMapValue(gearDistanceM);

    // Effort & intensity proxies
    const durations = scoped.map(a => a.movingS ?? a.elapsedS).filter(Number.isFinite) as number[];
    const avgSessionDurationS = durations.length ? durations.reduce((s, x) => s + x, 0) / durations.length : null;
    const medSessionDurationS = median(durations as number[]);

    // Simple split: short < 30m, medium 30-60m, long > 60m
    const split = { short: 0, medium: 0, long: 0 };
    for (const s of durations) {
        if (s < 30 * 60) split.short++;
        else if (s <= 60 * 60) split.medium++;
        else split.long++;
    }
    const durationSplitPct = {
        shortPct: durations.length ? split.short / durations.length : 0,
        mediumPct: durations.length ? split.medium / durations.length : 0,
        longPct: durations.length ? split.long / durations.length : 0
    };

    // Highlights
    const longestActivity = maxBy(scoped, a => a.distanceM || 0);
    const biggestElevationActivity = maxBy(scoped, a => a.elevationGainM || 0);
    const fastestPaceActivity = minBy(scoped.filter(a => a.distanceM > 0 && (a.movingS || a.elapsedS)), a => {
        const t = a.movingS ?? a.elapsedS ?? 0;
        return t / (a.distanceM / 1000); // sec per km
    });

    // Summary narrative + one-liner
    // const narrative = buildNarrativeSummary({
    //     year,
    //     totalActivities,
    //     totalDistanceM,
    //     totalMovingS,
    //     activeDays,
    //     primaryType,
    //     bestMonthByDistance,
    //     durationSplitPct,
    //     mostCommonDow,
    //     mostCommonHour
    // });
    //
    // const oneLiner = buildOneLiner({
    //     totalActivities,
    //     activeDays,
    //     durationSplitPct,
    //     bestMonthByDistance
    // });


    const result: Metrics = {
        scope: {
            requestedYear: opts.year ?? null,
            yearUsed: activities.length ? year : "all",
            activitiesConsidered: scoped.length
        },

        slideMetrics: {
            // Slide 2: Big Numbers
            totals: {
                activities: totalActivities,
                distanceKm: totalDistanceM / 1000,
                movingTimeSec: totalMovingS,
                movingTimeHMS: formatSecondsToHMS(totalMovingS),
                elevationGainM: totalElevGainM
            },

            // Slide 3: Activity Mix
            activityMix: {
                primaryType,
                byType: [...typeCount.entries()]
                    .map(([type, count]) => ({
                        type,
                        count,
                        distanceKm: (typeDistanceM.get(type) || 0) / 1000,
                        pct: totalActivities ? count / totalActivities : 0
                    }))
                    .sort((a, b) => b.count - a.count)
            },

            // Slide 4: Consistency
            consistency: {
                activeDays,
                activeWeeks,
                avgActivitiesPerActiveWeek,
                longestStreakDays
            },

            // Slide 5: Time Patterns
            timePatterns: {
                mostCommonDayOfWeek: mostCommonDow ? dayOfWeekName(Number(mostCommonDow.key)) : null,
                mostCommonHour: mostCommonHour ? Number(mostCommonHour.key) : null,
                mostCommonHourLabel: mostCommonHour ? `${pad2(Number(mostCommonHour.key))}:00` : null,
                weekendVsWeekday
            },

            // Slide 6: Monthly Progression
            monthlyProgression: {
                monthly,
                bestMonthByDistance
            },

            // Slide 7: Personal Bests (computed)
            personalBests: pb,

            // Slide 9: Gear
            gear: {
                mostUsedGearByDistance: mostUsedGearByDistance
                    ? { gear: mostUsedGearByDistance.key, distanceKm: mostUsedGearByDistance.value / 1000 }
                    : null,
                gearBreakdown: [...gearDistanceM.entries()]
                    .map(([gear, distM]) => ({
                        gear,
                        distanceKm: distM / 1000,
                        activities: gearCount.get(gear) || 0
                    }))
                    .sort((a, b) => b.distanceKm - a.distanceKm)
            },

            // Slide 10: Effort & Intensity
            effortAndIntensity: {
                avgSessionDurationSec: avgSessionDurationS,
                avgSessionDurationHMS: avgSessionDurationS != null ? formatSecondsToHMS(avgSessionDurationS) : null,
                medianSessionDurationSec: medSessionDurationS,
                medianSessionDurationHMS: medSessionDurationS != null ? formatSecondsToHMS(medSessionDurationS) : null,
                durationSplitCounts: split,
                durationSplitPct
            },

            // Slide 11: Highlights
            highlights: {
                longestActivity: longestActivity ? summariseActivity(longestActivity) : null,
                biggestElevationActivity: biggestElevationActivity ? summariseActivity(biggestElevationActivity) : null,
                fastestPaceActivity: fastestPaceActivity ? summariseActivityWithPace(fastestPaceActivity) : null
            },
            // Slide 12: Summary
            summary: {
                year: 2025,
                totalDistanceKm: totalDistanceM / 1000,
                totalActivities,
                totalMovingTimeHMS: formatSecondsToHMS(totalMovingS),
                identityLabel: identityLabel,
                activeDays: activeDays,
                longestActivity: longestActivity ? (`${Math.round(longestActivity?.distanceM / 1000)} km`) : 'N/A',
                longestActivityText: longestActivity ? longestActivity.type : '',
                bestMonth: bestMonthName,
            },
        }
    };

    // Attach previous year metrics for quick comparison if requested
    if (includePrevious) {
        try {
            // compute previous year's metrics but avoid nesting previousYearMetrics infinitely
            result.previousYearMetrics = computeMetrics(allActivities, { year: year - 1, includePrevious: false });
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (_) {
            // ignore failures computing previous year
            result.previousYearMetrics = null;
        }
    }

    return result;
}

export async function readFileAsText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(String(fr.result || ""));
        fr.onerror = () => reject(new Error('File read error'));
        fr.readAsText(file);
    });
}

export async function runOnFile(file: File, opts: { year?: number } = {}) {
    const text = await readFileAsText(file);
    const rows = parseCSV(text);
    const raw = rowsToObjects(rows);
    const activities = normaliseActivities(raw);
    const metrics = computeMetrics(activities, opts);
    return { metrics, activities };
}

export async function runOnCSVText(csvText: string, opts: { year?: number } = {}) {
    const rows = parseCSV(csvText);
    const raw = rowsToObjects(rows);
    const activities = normaliseActivities(raw);
    const metrics = computeMetrics(activities, opts);
    return { metrics, activities };
}

export function compareYearTotals(allActivities: Activity[], year: number = inferLatestYear(allActivities)) {
    const thisYearMetrics = computeMetrics(allActivities, { year });
    const lastYearMetrics = computeMetrics(allActivities, { year: year - 1 });

    const a = thisYearMetrics.slideMetrics.totals;
    const b = lastYearMetrics.slideMetrics.totals;

    const pct = (cur: number, prev: number) => (prev && prev !== 0 ? (cur - prev) / prev : null);

    return {
        year,
        comparedTo: year - 1,

        activities: {
            thisYear: a.activities,
            lastYear: b.activities,
            delta: a.activities - b.activities,
            deltaPct: pct(a.activities, b.activities)
        },

        distanceKm: {
            thisYear: a.distanceKm,
            lastYear: b.distanceKm,
            delta: a.distanceKm - b.distanceKm,
            deltaPct: pct(a.distanceKm, b.distanceKm)
        },

        movingTimeSec: {
            thisYear: a.movingTimeSec,
            lastYear: b.movingTimeSec,
            delta: a.movingTimeSec - b.movingTimeSec,
            deltaPct: pct(a.movingTimeSec, b.movingTimeSec),
            thisYearHMS: a.movingTimeHMS,
            lastYearHMS: b.movingTimeHMS
        },

        elevationGainM: {
            thisYear: a.elevationGainM,
            lastYear: b.elevationGainM,
            delta: a.elevationGainM - b.elevationGainM,
            deltaPct: pct(a.elevationGainM, b.elevationGainM)
        }
    };
}

