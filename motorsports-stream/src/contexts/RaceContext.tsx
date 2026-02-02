"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { StreamState, CameraAngle, Driver } from '@/types';

interface RaceContextType {
    streamState: StreamState;
    setDriver: (driverId: string | null) => void;
    setCamera: (camera: CameraAngle) => void;
    setQuality: (quality: StreamState['quality']) => void;
    selectedDriver: Driver | null;
    drivers: Driver[];
}

const RaceContext = createContext<RaceContextType | undefined>(undefined);

// Mock Drivers Data
const MOCK_DRIVERS: Driver[] = [
    { id: 'ver', name: 'Max Verstappen', team: 'Red Bull Racing', teamColor: '#0600EF', carNumber: 1 },
    { id: 'ham', name: 'Lewis Hamilton', team: 'Ferrari', teamColor: '#FF0000', carNumber: 44 },
    { id: 'nor', name: 'Lando Norris', team: 'McLaren', teamColor: '#FF8700', carNumber: 4 },
    { id: 'alo', name: 'Fernando Alonso', team: 'Aston Martin', teamColor: '#006F62', carNumber: 14 },
];

export function RaceProvider({ children }: { children: React.ReactNode }) {
    const [streamState, setStreamState] = useState<StreamState>({
        selectedDriverId: null, // Default to main broadcast
        selectedCamera: 'BROADCAST',
        quality: '1080p',
    });

    const setDriver = (driverId: string | null) => {
        setStreamState(prev => ({
            ...prev,
            selectedDriverId: driverId,
            // Reset to onboard if a driver is selected and we were on broadcast, else keep current
            selectedCamera: driverId ? (prev.selectedCamera === 'BROADCAST' ? 'ONBOARD' : prev.selectedCamera) : 'BROADCAST'
        }));
    };

    const setCamera = (camera: CameraAngle) => {
        setStreamState(prev => ({ ...prev, selectedCamera: camera }));
    };

    const setQuality = (quality: StreamState['quality']) => {
        setStreamState(prev => ({ ...prev, quality }));
    };

    const selectedDriver = MOCK_DRIVERS.find(d => d.id === streamState.selectedDriverId) || null;

    return (
        <RaceContext.Provider value={{
            streamState,
            setDriver,
            setCamera,
            setQuality,
            selectedDriver,
            drivers: MOCK_DRIVERS
        }}>
            {children}
        </RaceContext.Provider>
    );
}

export function useRace() {
    const context = useContext(RaceContext);
    if (context === undefined) {
        throw new Error('useRace must be used within a RaceProvider');
    }
    return context;
}
