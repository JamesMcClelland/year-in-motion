import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import React from "react";

interface StatCardProps {
    icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { strokeWidth?: number }>;
    label: string;
    value: React.ReactNode;
    accent?: string;
    item?: Variants;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, label, value, accent = "", item }) => (
    <motion.div
        variants={item}
        className="relative overflow-hidden bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 backdrop-blur-sm rounded-2xl p-4 border border-zinc-800/50"
        whileHover={{
            scale: 1.02,
            borderColor: 'rgba(212, 175, 55, 0.3)',
            transition: { duration: 0.3 }
        }}
    >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">
            <Icon className={`w-8 h-8 mb-3 ${accent}`} strokeWidth={1.5} />
            <div className="text-zinc-400 text-sm font-light tracking-wide mb-1 uppercase">{label}</div>
            <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        </div>
    </motion.div>
);

export default StatCard;