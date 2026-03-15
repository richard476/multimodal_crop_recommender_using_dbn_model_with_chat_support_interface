import { create } from 'zustand';

export type AnalysisMode = 'Crop' | 'Pest';
export type ViewState = 'Input' | 'Results' | 'Chat' | 'Weather' | 'LiveAssistant' | 'Market' | 'PestHeatmap' | 'Satellite' | 'GrowthSimulator';

interface AppState {
    analysisMode: AnalysisMode;
    toggleAnalysisMode: () => void;
    activeView: ViewState;
    setActiveView: (view: ViewState) => void;
    language: string;
    setLanguage: (lang: string) => void;
    isChatOpen: boolean;
    toggleChat: () => void;
    isDarkTheme: boolean;
    toggleTheme: () => void;
}

export const useStore = create<AppState>((set) => ({
    analysisMode: 'Crop',
    toggleAnalysisMode: () => set((state) => ({ analysisMode: state.analysisMode === 'Crop' ? 'Pest' : 'Crop' })),
    activeView: 'Input',
    setActiveView: (view) => set({ activeView: view }),
    language: 'English',
    setLanguage: (lang) => set({ language: lang }),
    isChatOpen: false,
    toggleChat: () => set((state) => ({ isChatOpen: !state.isChatOpen })),
    isDarkTheme: window.matchMedia('(prefers-color-scheme: dark)').matches,
    toggleTheme: () => set((state) => {
        const newTheme = !state.isDarkTheme;
        if (newTheme) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('agriTheme', newTheme ? 'dark' : 'light');
        return { isDarkTheme: newTheme };
    }),
}));
