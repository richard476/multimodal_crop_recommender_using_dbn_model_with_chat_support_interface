import { Map, AlertTriangle, ShieldCheck } from 'lucide-react';

export const PestHeatmap = () => {
    return (
        <div className="max-w-6xl mx-auto pb-12 animate-fadeInUp">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold dark:text-white flex items-center gap-3">
                        <Map className="text-agri-500"/> Regional Pest Heatmap
                    </h2>
                    <p className="text-slate-500 mt-2">Live geospatial tracking of reported pest activity in your region.</p>
                </div>
                
                <div className="flex gap-2 bg-white dark:bg-dark-card p-2 rounded-lg shadow-sm border border-slate-200 dark:border-dark-border">
                    <button className="px-4 py-1.5 text-sm font-semibold bg-agri-100 dark:bg-agri-900/60 text-agri-700 dark:text-agri-400 rounded-md">Local</button>
                    <button className="px-4 py-1.5 text-sm font-semibold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors">National</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Map Box */}
                <div className="col-span-1 lg:col-span-2 glass rounded-2xl border border-slate-200 dark:border-dark-border overflow-hidden h-[500px] relative shadow-lg">
                    {/* Simulated Map Layer */}
                    <img 
                       src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" 
                       className="absolute inset-0 w-full h-full object-cover opacity-80" 
                       alt="Satellite Map Base"
                    />
                    
                    {/* Overlay Grid / Scanline effect */}
                    <div className="absolute inset-0 bg-blue-900/10 dark:bg-blue-900/30 mix-blend-overlay"></div>
                    
                    {/* Heatmap Blurs (Mocked Hotspots) */}
                    <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-red-500/40 rounded-full blur-2xl animate-pulseSlow"></div>
                    <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-amber-500/30 rounded-full blur-2xl animate-pulseSlow" style={{animationDelay: '1s'}}></div>
                    
                    {/* Risk Pins */}
                    <div className="absolute top-1/4 left-[35%] flex flex-col items-center group cursor-pointer">
                        <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-[0_0_15px_rgba(239,68,68,0.8)]"></div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-slate-800 text-xs font-bold p-2 rounded shadow-lg absolute top-6 whitespace-nowrap z-10 dark:text-white">
                            High Risk: Aphids
                        </div>
                    </div>

                    <div className="absolute bottom-1/3 right-[28%] flex flex-col items-center group cursor-pointer">
                        <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow-[0_0_15px_rgba(251,191,36,0.8)]"></div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-slate-800 text-xs font-bold p-2 rounded shadow-lg absolute top-6 whitespace-nowrap z-10 dark:text-white">
                            Moderate: Rust
                        </div>
                    </div>
                </div>

                {/* Sidebar Alert Feed */}
                <div className="col-span-1 glass rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border p-6 shadow-lg flex flex-col">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">Recent Alerts</h3>
                    
                    <div className="space-y-4 flex-1 overflow-y-auto pr-2">
                        <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-4 rounded-xl flex items-start gap-3">
                            <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={18} />
                            <div>
                                <h4 className="font-bold text-sm text-red-800 dark:text-red-400">Aphid Outbreak</h4>
                                <p className="text-xs text-red-600 dark:text-red-300 mt-1">Reported 2km North. 85% confidence match from nearby farm scans.</p>
                                <span className="text-[10px] text-red-400 dark:text-red-500/70 block mt-2 font-semibold uppercase tracking-wider">10 Mins Ago</span>
                            </div>
                        </div>

                        <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 p-4 rounded-xl flex items-start gap-3">
                            <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                            <div>
                                <h4 className="font-bold text-sm text-amber-800 dark:text-amber-400">Early Rust Signs</h4>
                                <p className="text-xs text-amber-600 dark:text-amber-300 mt-1">Humidity conducive to rust. Preventative spraying recommended.</p>
                                <span className="text-[10px] text-amber-400 dark:text-amber-500/70 block mt-2 font-semibold uppercase tracking-wider">2 Hours Ago</span>
                            </div>
                        </div>

                        <div className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 p-4 rounded-xl flex items-start gap-3">
                            <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                            <div>
                                <h4 className="font-bold text-sm text-emerald-800 dark:text-emerald-400">Clear Zone</h4>
                                <p className="text-xs text-emerald-600 dark:text-emerald-300 mt-1">Southern sectors showing zero reported anomalies.</p>
                                <span className="text-[10px] text-emerald-400 dark:text-emerald-500/70 block mt-2 font-semibold uppercase tracking-wider">1 Day Ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
