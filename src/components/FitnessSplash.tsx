import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Upload,
    FileSpreadsheet,
    Sparkles,
    Activity,
    TrendingUp,
    ExternalLink,
    HelpCircle,
    Shield,
    X,
    Download,
} from "lucide-react";

interface Props {
    onFileSelected: (file: File) => void;
    metricsError?: string;
}


import data from '../activities_multi_2024_2025.csv?raw';

type ModalKey = "strava" | "why" | null;

const FitnessSplash: React.FC<Props> = ({ onFileSelected, metricsError }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
    const [loadingMetrics, setLoadingMetrics] = useState(false);

    const [openModal, setOpenModal] = useState<ModalKey>(null);

    const particles = useMemo(() => [...Array(70)].map((_, i) => i), []);

    const closeModal = () => setOpenModal(null);

    // Prevent background scroll & allow ESC to close
    useEffect(() => {
        if (!openModal) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeModal();
        };

        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [openModal]);

    const internalFileSelected = (file: File | null) => {
        if (file) {
            setLoadingMetrics(true);
            setSelectedFileName(file.name);
            onFileSelected(file);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file && file.name.toLowerCase().endsWith(".csv")) {
            internalFileSelected(file);
        }
    };

    const ModalShell: React.FC<{
        open: boolean;
        onClose: () => void;
        title: string;
        icon?: React.ReactNode;
        children: React.ReactNode;
    }> = ({ open, onClose, title, icon, children }) => (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[200] flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    // Close ONLY when clicking the overlay itself (not children)
                    onClick={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    {/* Overlay visuals */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

                    {/* Panel */}
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        initial={{ opacity: 0, y: 14, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 14, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                        className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-slate-950/90 shadow-2xl backdrop-blur-xl overflow-hidden"
                        // Belt-and-braces: stop click bubbling up to overlay
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                    {icon}
                                </div>
                                <div className="text-left">
                                    <div className="text-white font-bold text-lg">{title}</div>
                                    <div className="text-white/60 text-sm">
                                        Short version first. Details are optional.
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                className="p-2 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5 text-white/70" />
                            </button>
                        </div>

                        <div className="p-5">{children}</div>

                        <div className="px-5 py-4 border-t border-white/10 flex items-center justify-end gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 rounded-xl border border-white/15 hover:bg-white/5 text-white/80 transition"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <div className="relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            {/* Ambient particles */}
            {particles.map((i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: [0, 0.16, 0],
                        scale: [0, 1, 0],
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                    }}
                    transition={{
                        duration: 4 + Math.random() * 3,
                        delay: i * 0.08,
                        repeat: Infinity,
                        repeatDelay: Math.random() * 4,
                    }}
                    className="absolute w-1 h-1 bg-teal-200/60 rounded-full"
                />
            ))}

            {/* Grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.9) 1px, transparent 0)",
                    backgroundSize: "64px 64px",
                }}
            />

            {/* Content (mobile above-the-fold biased) */}
            <div className="relative z-10 flex items-start justify-center min-h-[100svh] px-4 py-5 sm:p-6">
                <div className="max-w-2xl w-full">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, type: "spring" }}
                        className="text-center mb-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, rotate: -6, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            transition={{ delay: 0.12, type: "spring", stiffness: 140 }}
                            className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 mb-4 rounded-3xl shadow-2xl border border-white/10 bg-gradient-to-br from-teal-500/25 via-slate-800/40 to-amber-500/20"
                        >
                            <Activity className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.22 }}
                            className="text-4xl sm:text-5xl font-black text-white mb-3 tracking-tight"
                            style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.04em" }}
                        >
                            YOUR YEAR
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-sky-200 to-amber-200">
                IN MOTION
              </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.82 }}
                            transition={{ delay: 0.38 }}
                            className="text-base sm:text-xl text-white/80 max-w-xl mx-auto"
                        >
                            Upload your Strava activities export and generate a shareable story - Free.
                        </motion.p>

                        {/* Helper links (above fold) */}
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.56 }}
                            className="mt-3 flex flex-wrap items-center justify-center gap-2"
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setOpenModal("strava");
                                }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white/80 hover:text-white transition"
                            >
                                <Download className="w-4 h-4" />
                                Get your Strava download
                            </button>

                            <button
                                type="button"
                                onClick={() => setOpenModal("why")}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white/80 hover:text-white transition"
                            >
                                <HelpCircle className="w-4 h-4" />
                                Why have you made this?
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Upload Zone */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.62, type: "spring" }}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`relative border-2 rounded-3xl p-4 sm:p-6 transition-all duration-300 ${
                            isDragging
                                ? "border-teal-300/70 bg-teal-500/10 scale-[1.01]"
                                : "border-white/15 bg-white/5"
                        } backdrop-blur-xl`}
                    >
                        <input
                            id="file"
                            type="file"
                            accept=".csv"
                            onChange={(e) =>
                                internalFileSelected(e.target.files ? e.target.files[0] : null)
                            }
                            className="hidden"
                        />

                        <label htmlFor="file" className="cursor-pointer block">
                            <div className="flex flex-col items-center">
                                <motion.div
                                    animate={{ y: [0, -7, 0] }}
                                    transition={{ duration: 2.2, repeat: Infinity }}
                                    className="mb-4"
                                >
                                    {loadingMetrics ? (
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Sparkles className="w-16 h-16 sm:w-20 sm:h-20 text-teal-200/90" />
                                        </motion.div>
                                    ) : (
                                        <Upload className="w-14 h-14 sm:w-16 sm:h-16 text-teal-200/90" />
                                    )}
                                </motion.div>

                                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                                    {loadingMetrics ? "Processing…" : "Drop your Strava CSV here"}
                                </h3>

                                <p className="text-white/65 mb-4 text-center max-w-md text-sm">
                                    Nothing is uploaded. Your file is processed locally in your browser.
                                </p>

                                {!loadingMetrics && (
                                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 w-full justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="px-6 py-3 rounded-full font-bold text-white text-base sm:text-lg shadow-2xl border border-white/10 bg-gradient-to-r from-teal-500/70 via-sky-500/50 to-amber-500/50 hover:shadow-teal-500/20 transition-shadow text-center"
                                        >
                                            Choose CSV
                                        </motion.div>

                                        {/*<button*/}
                                        {/*    type="button"*/}
                                        {/*    onClick={() => {*/}
                                        {/*        setOpenModal("strava");*/}
                                        {/*    }}*/}
                                        {/*    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white/80 hover:text-white transition w-full sm:w-auto"*/}
                                        {/*>*/}
                                        {/*    How to export*/}
                                        {/*    <ChevronRight className="w-4 h-4" />*/}
                                        {/*</button>*/}
                                    </div>
                                )}
                            </div>
                        </label>

                        {selectedFileName && !loadingMetrics && (
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 flex items-center justify-center gap-3 bg-emerald-500/10 border border-emerald-400/30 rounded-2xl p-4"
                            >
                                <FileSpreadsheet className="w-5 h-5 text-emerald-300" />
                                <span className="text-white font-medium">{selectedFileName}</span>
                                <TrendingUp className="w-5 h-5 text-emerald-300" />
                            </motion.div>
                        )}

                        {loadingMetrics && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 2 }}
                                        className="h-full bg-gradient-to-r from-teal-500 via-sky-400 to-amber-300"
                                    />
                                </div>
                                <p className="text-center text-white/70 mt-3">Analyzing your activities…</p>
                            </motion.div>
                        )}

                        {metricsError && (
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 bg-rose-500/10 border border-rose-400/30 rounded-2xl p-4 text-rose-200 text-center"
                            >
                                {metricsError}
                            </motion.div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.82 }}
                        className="mt-4 text-center text-white/55 text-xs sm:text-sm space-y-2"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5">
                            <Shield className="w-4 h-4 text-white/70" />
                            <span>No download, or just want to take a test drive?</span>
                        </div>
                        {/*Style the button like a button*/}
                        <button
                            className="mt-2 px-4 py-2 rounded-full font-bold text-white text-sm sm:text-base shadow-2xl border border-white/10 bg-gradient-to-r bg-sky-900 hover:shadow-teal-500/20 transition-shadow"
                            onClick={() => onFileSelected(new File([data], 'activities.csv', { type: 'text/csv' }))}>Load Example Data</button>


                        {/* Built-by (above fold) */}
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.48 }}
                            className="mt-3 flex justify-center"
                        >
                            <a
                                href="https://www.linkedin.com/in/jamesamcclelland/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white/70 hover:text-white transition"
                            >
                                <span className="text-xs font-medium">Built by</span>
                                <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-amber-200">
                  James
                </span>
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </motion.div>
                </motion.div>
                </div>
            </div>

            {/* Modals */}
            <ModalShell
                open={openModal === "strava"}
                onClose={closeModal}
                title="Get your Strava activities download"
                icon={<Download className="w-5 h-5 text-white/80" />}
            >
                <div className="space-y-4 text-white/80">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="font-semibold text-white mb-1">TL;DR</div>
                        <ol className="list-decimal pl-5 space-y-1 text-sm">
                            <li>
                                In Strava: go to <span className="text-white/90">Settings</span> →{" "}
                                <span className="text-white/90">My Account</span>.
                            </li>
                            <li>
                                Choose{" "}
                                <span className="text-white/90">Download or Delete Your Account</span>{" "}
                                (wording may vary).
                            </li>
                            <li>
                                Request your archive and wait paitently for Strava to email you a download link.
                            </li>
                            <li>
                                Download the ZIP file from the email, extract it, and find the file named{" "}
                                <span className="text-white/90 font-bold">activities.csv</span>.
                            </li>
                            <li>Upload the CSV file here to generate your story!</li>
                        </ol>
                        <div className="mt-3 text-xs text-white/60">
                            Strava’s menu labels change occasionally this is the general route.
                        </div>
                    </div>
                </div>
            </ModalShell>

            <ModalShell
                open={openModal === "why"}
                onClose={closeModal}
                title="Why I made this"
                icon={<HelpCircle className="w-5 h-5 text-white/80" />}
            >
                <div className="space-y-4 text-white/80 text-sm leading-relaxed">
                    <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                        Like a lot of Strava users, I was disappointed when the yearly summary moved behind a subscription.
                        I enjoy building small web tools, so I put together a simple alternative that anyone can use for free.
                        It’s intentionally lightweight built in a few hours, runs entirely in your browser, and your data never leaves your device.
                    </p>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="font-semibold text-white mb-2">I don't keep, nor do I want your data</div>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>No server-side processing.</li>
                            <li>No uploads.</li>
                            <li>Your file is read and transformed on-device (client-side) only.</li>
                            <li>File downloads are managed purely on the client</li>
                            <li>Source code is here <a target='_blank' className={'text-teal-300 underline'} href="https://github.com/JamesMcClelland/year-in-motion">https://github.com/JamesMcClelland/year-in-motion</a> </li>
                        </ul>
                    </div>
                </div>
            </ModalShell>
        </div>
    );
};

export default FitnessSplash;
