/**
 * Context for managing gesture detection state across the app
 */

"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { GestureResponse } from "@/lib/api";

interface GestureContextType {
  userId: string | null;
  setUserId: (id: string | null) => void;
  detectionHistory: GestureResponse[];
  addToHistory: (gesture: GestureResponse) => void;
  clearHistory: () => void;
  lastAlert: GestureResponse | null;
  setLastAlert: (gesture: GestureResponse | null) => void;
}

const GestureContext = createContext<GestureContextType | undefined>(undefined);

export const GestureProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [userId, setUserId] = useState<string | null>(null);
  const [detectionHistory, setDetectionHistory] = useState<GestureResponse[]>(
    []
  );
  const [lastAlert, setLastAlert] = useState<GestureResponse | null>(null);

  const addToHistory = useCallback((gesture: GestureResponse) => {
    // Only add valid gestures to history
    if (!gesture || !gesture.gesture || !gesture.text) {
      return;
    }
    
    setDetectionHistory((prev) => [gesture, ...prev].slice(0, 100)); // Keep last 100

    // Track alerts separately
    if (gesture.alertTriggered) {
      setLastAlert(gesture);
    }
  }, []);

  const clearHistory = useCallback(() => {
    setDetectionHistory([]);
  }, []);

  const value: GestureContextType = {
    userId,
    setUserId,
    detectionHistory,
    addToHistory,
    clearHistory,
    lastAlert,
    setLastAlert,
  };

  return (
    <GestureContext.Provider value={value}>{children}</GestureContext.Provider>
  );
};

export const useGestureContext = () => {
  const context = useContext(GestureContext);
  if (!context) {
    throw new Error(
      "useGestureContext must be used within GestureProvider"
    );
  }
  return context;
};
