export interface Driver {
    id: string;
    name: string;
    team: string; // e.g., "Red Bull Racing"
    teamColor: string; // Hex code
    carNumber: number;
}

export interface TelemetryData {
    driverId: string;
    speed: number; // km/h
    rpm: number;
    gear: number; // 1-8
    throttle: number; // 0-100%
    brake: number; // 0-100%
    lap: number;
    position: number;
    lastLapTime: string; // "1:23.456"
    sector1: string;
    sector2: string;
    sector3: string;
    trackProgress: number; // 0-100%
    drsEnabled: boolean;
}

export type CameraAngle = 'BROADCAST' | 'ONBOARD' | 'HELMET' | 'REAR';

export interface StreamState {
    selectedDriverId: string | null; // null means 'World Feed' / non-specific
    selectedCamera: CameraAngle;
    quality: 'AUTO' | '720p' | '1080p' | '4K';
}
