import { useEffect, useState, useRef } from 'react';
import { useStore } from '../store/AgriStore';
import type { RecommendationResult } from '../services/geminiService';
import type { CropInput, PestInput } from '../hooks/useHistoryManager';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Download, Share2, Sprout, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const ResultsView = () => {
    const { analysisMode, setActiveView } = useStore();
    const [result, setResult] = useState<RecommendationResult | null>(null);
    const [inputData, setInputData] = useState<CropInput | PestInput | null>(null);
    const reportRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stored = sessionStorage.getItem('currentResult');
        if (stored) {
            setResult(JSON.parse(stored));
        }

        // Ideally fetch the inputData from global state or history
        const historyStr = localStorage.getItem('agriHistory');
        if (historyStr) {
            const history = JSON.parse(historyStr);
            if(history.length > 0) {
                 setInputData(history[0].inputData);
            }
        }
    }, []);

    if (!result) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center animate-fadeIn">
                 <ShieldCheck size={48} className="text-slate-300 mb-4" />
                 <h2 className="text-2xl font-bold dark:text-white">No Analysis Data</h2>
                 <p className="text-slate-500 mt-2 mb-6">Run an analysis from the dashboard first.</p>
                 <button onClick={() => setActiveView('Input')} className="bg-agri-600 text-white px-6 py-2 rounded-lg font-medium">Head to Dashboard</button>
            </div>
        );
    }

    const soilChartData = (analysisMode === 'Crop' && inputData) ? [
        { subject: "Nitrogen (N)", A: (inputData as CropInput).nitrogen, fullMark: 150 },
        { subject: "Phosphorus (P)", A: (inputData as CropInput).phosphorus, fullMark: 150 },
        { subject: "Potassium (K)", A: (inputData as CropInput).potassium, fullMark: 150 },
        { subject: "pH (x10)", A: (inputData as CropInput).ph * 10, fullMark: 140 }, // Scale up for visual parity
    ] : [];

    const handleExportPDF = async () => {
        if (!reportRef.current) return;
        
        try {
            // Temporarily remove dark mode class to ensure light PDF
            const htmlElement = document.documentElement;
            const wasDark = htmlElement.classList.contains('dark');
            if (wasDark) {
                htmlElement.classList.remove('dark');
            }
            
            const canvas = await html2canvas(reportRef.current, { 
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff'
            });
            
            // Restore dark mode if it was enabled
            if (wasDark) {
                htmlElement.classList.add('dark');
            }
            
            const imgData = canvas.toDataURL('image/png');
            
            const pdf = new jsPDF({
               orientation: 'portrait',
               unit: 'mm',
               format: 'a4'
            });
            
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`AgriMind_Report_${new Date().getTime()}.pdf`);
        } catch (error) {
            console.error("PDF Export failed:", error);
            alert("Failed to export PDF.");
        }
    };

    const handleShare = () => {
        // Encode state into base64 for deep linking
        const payload = JSON.stringify({ result, inputData, mode: analysisMode });
        const base64Str = btoa(unescape(encodeURIComponent(payload)));
        
        const newUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}?share=${base64Str}`;
        navigator.clipboard.writeText(newUrl);
        alert("Shareable link copied to clipboard!");
    };

    return (
        <div className="max-w-6xl mx-auto pb-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                    <span className="inline-flex py-1 px-3 rounded-full bg-agri-100 dark:bg-agri-900/60 text-agri-700 dark:text-agri-300 text-xs font-bold mb-2 uppercase tracking-wide">
                        {analysisMode} Analysis Report
                    </span>
                    <h2 className="text-3xl font-bold dark:text-white">Diagnostic Results</h2>
                </div>
                
                <div className="flex gap-3">
                    <button 
                       onClick={handleShare}
                       className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors dark:text-white font-medium text-sm"
                    >
                        <Share2 size={16} /> Share Link
                    </button>
                    <button 
                       onClick={handleExportPDF}
                       className="flex items-center gap-2 px-4 py-2 bg-agri-600 text-white rounded-lg shadow-sm hover:bg-agri-700 transition-colors font-medium text-sm"
                    >
                        <Download size={16} /> Export PDF
                    </button>
                </div>
            </div>

            {/* Main Report Container */}
            <div ref={reportRef} className="glass rounded-2xl p-6 md:p-8 shadow-xl bg-white dark:bg-dark-card space-y-8 animate-fadeInUp">
                
                {/* Header Widget */}
                <div className="flex flex-col md:flex-row gap-6 items-center">
                   <div className="flex-1 text-center md:text-left">
                       <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Primary Recommendation</h3>
                       <div className="text-4xl sm:text-5xl font-extrabold text-agri-600 dark:text-agri-400 bg-clip-text text-transparent bg-gradient-to-r from-agri-600 to-emerald-400">
                           {result.primaryRecommendation}
                       </div>
                   </div>
                   
                   <div className="w-32 h-32 relative shrink-0">
                       {/* Circular Progress (Mock Confidence) */}
                       <svg className="w-full h-full transform -rotate-90">
                           <circle cx="64" cy="64" r="56" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="12" fill="none" />
                           <circle 
                               cx="64" cy="64" r="56" 
                               className="stroke-agri-500" 
                               strokeWidth="12" 
                               fill="none" 
                               strokeDasharray="351.858" 
                               strokeDashoffset={351.858 - (351.858 * result.confidence)} 
                               strokeLinecap="round" 
                           />
                       </svg>
                       <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold dark:text-white">{(result.confidence * 100).toFixed(0)}%</span>
                            <span className="text-xs text-slate-500">Confidence</span>
                       </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Summary & Plan */}
                    <div className="space-y-6">
                        <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-xl border border-slate-100 dark:border-dark-border">
                             <h4 className="font-bold flex items-center gap-2 mb-3 text-slate-800 dark:text-slate-200">
                                 <Activity size={18} className="text-blue-500"/>
                                 Analysis Summary
                             </h4>
                             <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                                 {result.analysisSummary}
                             </p>
                        </div>

                        <div>
                             <h4 className="font-bold flex items-center gap-2 mb-4 text-slate-800 dark:text-slate-200">
                                 <Sprout size={18} className="text-agri-500"/>
                                 Action Plan
                             </h4>
                             <ul className="space-y-3">
                                 {result.actionPlan.map((action, i) => (
                                     <li key={i} className="flex items-start gap-3">
                                         <span className="flex items-center justify-center w-6 h-6 rounded-full bg-agri-100 dark:bg-agri-900/50 text-agri-600 dark:text-agri-400 text-xs font-bold shrink-0">
                                             {i+1}
                                         </span>
                                         <span className="text-sm text-slate-600 dark:text-slate-400">{action}</span>
                                     </li>
                                 ))}
                             </ul>
                        </div>
                    </div>

                    {/* Visuals & Charts */}
                    <div className="space-y-6">
                        {result.generatedVisuals && result.generatedVisuals.length > 0 && (
                            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-dark-border shadow-md">
                                 <img src={result.generatedVisuals[0]} className="w-full h-48 object-cover" alt="AI Generated Reference" />
                                 <div className="bg-slate-800 p-2 text-center text-xs text-slate-300 font-medium">
                                      {analysisMode === 'Crop' ? 'Ideal Crop Visualization (Veo 3)' : 'Detected Pathogen Reference'}
                                 </div>
                            </div>
                        )}

                        {analysisMode === 'Crop' && soilChartData.length > 0 && (
                            <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-dark-border h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={soilChartData}>
                                        <PolarGrid stroke="#cbd5e1" />
                                        <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 10}} />
                                        <Radar name="Soil Profile" dataKey="A" stroke="#16a34a" fill="#4ade80" fillOpacity={0.5} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                        
                        <div className="bg-red-50 dark:bg-red-900/10 p-5 rounded-xl border border-red-100 dark:border-red-900/20">
                             <h4 className="font-bold flex items-center gap-2 mb-3 text-red-800 dark:text-red-400">
                                 <AlertTriangle size={18} className="text-red-500"/>
                                 Risk Factors
                             </h4>
                             <ul className="space-y-2">
                                 {result.riskFactors.map((risk, i) => (
                                     <li key={i} className="flex items-start gap-2 text-sm text-red-700 dark:text-red-400/80">
                                         <span className="mt-1">•</span>
                                         <span>{risk}</span>
                                     </li>
                                 ))}
                             </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
