"use client";

import { useRace } from '@/contexts/RaceContext';
import { useTelemetry } from '@/hooks/useTelemetry';
import { useEffect, useRef, useState } from 'react';

export function TrackMap() {
    const { selectedDriver } = useRace();
    const data = useTelemetry(selectedDriver?.id || null);

    // Simple SVG path describing a track loop
    // A somewhat complex shape looking like a simplified Silverstone or generic circuit
    // Using viewBox="0 0 1000 600"
    const trackPathInfo = "M 300 500 L 700 500 C 800 500 850 450 850 350 L 850 250 C 850 150 750 100 650 100 L 350 100 C 250 100 150 150 150 250 L 150 350 C 150 450 200 500 300 500 Z";

    // To animate the dot along the path, we need to know the total length of the path
    // and use getPointAtLength(length * progress).
    // However, since we are in React and don't want to query DOM constantly, we can use an approximation or just CSS offset-path if supported, 
    // or better: pre-calculate points.
    // For simplicity here, we'll use a DOM ref to get point at length.

    const pathRef = useRef<SVGPathElement>(null);
    const [carPos, setCarPos] = useState({ x: 300, y: 500 });
    const [pathLength, setPathLength] = useState(0);

    useEffect(() => {
        if (pathRef.current) {
            setPathLength(pathRef.current.getTotalLength());
        }
    }, []);

    useEffect(() => {
        if (pathRef.current && data && pathLength > 0) {
            const point = pathRef.current.getPointAtLength((data.trackProgress / 100) * pathLength);
            setCarPos({ x: point.x, y: point.y });
        }
    }, [data, pathLength]);

    return (
        <div className="bg-zinc-900/50 rounded-xl border border-white/5 p-4 flex flex-col gap-4 h-full relative overflow-hidden">
            <div className="absolute top-4 left-4 z-10">
                <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Live Tracker</div>
                <div className="text-xs text-zinc-400">Circuit de Monaco (Sim)</div>
            </div>

            <div className="flex-1 flex items-center justify-center">
                <svg viewBox="0 0 1000 600" className="w-full h-full max-h-[300px] stroke-zinc-700 fill-none stroke-[10px]">
                    {/* Track Outline */}
                    <path d={trackPathInfo} className="opacity-20" />

                    {/* Active Track Path (Double layer for effect) */}
                    <path ref={pathRef} d={trackPathInfo} className="stroke-zinc-600" />

                    {/* Sectors (Visual decoration) */}
                    <circle cx="300" cy="500" r="8" className="fill-white" />
                    <circle cx="650" cy="100" r="8" className="fill-white" />
                    <circle cx="850" cy="350" r="8" className="fill-white" />

                    {/* Car Marker */}
                    {selectedDriver && (
                        <g transform={`translate(${carPos.x}, ${carPos.y})`}>
                            <circle r="12" fill={selectedDriver.teamColor} className="animate-pulse shadow-lg drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]" />
                            <circle r="16" className="stroke-white stroke-[2px] fill-none opacity-50" />
                        </g>
                    )}
                </svg>
            </div>
        </div>
    );
}
