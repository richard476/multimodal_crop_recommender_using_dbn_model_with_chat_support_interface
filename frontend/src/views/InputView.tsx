import React, { useState, useRef } from 'react';
import { useStore } from '../store/AgriStore';
import { analyzeFarmData } from '../services/geminiService';
import type { SoilData } from '../services/geminiService';
import { UploadCloud, FileImage, X, Loader2, Sparkles, Languages } from 'lucide-react';
import { useHistoryManager } from '../hooks/useHistoryManager';

export const InputView = () => {
    const { analysisMode, language, setLanguage, setActiveView } = useStore();
    const { addHistoryItem } = useHistoryManager();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    
    // Soil Form State
    const [soilData, setSoilData] = useState<SoilData>({
        nitrogen: 50, phosphorus: 50, potassium: 50, ph: 6.5
    });

    // Image Upload State
    const [imageBase64, setImageBase64] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const languages = ['English', 'Spanish', 'French', 'Hindi', 'Mandarin'];

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        if (analysisMode === 'Pest' && !imageBase64) {
            alert("Please upload an image for Pest Detection.");
            return;
        }

        setIsAnalyzing(true);
        try {
            const result = await analyzeFarmData(analysisMode, language, analysisMode === 'Crop' ? soilData : undefined, imageBase64 || undefined);
            
            // Save to history
            addHistoryItem({
                mode: analysisMode,
                inputData: analysisMode === 'Crop' ? soilData : { image: 'uploaded_image_stub' },
                result: result
            });

            // Normally we would store this result in the global store, then navigate:
            // For now, we stub navigation.
            window.sessionStorage.setItem('currentResult', JSON.stringify(result));
            setActiveView('Results');

        } catch (error) {
            console.error(error);
            alert("Failed to analyze data. Check console for details.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-agri-600 to-emerald-400">
                        {analysisMode === 'Crop' ? 'Soil Diagnosis' : 'Pest Detection'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        {analysisMode === 'Crop' ? 'Enter soil parameters for DBN-enhanced crop recommendations.' : 'Upload an image of your crop for DBN-assisted disease identification.'}
                    </p>
                </div>
                
                <div className="flex items-center gap-2 bg-white dark:bg-dark-card p-2 rounded-lg shadow-sm border border-slate-200 dark:border-dark-border">
                    <Languages size={18} className="text-slate-400"/>
                    <select 
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer dark:text-white"
                    >
                        {languages.map(l => <option key={l} value={l} className="dark:bg-dark-card">{l}</option>)}
                    </select>
                </div>
            </div>

            <form onSubmit={handleAnalyze} className="glass rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                
                {isAnalyzing && (
                    <div className="absolute inset-0 z-20 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm flex flex-col items-center justify-center animate-fadeIn">
                        <Loader2 size={48} className="text-agri-500 animate-spin mb-4" />
                        <p className="text-xl font-bold text-agri-700 dark:text-agri-300">Analyzing via DBN...</p>
                    </div>
                )}

                {analysisMode === 'Crop' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeInUp">
                        {Object.entries(soilData).map(([key, value]) => (
                            <div key={key} className="space-y-2">
                                <label className="block text-sm font-semibold capitalize text-slate-700 dark:text-slate-300">
                                    {key === 'ph' ? 'pH Level' : key} {key !== 'ph' && '(kg/ha)'}
                                </label>
                                <input 
                                    type="number" 
                                    step="0.1"
                                    value={value}
                                    onChange={(e) => setSoilData({...soilData, [key]: parseFloat(e.target.value)})}
                                    className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-dark-border focus:ring-2 focus:ring-agri-500 outline-none transition-all dark:text-white"
                                />
                                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                     <div 
                                        className="h-full bg-gradient-to-r from-amber-400 to-agri-500 transition-all duration-500" 
                                        style={{ width: `${Math.min(100, (value / 100) * 100)}%` }}
                                     ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="animate-fadeInUp">
                        {!imageBase64 ? (
                            <div 
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                className="border-2 border-dashed border-slate-300 dark:border-dark-border rounded-2xl p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
                            >
                                <div className="p-4 bg-agri-100 dark:bg-agri-900/30 rounded-full mb-4 group-hover:scale-110 transition-transform">
                                    <UploadCloud size={40} className="text-agri-600 dark:text-agri-400" />
                                </div>
                                <h3 className="text-lg font-semibold dark:text-white">Upload Crop Image</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Drag and drop or click to browse</p>
                                <input 
                                    ref={fileInputRef} 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    onChange={handleImageUpload}
                                />
                            </div>
                        ) : (
                            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-dark-border group">
                                <img src={imageBase64} alt="Upload preview" className="w-full h-64 object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button 
                                        type="button"
                                        onClick={() => setImageBase64(null)}
                                        className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 transition-colors"
                                    >
                                        <X size={24} />
                                    </button>
                                </div>
                                <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2">
                                     <FileImage size={14} className="text-agri-500"/> Image Ready
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-dark-border flex justify-end">
                    <button 
                        type="submit"
                        disabled={isAnalyzing}
                        className="bg-gradient-to-r from-agri-600 to-emerald-500 hover:from-agri-700 hover:to-emerald-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-agri-500/30 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                    >
                        {isAnalyzing ? 'Processing...' : 'Generate AI Insights'} 
                        <Sparkles size={18} className={isAnalyzing ? 'animate-pulse' : ''} />
                    </button>
                </div>
            </form>
            
            {/* Quick Demo Settings or hints could go here */}
            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-4 animate-fadeIn" style={{animationDelay: '0.2s'}}>
                <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-full text-blue-600 dark:text-blue-300 mt-1">
                    <Sparkles size={16} />
                </div>
                <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-200 text-sm">Powered by DBN & Gemini</h4>
                    <p className="text-xs text-blue-700 dark:text-blue-300/70 mt-1">
                        The system uses simulated Convolutional Deep Belief Networks (DBN) for feature extraction and Google Gemini 2.5 for agronomic context generation.
                    </p>
                </div>
            </div>
        </div>
    );
};
