"use client";

import { RaceProvider } from "@/contexts/RaceContext";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { StreamSelector } from "@/components/video/StreamSelector";
import { TelemetryPanel } from "@/components/telemetry/TelemetryPanel";
import { TrackMap } from "@/components/map/TrackMap";
import { NewsTicker } from "@/components/telemetry/NewsTicker";

export default function Home() {
  return (
    <RaceProvider>
      <div className="flex flex-col min-h-screen bg-zinc-950">
        <NewsTicker />
        <div className="p-4 lg:p-6 flex flex-col lg:flex-row gap-6 flex-1">
          {/* Main Feed Area */}
          <div className="flex-1 flex flex-col gap-4 min-h-0">
            <div className="shrink-0">
              <VideoPlayer />
            </div>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-[350px]">
                <TelemetryPanel />
              </div>
              <div className="h-[350px]">
                <TrackMap />
              </div>
            </div>
          </div>

          {/* Sidebar Controls */}
          <div className="w-full lg:w-80 shrink-0">
            <StreamSelector />
          </div>
        </div>
      </div>
    </RaceProvider>
  );
}
