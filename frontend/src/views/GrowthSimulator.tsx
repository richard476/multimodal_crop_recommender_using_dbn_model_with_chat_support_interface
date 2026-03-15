import { useState } from 'react';
import { Sprout, Sun, Droplets, Clock } from 'lucide-react';

export const GrowthSimulator = () => {
    const [day, setDay] = useState(15);
    const maxDays = 120; // Wheat lifecycle approx

    // Calculate stage based on day
    let stage = 'Vegetative';
    let imageSrc = 'https://images.unsplash.com/photo-1592982537447-6f2c6e0a3023?q=80&w=400&auto=format&fit=crop';
    
    if (day < 20) {
        stage = 'Seedling';
        imageSrc = 'https://images.unsplash.com/photo-1416879598555-4facf18c5e9f?q=80&w=400&auto=format&fit=crop';
    } else if (day >= 20 && day < 60) {
        stage = 'Tillering & Jointing';
        imageSrc = 'https://images.unsplash.com/photo-1592982537447-6f2c6e0a3023?q=80&w=400&auto=format&fit=crop';
    } else if (day >= 60 && day < 90) {
        stage = 'Booting & Heading';
        imageSrc = 'https://images.unsplash.com/photo-1574347781075-801b633ecfe3?q=80&w=400&auto=format&fit=crop';
    } else {
        stage = 'Flowering & Ripening';
        imageSrc = 'https://images.unsplash.com/photo-1509439626245-c41935817cba?q=80&w=400&auto=format&fit=crop';
    }

    return (
        <div className="max-w-4xl mx-auto pb-12 animate-fadeIn">
            <h2 className="text-3xl font-bold dark:text-white mb-2 flex items-center gap-3">
                 <Sprout className="text-agri-500" size={32} /> 
                 Crop Growth Simulator
            </h2>
            <p className="text-slate-500 mb-8">AI-predicted growth stages for Wheat based on current environmental data.</p>

            <div className="glass bg-white dark:bg-dark-card rounded-2xl border border-slate-200 dark:border-dark-border p-6 md:p-10 shadow-xl">
                 <div className="flex flex-col md:flex-row gap-8 items-center">
                     
                     <div className="w-full md:w-1/2">
                         <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 h-64 bg-slate-100 dark:bg-slate-800">
                             <img src={imageSrc} alt={stage} className="w-full h-full object-cover transition-all duration-1000 ease-in-out" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                                 <div className="text-white font-bold text-2xl drop-shadow-md">{stage}</div>
                                 <div className="text-white/80 font-medium text-sm drop-shadow-md">Day {day} of {maxDays}</div>
                             </div>
                         </div>
                     </div>

                     <div className="w-full md:w-1/2 space-y-8">
                         <div>
                             <div className="flex justify-between items-end mb-2">
                                 <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                     <Clock size={18} className="text-blue-500"/>
                                     Timeline Slider
                                 </label>
                                 <span className="text-sm font-bold text-agri-600 dark:text-agri-400">Day {day}</span>
                             </div>
                             <input 
                                 type="range" 
                                 min="1" 
                                 max={maxDays} 
                                 value={day} 
                                 onChange={(e) => setDay(parseInt(e.target.value))}
                                 className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-agri-600"
                             />
                         </div>

                         <div className="grid grid-cols-2 gap-4">
                             <div className="bg-amber-50 dark:bg-amber-900/10 p-4 rounded-xl border border-amber-100 dark:border-amber-900/30">
                                 <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500 mb-1">
                                     <Sun size={18} /> <span className="text-xs font-bold uppercase tracking-wider">Required Light</span>
                                 </div>
                                 <div className="font-semibold text-slate-800 dark:text-slate-200">12-14 Hours</div>
                             </div>
                             <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
                                 <div className="flex items-center gap-2 text-blue-600 dark:text-blue-500 mb-1">
                                     <Droplets size={18} /> <span className="text-xs font-bold uppercase tracking-wider">Water Need</span>
                                 </div>
                                 <div className="font-semibold text-slate-800 dark:text-slate-200">
                                      {day < 20 ? 'Low' : day < 90 ? 'High' : 'Low'}
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
            </div>
        </div>
    );
};
