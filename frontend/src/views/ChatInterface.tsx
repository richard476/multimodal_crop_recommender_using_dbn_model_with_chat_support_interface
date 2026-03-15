import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Loader2, Sparkles } from 'lucide-react';
import { sendChatMessage } from '../services/geminiService';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    searchUsed?: boolean;
}

export const ChatInterface = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Hello! I am your AI Agronomist, powered by Gemini. Ask me about crops, pests, market prices, or let me search the web for real-time agricultural data.",
            sender: 'bot',
            searchUsed: false
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = { id: Date.now().toString(), text: input.trim(), sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await sendChatMessage(userMessage.text);
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: response.reply,
                sender: 'bot',
                searchUsed: response.search_used
            };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                text: "Sorry, I had trouble connecting to my servers. Please try again.",
                sender: 'bot'
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-[80vh] flex flex-col bg-white dark:bg-dark-card rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-dark-border animate-fadeIn">
            <div className="bg-agri-600 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full">
                        <Bot size={24} />
                    </div>
                    <div>
                         <h2 className="font-bold text-lg">Agronomist Assistant</h2>
                         <p className="text-xs text-agri-100 flex items-center gap-1">AI-Powered Grounded Responses <Sparkles size={12}/></p>
                    </div>
                </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50 dark:bg-slate-900/50">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-agri-600 text-white' : 'bg-agri-100 dark:bg-agri-900 text-agri-600 dark:text-agri-400'}`}>
                             {msg.sender === 'user' ? <span className="text-xs font-bold">You</span> : <Bot size={16} />}
                         </div>
                         <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm whitespace-pre-wrap ${msg.sender === 'user' ? 'bg-agri-600 text-white rounded-tr-sm' : 'bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-300 rounded-tl-sm'}`}>
                             {msg.text}
                             {msg.searchUsed && (
                                 <div className="mt-2 text-xs flex items-center gap-1 font-semibold text-blue-500 dark:text-blue-400 border-t border-slate-100 dark:border-slate-800 pt-2">
                                     <Sparkles size={12} /> Live Google Search Data Used
                                 </div>
                             )}
                         </div>
                    </div>
                ))}
                
                {isLoading && (
                    <div className="flex gap-4">
                         <div className="w-8 h-8 rounded-full bg-agri-100 dark:bg-agri-900 flex items-center justify-center shrink-0">
                             <Bot size={16} className="text-agri-600 dark:text-agri-400 animate-pulse" />
                         </div>
                         <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-2">
                             <Loader2 size={16} className="text-agri-500 animate-spin" />
                             <span className="text-sm text-slate-500">Searching and generating...</span>
                         </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white dark:bg-dark-card border-t border-slate-200 dark:border-dark-border">
                <div className="flex gap-2 relative rounded-full bg-slate-100 dark:bg-slate-900 p-1 border border-transparent focus-within:border-agri-400 focus-within:ring-2 focus-within:ring-agri-100 dark:focus-within:ring-agri-900/30 transition-all">
                    <input 
                       type="text" 
                       value={input}
                       onChange={(e) => setInput(e.target.value)}
                       onKeyDown={handleKeyDown}
                       placeholder="Ask about crops, pests, or agricultural best practices..." 
                       className="flex-1 bg-transparent px-4 text-sm outline-none dark:text-white"
                       disabled={isLoading}
                    />
                    <button 
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                        className="bg-agri-600 hover:bg-agri-700 disabled:opacity-50 disabled:hover:bg-agri-600 text-white p-2.5 rounded-full transition-colors shrink-0 flex items-center justify-center"
                    >
                        <Send size={18} className="translate-x-0.5" />
                    </button>
                </div>
            </div>
        </div>
    );
};
