"use client";

import { useRace } from '@/contexts/RaceContext';
import { useTelemetry } from '@/hooks/useTelemetry';
import { Gauge, Activity, Radio, Wind } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TelemetryPanel() {
    const { selectedDriver } = useRace();
    const data = useTelemetry(selectedDriver?.id || null);

    if (!selectedDriver) {
        return (
            <div className="bg-zinc-900/50 rounded-xl border border-white/5 p-6 h-full flex flex-col items-center justify-center text-zinc-500 gap-3">
                <Activity className="w-12 h-12 opacity-20" />
                <span className="text-sm font-medium">Select a driver to view live telemetry</span>
            </div>
        );
    }

    if (!data) return (
        <div className="bg-zinc-900/50 rounded-xl border border-white/5 p-6 h-full flex items-center justify-center text-zinc-500">
            <span className="animate-pulse">Syncing Telemetry...</span>
        </div>
    );

    return (
        <div className="bg-zinc-900/50 rounded-xl border border-white/5 p-4 flex flex-col gap-4 h-full">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-red-500" />
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Live Telemetry</span>
                </div>
                <div className="text-xs font-mono text-zinc-500">LATENCY: 40ms</div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Speed & Gear */}
                <div className="col-span-2 bg-black/40 rounded-lg p-4 flex items-center justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="text-4xl font-bold text-white tabular-nums">{data.speed}</div>
                        <div className="text-xs text-zinc-500 font-medium">KM/H</div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-6xl font-black text-white/90 tabular-nums leading-none">{data.gear}</div>
                        <div className="text-xs text-red-500 font-bold">GEAR</div>
                    </div>

                    {/* Background Bar Graph for RPM */}
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-zinc-800">
                        <div
                            className={cn("h-full transition-all duration-75 ease-out", data.rpm > 11000 ? "bg-red-500" : "bg-blue-500")}
                            style={{ width: `${(data.rpm / 15000) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Inputs */}
                <div className="col-span-2 grid grid-cols-2 gap-2">
                    <div className="bg-black/40 rounded-lg p-3 flex flex-col justify-end gap-1 relative overflow-hidden">
                        <div className="absolute bottom-0 inset-x-0 bg-green-500/20" style={{ height: `${data.throttle}%` }} />
                        <div className="relative z-10 text-xl font-bold text-green-500 tabular-nums">{data.throttle}%</div>
                        <div className="relative z-10 text-[10px] text-zinc-500 font-bold">THROTTLE</div>
                    </div>
                    <div className="bg-black/40 rounded-lg p-3 flex flex-col justify-end gap-1 relative overflow-hidden">
                        <div className="absolute bottom-0 inset-x-0 bg-red-500/20" style={{ height: `${data.brake}%` }} />
                        <div className="relative z-10 text-xl font-bold text-red-500 tabular-nums">{data.brake}%</div>
                        <div className="relative z-10 text-[10px] text-zinc-500 font-bold">BRAKE</div>
                    </div>
                </div>
            </div>

            {/* Lap Times & DRS */}
            <div className="grid grid-cols-2 gap-4 mt-auto">
                <div className="bg-black/20 rounded-lg p-3">
                    <div className="text-[10px] text-zinc-500 uppercase">Last Lap</div>
                    <div className="text-lg font-mono text-zinc-200">{data.lastLapTime}</div>
                </div>
                <div className={cn("rounded-lg p-3 flex items-center justify-center gap-2 border transition-colors", data.drsEnabled ? "bg-green-500/10 border-green-500/50" : "bg-black/20 border-transparent")}>
                    <Wind className={cn("w-5 h-5", data.drsEnabled ? "text-green-500" : "text-zinc-700")} />
                    <span className={cn("text-sm font-bold", data.drsEnabled ? "text-green-500" : "text-zinc-700")}>DRS</span>
                </div>
            </div>
        </div>
    );
}
