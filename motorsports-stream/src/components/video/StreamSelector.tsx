"use client";

import { useRace } from '@/contexts/RaceContext';
import { CameraAngle } from '@/types';
import { cn } from '@/lib/utils';
import { CarFront, Video, User, Crown } from 'lucide-react';

export function StreamSelector() {
    const { drivers, selectedDriver, setDriver, streamState, setCamera } = useRace();

    const cameras: { id: CameraAngle; label: string; icon: any }[] = [
        { id: 'BROADCAST', label: 'Broadcast', icon: Video },
        { id: 'ONBOARD', label: 'Onboard', icon: CarFront },
        { id: 'HELMET', label: 'Helmet Cam', icon: User },
        // { id: 'REAR', label: 'Rear Wing', icon: Video },
    ];

    return (
        <div className="flex flex-col gap-6 bg-zinc-900/50 p-4 rounded-xl border border-white/5 h-full">
            <div>
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Live Feed Selection</h3>
                <div className="space-y-2">
                    <button
                        onClick={() => setDriver(null)}
                        className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all",
                            streamState.selectedDriverId === null
                                ? "bg-red-600 text-white shadow-lg shadow-red-900/20"
                                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                        )}
                    >
                        <div className={cn("p-2 rounded-md", streamState.selectedDriverId === null ? "bg-red-500" : "bg-zinc-700")}>
                            <Video className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                            <div className="text-sm font-bold">World Feed</div>
                            <div className="text-xs opacity-70">Main Broadcast</div>
                        </div>
                        {streamState.selectedDriverId === null && <div className="h-2 w-2 rounded-full bg-white animate-pulse" />}
                    </button>
                </div>
            </div>

            <div>
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Driver Feeds</h3>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {drivers.map((driver) => (
                        <button
                            key={driver.id}
                            onClick={() => setDriver(driver.id)}
                            className={cn(
                                "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all border border-transparent",
                                selectedDriver?.id === driver.id
                                    ? "bg-zinc-800 border-zinc-600 ring-1 ring-zinc-500"
                                    : "bg-zinc-900/50 hover:bg-zinc-800 text-zinc-400"
                            )}
                        >
                            <div
                                className="flex items-center justify-center w-8 h-8 rounded text-xs font-bold shrink-0"
                                style={{ backgroundColor: driver.teamColor, color: '#fff' }}
                            >
                                {driver.carNumber}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold truncate text-zinc-200">{driver.name}</div>
                                <div className="text-xs text-zinc-500 truncate">{driver.team}</div>
                            </div>
                            {selectedDriver?.id === driver.id && <Crown className="w-4 h-4 text-yellow-500" />}
                        </button>
                    ))}
                </div>
            </div>

            {/* Camera Angles - Only show if specific driver selected or global override allowed */}
            <div className={cn("transition-opacity duration-300", selectedDriver || streamState.selectedDriverId === null ? "opacity-100" : "opacity-50 pointer-events-none")}>
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Camera Angle</h3>
                <div className="grid grid-cols-2 gap-2">
                    {cameras.map((cam) => (
                        <button
                            key={cam.id}
                            onClick={() => setCamera(cam.id)}
                            disabled={!selectedDriver && cam.id !== 'BROADCAST'}
                            className={cn(
                                "flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all",
                                streamState.selectedCamera === cam.id
                                    ? "bg-zinc-100 text-zinc-900 border-zinc-100"
                                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200",
                                (!selectedDriver && cam.id !== 'BROADCAST') && "opacity-30 cursor-not-allowed"
                            )}
                        >
                            <cam.icon className="w-5 h-5" />
                            <span className="text-xs font-medium">{cam.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
