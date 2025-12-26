import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface PercentChangeProps {
    lastYearTotal?: number | null;
    thisYearTotal: number;
    delaySeconds?: number;
}

const PercentChange: React.FC<PercentChangeProps> = ({ lastYearTotal, thisYearTotal, delaySeconds = 0.8 }) => {
    if (!lastYearTotal || lastYearTotal === 0) {
        return null;
    }

    const percentChange = ((thisYearTotal - lastYearTotal) / lastYearTotal) * 100;
    const isPositive = thisYearTotal >= lastYearTotal;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delaySeconds, type: 'spring' }}
            className={`flex items-center gap-1 text-lg font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}
        >
            {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
            {Math.abs(percentChange).toFixed(1)}%
        </motion.div>
    );
};

export default PercentChange;

