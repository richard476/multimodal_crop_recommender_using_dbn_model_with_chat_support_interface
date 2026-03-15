import { useState, useEffect } from 'react';
import type { RecommendationResult } from '../services/geminiService';

export interface CropInput {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    ph: number;
    language?: string;
}

export interface PestInput {
    imageName?: string;
    language?: string;
}

export interface HistoryItem {
    id: string;
    timestamp: number;
    mode: 'Crop' | 'Pest';
    inputData: CropInput | PestInput;
    result: RecommendationResult;
}

export function useHistoryManager() {
    const [history, setHistory] = useState<HistoryItem[]>(() => {
        const stored = localStorage.getItem('agriHistory');
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem('agriHistory', JSON.stringify(history));
    }, [history]);

    const addHistoryItem = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
        const newItem: HistoryItem = {
            ...item,
            id: Math.random().toString(36).substring(2, 9),
            timestamp: Date.now(),
        };

        setHistory(prev => {
            const newHistory = [newItem, ...prev].slice(0, 20); // Keep last 20
            return newHistory;
        });
    };

    const clearHistory = () => {
        setHistory([]);
        localStorage.removeItem('agriHistory');
    };

    return { history, addHistoryItem, clearHistory };
}
