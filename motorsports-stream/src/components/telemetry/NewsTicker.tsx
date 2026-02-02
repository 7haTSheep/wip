"use client";

import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

const NEWS_ITEMS = [
    "Verstappen sets fastest lap (1:24.331)",
    "Yellow Flag in Sector 2 - Debris on track",
    "Hamilton pitting for Hard tyres",
    "Race Control: 5 second penalty for Ocon (Track Limits)",
    "Perez reports engine issue",
    "Norris overtaking Alonso for P3",
];

export function NewsTicker() {
    return (
        <div className="w-full bg-red-900/20 border-y border-red-500/20 overflow-hidden flex items-center h-10 relative">
            <div className="absolute left-0 top-0 bottom-0 z-10 bg-gradient-to-r from-zinc-950 to-transparent w-8" />
            <div className="absolute right-0 top-0 bottom-0 z-10 bg-gradient-to-l from-zinc-950 to-transparent w-8" />

            <div className="flex items-center gap-2 px-4 shrink-0 z-20 bg-zinc-950 h-full border-r border-red-500/20">
                <AlertCircle className="w-4 h-4 text-red-500 animate-pulse" />
                <span className="text-xs font-bold text-red-500 uppercase tracking-widest hidden sm:inline">Race Control</span>
            </div>

            <motion.div
                className="flex gap-12 items-center whitespace-nowrap pl-4"
                animate={{ x: ["0%", "-100%"] }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 30,
                }}
                style={{ width: "max-content" }}
            >
                {[...NEWS_ITEMS, ...NEWS_ITEMS, ...NEWS_ITEMS].map((item, i) => (
                    <span key={i} className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        {item}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
