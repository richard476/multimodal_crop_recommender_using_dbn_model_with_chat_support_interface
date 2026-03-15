import { Satellite, Navigation, Layers, CheckCircle2 } from 'lucide-react';

export const SatelliteView = () => {
    return (
        <div className="max-w-6xl mx-auto h-[80vh] flex flex-col md:flex-row gap-6 animate-fadeIn">
            {/* Sidebar Controls */}
            <div className="w-full md:w-80 glass rounded-2xl p-6 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-xl flex flex-col">
                <h2 className="text-2xl font-bold dark:text-white mb-2 flex items-center gap-2">
                    <Satellite className="text-agri-500" /> Multispectral
                </h2>
                <p className="text-sm text-slate-500 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                    High-resolution NDVI and moisture index mapping from daily orbital passes.
                </p>

                <div className="space-y-4 flex-1">
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-agri-400 dark:hover:border-agri-600 transition-colors group">
                        <div className="flex justify-between items-center mb-1">
                            <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <Layers size={16} className="text-agri-500" /> NDVI Index
                            </h4>
                            <CheckCircle2 size={18} className="text-agri-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Normalized Difference Vegetation Index for crop health.</p>
                    </div>

                    <div className="bg-white dark:bg-dark-card p-4 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
                        <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-1">
                            <Layers size={16} className="text-blue-500" /> Soil Moisture
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Radiometric soil water content analysis.</p>
                    </div>
                </div>

                <button className="flex items-center justify-center gap-2 w-full py-3 bg-agri-600 hover:bg-agri-700 text-white font-bold rounded-xl transition-colors mt-auto">
                    <Navigation size={18} /> Locate My Farm
                </button>
            </div>

            {/* Main Satellite Feed */}
            <div className="flex-1 glass rounded-2xl border border-slate-200 dark:border-dark-border overflow-hidden relative shadow-lg group">
                <img 
                    src="https://images.unsplash.com/photo-1596489392339-ff728fce8cbd?q=80&w=1200&auto=format&fit=crop" 
                    alt="Satellite imagery of fields" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* NDVI Overlay Simulation */}
                <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 via-yellow-500/10 to-red-500/20 mix-blend-color"></div>

                {/* Dashboard Overlay UI */}
                <div className="absolute top-6 left-6 flex gap-3">
                    <div className="bg-black/50 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-mono border border-white/10 shadow-lg">
                        LAT: 40.7128° N
                    </div>
                    <div className="bg-black/50 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-mono border border-white/10 shadow-lg">
                        LNG: 74.0060° W
                    </div>
                </div>

                {/* Legend */}
                <div className="absolute bottom-6 right-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl">
                    <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">NDVI Health</h5>
                    <div className="w-48 h-3 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-500 mb-2"></div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                        <span>Low (Stress)</span>
                        <span>High (Robust)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
