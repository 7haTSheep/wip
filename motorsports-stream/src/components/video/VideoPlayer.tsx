"use client";

import { useState, useEffect, useRef } from 'react';
import { useRace } from '@/contexts/RaceContext';
import { Loader2, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VideoPlayer() {
    const { streamState, selectedDriver } = useRace();
    const [isLoading, setIsLoading] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Simulate stream switch delay
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, [streamState.selectedDriverId, streamState.selectedCamera]);

    // Determine video source based on selection (Mocking different feeds)
    // In a real app, this would select from a list of HLS/DASH manifest URLs
    const getVideoSource = () => {
        // Ideally we'd have different mock videos. For now, we'll use a placeholder or public domain clip.
        // Using a sample "racing" or nature clip from a public CDN for demo purposes.
        // Pexels or similar offer free stock video. Let's use a generic efficient placeholder.
        // Actually, let's use a standard test clip but "pretend" content changes by overlay text.
        return "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
    };

    return (
        <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 group">
            {/* Main Video Element */}
            <video
                ref={videoRef}
                src={getVideoSource()}
                className={cn("w-full h-full object-cover transition-opacity duration-500", isLoading ? "opacity-50" : "opacity-100")}
                autoPlay
                muted
                loop
                playsInline
            />

            {/* Overlay: Stream Info */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-lg">
                    <span className="animate-pulse flex h-2 w-2 rounded-full bg-white"></span>
                    LIVE
                </div>
                {selectedDriver && (
                    <div className="bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-md text-sm font-medium border-l-4" style={{ borderColor: selectedDriver.teamColor }}>
                        {selectedDriver.carNumber} | {selectedDriver.name}
                    </div>
                )}
                <div className="bg-black/60 backdrop-blur-md text-zinc-300 px-3 py-1 rounded-md text-xs font-mono">
                    CAM: {streamState.selectedCamera}
                </div>
            </div>

            {/* Loading Overlay */}
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
                    <div className="flex flex-col items-center gap-2">
                        <Loader2 className="w-10 h-10 text-red-500 animate-spin" />
                        <span className="text-xs font-mono text-red-400 uppercase tracking-widest">Buffering feed...</span>
                    </div>
                </div>
            )}

            {/* Future: Video Controls Overlay (Play/Pause, Quality, etc) */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-between items-end">
                    <div className="text-xs text-zinc-400 font-mono">
                        {streamState.quality} • LATENCY: 120ms
                    </div>
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-bold text-yellow-400 tracking-wider">LOW LATENCY MODE</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
