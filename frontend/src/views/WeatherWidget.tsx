import { CloudRain, CloudSun, Droplets, Wind, ThermometerSun } from 'lucide-react';

export const WeatherWidget = () => {
    // Mock weather data for demonstration
    const currentTemp = 24;
    const humidity = 65;
    const windSpeed = 12;
    const forecast = [
        { day: 'Mon', temp: 25, icon: <CloudSun size={24} className="text-amber-500" /> },
        { day: 'Tue', temp: 22, icon: <CloudRain size={24} className="text-blue-500" /> },
        { day: 'Wed', temp: 23, icon: <CloudSun size={24} className="text-amber-500" /> }
    ];

    return (
        <div className="max-w-4xl mx-auto pb-12 animate-fadeIn">
            <h2 className="text-3xl font-bold dark:text-white mb-8">Agri-Climate Hub</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Main Temperature Card */}
                <div className="col-span-1 md:col-span-2 glass rounded-2xl p-8 relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900 border border-blue-100 dark:border-dark-border">
                    <div className="absolute top-0 right-0 p-8 opacity-10 dark:opacity-5">
                       <CloudSun size={120} />
                    </div>
                    
                    <div className="flex items-end gap-4 mb-6 relative z-10">
                        <span className="text-7xl font-light text-slate-800 dark:text-white">{currentTemp}°</span>
                        <div className="pb-2">
                             <div className="text-xl font-bold text-slate-700 dark:text-slate-300">Partly Cloudy</div>
                             <div className="text-slate-500 text-sm">Farm Location Model</div>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 relative z-10">
                        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur rounded-xl p-4 border border-white/50 dark:border-slate-700">
                             <div className="flex items-center gap-2 text-slate-500 mb-1">
                                 <Droplets size={16} className="text-blue-500"/>
                                 <span className="text-xs font-bold uppercase">Humidity</span>
                             </div>
                             <div className="text-xl font-semibold dark:text-white">{humidity}%</div>
                        </div>
                        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur rounded-xl p-4 border border-white/50 dark:border-slate-700">
                             <div className="flex items-center gap-2 text-slate-500 mb-1">
                                 <Wind size={16} className="text-teal-500"/>
                                 <span className="text-xs font-bold uppercase">Wind</span>
                             </div>
                             <div className="text-xl font-semibold dark:text-white">{windSpeed} km/h</div>
                        </div>
                        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur rounded-xl p-4 border border-white/50 dark:border-slate-700">
                             <div className="flex items-center gap-2 text-slate-500 mb-1">
                                 <ThermometerSun size={16} className="text-amber-500"/>
                                 <span className="text-xs font-bold uppercase">UV Index</span>
                             </div>
                             <div className="text-xl font-semibold dark:text-white">Moderate</div>
                        </div>
                    </div>
                </div>

                {/* Forecast Sidebar */}
                <div className="col-span-1 glass rounded-2xl p-6 bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-6">3-Day Forecast</h3>
                    <div className="space-y-4">
                        {forecast.map((fc, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <span className="font-medium text-slate-600 dark:text-slate-400 w-12">{fc.day}</span>
                                {fc.icon}
                                <span className="font-bold text-slate-800 dark:text-white">{fc.temp}°</span>
                            </div>
                        ))}
                    </div>
                    
                    <button className="w-full mt-6 py-2 px-4 rounded-lg bg-agri-50 dark:bg-agri-900/30 text-agri-600 dark:text-agri-400 text-sm font-semibold hover:bg-agri-100 dark:hover:bg-agri-900/50 transition-colors">
                        View Detailed Chart
                    </button>
                </div>
            </div>
        </div>
    );
};
