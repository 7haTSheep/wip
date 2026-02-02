import { useState, useEffect, useRef } from 'react';
import { TelemetryData } from '@/types';

function generateMockTelemetry(driverId: string, prev: TelemetryData | null): TelemetryData {
    // Simulate physics/changes
    const speedChange = Math.random() * 10 - 4; // -4 to +6 km/h change
    let newSpeed = (prev?.speed || 100) + speedChange;
    if (newSpeed < 60) newSpeed = 65;
    if (newSpeed > 340) newSpeed = 330;

    // RPM matches speed roughly with gears
    let gear = 1;
    if (newSpeed > 280) gear = 8;
    else if (newSpeed > 240) gear = 7;
    else if (newSpeed > 200) gear = 6;
    else if (newSpeed > 160) gear = 5;
    else if (newSpeed > 130) gear = 4;
    else if (newSpeed > 100) gear = 3;
    else if (newSpeed > 60) gear = 2;

    const rpm = Math.floor((newSpeed % 40) * 300 + 4000 + Math.random() * 500);

    const throttle = speedChange > 0 ? Math.min(100, 70 + Math.random() * 30) : Math.max(0, 30 - Math.random() * 30);
    const brake = speedChange < -2 ? Math.min(100, 50 + Math.random() * 50) : 0;

    // Calculate progress based on speed
    // Let's assume a lap takes approx 80-90 seconds at avg speed
    // 0-100% progress.
    // 100% in ~900 ticks (at 100ms interval) -> 0.11% per tick approx
    // Modulate by speed: speed/300 * 0.3
    const progressIncrement = (newSpeed / 300) * 0.3;
    let newProgress = (prev?.trackProgress || 0) + progressIncrement;
    if (newProgress >= 100) newProgress = 0;

    return {
        driverId,
        speed: Math.floor(newSpeed),
        rpm,
        gear,
        throttle: Math.floor(throttle),
        brake: Math.floor(brake),
        lap: prev?.lap ? (newProgress < prev.trackProgress ? prev.lap + 1 : prev.lap) : 14,
        position: 1,
        lastLapTime: "1:24.331",
        sector1: "28.1",
        sector2: "29.4",
        sector3: "26.8",
        trackProgress: newProgress,
        drsEnabled: newSpeed > 290 && Math.random() > 0.5,
    };
}

export function useTelemetry(driverId: string | null) {
    const [data, setData] = useState<TelemetryData | null>(null);

    useEffect(() => {
        if (!driverId) {
            setData(null);
            return;
        }

        const interval = setInterval(() => {
            setData(prev => generateMockTelemetry(driverId, prev));
        }, 100); // 10Hz update

        return () => clearInterval(interval);
    }, [driverId]);

    return data;
}
