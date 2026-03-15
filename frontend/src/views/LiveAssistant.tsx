import { Headset, Play, Mic, Video } from 'lucide-react';

export const LiveAssistant = () => {
    return (
        <div className="max-w-5xl mx-auto h-[80vh] flex flex-col md:flex-row gap-6 animate-fadeIn">
             {/* Main Video View */}
             <div className="flex-1 bg-black rounded-2xl overflow-hidden relative shadow-2xl group border border-slate-800">
                 <img src="https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?q=80&w=800&auto=format&fit=crop" alt="Agronomist Video Feed" className="w-full h-full object-cover opacity-60" />
                 
                 <div className="absolute inset-0 flex items-center justify-center">
                     <button className="bg-white/20 hover:bg-white/30 backdrop-blur p-6 rounded-full text-white transition-all transform hover:scale-110">
                         <Play size={40} className="translate-x-1"/>
                     </button>
                 </div>

                 <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-xs font-bold rounded-full animate-pulse flex items-center gap-2 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-white"></span>
                      OFFLINE
                 </div>

                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 bg-black/50 backdrop-blur p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700"><Mic size={20}/></button>
                      <button className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600"><Headset size={20}/></button>
                      <button className="p-3 bg-slate-800 text-white rounded-full hover:bg-slate-700"><Video size={20}/></button>
                 </div>
             </div>

             {/* Sidebar Info */}
             <div className="w-full md:w-80 glass rounded-2xl p-6 flex flex-col bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-xl">
                  <h3 className="font-bold text-xl mb-6 dark:text-white flex items-center gap-2">
                       <Headset className="text-agri-500"/> Connect
                  </h3>
                  
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl mb-4 border border-slate-100 dark:border-slate-800">
                      <h4 className="text-sm font-bold text-slate-500 mb-1">Status</h4>
                      <p className="font-semibold text-agri-600 dark:text-agri-400">Available Mon-Fri</p>
                  </div>
                  
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl flex-1 border border-slate-100 dark:border-slate-800">
                      <h4 className="text-sm font-bold text-slate-500 mb-2">Topics Covered</h4>
                      <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                          <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-agri-500"></span> Complex Pest Diagnosis</li>
                          <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-agri-500"></span> Irrigation Scheduling</li>
                          <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-agri-500"></span> Soil Amendment Planning</li>
                      </ul>
                  </div>

                  <button className="w-full py-3 bg-agri-600 hover:bg-agri-700 text-white font-bold rounded-xl mt-4 transition-colors">
                      Schedule Session
                  </button>
             </div>
        </div>
    );
};
