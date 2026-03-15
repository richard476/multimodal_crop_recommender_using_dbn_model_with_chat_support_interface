import React from 'react';
import { useStore } from './store/AgriStore';
import type { ViewState } from './store/AgriStore';
import { 
  Sun, Moon, Home, Sprout, Bug, MessageCircle, CloudSun,
  Headset, LineChart, Map, ShieldAlert, History
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { 
    isDarkTheme, toggleTheme, activeView, setActiveView,
    analysisMode, toggleAnalysisMode, isChatOpen, toggleChat 
  } = useStore();

  const navItems: { view: ViewState, icon: React.ReactNode, label: string }[] = [
    { view: 'Input', icon: <Home size={20}/>, label: 'Dashboard' },
    { view: 'Results', icon: <Sprout size={20}/>, label: 'Analysis' },
    { view: 'Chat', icon: <MessageCircle size={20}/>, label: 'Agronomist AI' },
    { view: 'LiveAssistant', icon: <Headset size={20}/>, label: 'Live Assist' },
    { view: 'Weather', icon: <CloudSun size={20}/>, label: 'Climate' },
    { view: 'Market', icon: <LineChart size={20}/>, label: 'Market Hub' },
    { view: 'GrowthSimulator', icon: <Sprout size={20}/>, label: 'Simulator' },
    { view: 'PestHeatmap', icon: <ShieldAlert size={20}/>, label: 'Heatmap' },
    { view: 'Satellite', icon: <Map size={20}/>, label: 'Satellite' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-agri-50 dark:bg-dark-bg text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Sidebar Navigation */}
      <nav className="w-64 bg-white dark:bg-dark-card border-r border-slate-200 dark:border-dark-border shadow-lg z-10 hidden md:flex flex-col">
        <div className="p-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-agri-600 dark:text-agri-400 flex items-center gap-2">
            <Sprout size={28} />
            AgriMind
          </h1>
        </div>
        
        <div className="px-4 pb-4">
            <button
                onClick={toggleAnalysisMode}
                className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-agri-100 dark:bg-agri-900/40 text-agri-800 dark:text-agri-300 hover:bg-agri-200 dark:hover:bg-agri-800/60 transition-colors font-medium relative overflow-hidden"
            >
                {analysisMode === 'Crop' ? <Sprout size={18}/> : <Bug size={18}/>}
                Mode: {analysisMode === 'Crop' ? 'Crop Rec.' : 'Pest Detect'}
            </button>
        </div>

        <ul className="flex-1 px-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <li key={item.view}>
              <button
                onClick={() => setActiveView(item.view)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all 
                  ${activeView === item.view 
                    ? 'bg-agri-500 text-white shadow-md' 
                    : 'hover:bg-agri-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-agri-600 dark:hover:text-agri-400'}`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
        
        <div className="p-4 border-t border-slate-200 dark:border-dark-border space-y-3">
          <button 
             onClick={toggleTheme}
             className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
             <span className="text-sm font-medium">Theme</span>
             {isDarkTheme ? <Sun size={18} className="text-amber-400"/> : <Moon size={18} className="text-slate-600"/>}
          </button>
          <button 
             className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
             <span className="text-sm font-medium flex items-center gap-2">
                 <History size={16}/> History
             </span>
             <span className="bg-agri-100 dark:bg-agri-900 text-agri-600 dark:text-agri-400 text-xs px-2 py-1 rounded-full">
                 Local
             </span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col overflow-hidden">
        {/* Mobile Header Mockup (Would expand with hamburger in real usage) */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-dark-card shadow-sm z-10">
            <h1 className="text-xl font-bold text-agri-600 flex items-center gap-2">
                <Sprout size={24} /> AgriMind
            </h1>
            <button onClick={toggleTheme}>
                 {isDarkTheme ? <Sun size={20} className="text-amber-400"/> : <Moon size={20} className="text-slate-600"/>}
            </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 animate-fadeIn relative">
            {/* Background embellishments */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-agri-400/10 rounded-full blur-3xl -z-10 animate-pulseSlow"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl -z-10 animate-pulseSlow" style={{animationDelay: '1s'}}></div>
            
            {children}
            
            {/* Chat Toggle Floating Action Button */}
            <button 
               onClick={toggleChat}
               className="fixed bottom-6 right-6 p-4 bg-agri-600 text-white rounded-full shadow-xl hover:bg-agri-700 hover:scale-105 active:scale-95 transition-all z-50 flex items-center justify-center animate-float group"
               style={{ animationDuration: '4s' }}
            >
               <MessageCircle size={28} />
               <span className="absolute right-full mr-4 w-max px-3 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
                   Agronomist AI
               </span>
            </button>
        </div>
      </main>
      
      {/* Slide-out Chat Interface Panel */}
      <aside className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white dark:bg-dark-card shadow-[-10px_0_30px_rgba(0,0,0,0.1)] transform transition-transform duration-300 ease-in-out z-40 ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-full flex flex-col p-4 pt-8">
              <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                      <MessageCircle className="text-agri-500" /> AI Agronomist
                  </h2>
                  <button onClick={toggleChat} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                      Close
                  </button>
              </div>
              <div className="flex-1 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-dark-border p-4 flex items-center justify-center">
                  <p className="text-slate-400 text-sm">Chat Module Placeholder</p>
              </div>
          </div>
      </aside>
    </div>
  );
};
