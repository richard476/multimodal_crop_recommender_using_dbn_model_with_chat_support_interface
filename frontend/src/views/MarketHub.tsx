import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const mockData = [
  { name: 'Jan', price: 400 },
  { name: 'Feb', price: 300 },
  { name: 'Mar', price: 550 },
  { name: 'Apr', price: 480 },
  { name: 'May', price: 600 },
  { name: 'Jun', price: 650 },
];

const commodities = [
    { name: 'Wheat', price: '$6.50/bu', trend: '+1.2%', up: true },
    { name: 'Corn', price: '$4.20/bu', trend: '-0.5%', up: false },
    { name: 'Soybeans', price: '$12.30/bu', trend: '+2.4%', up: true },
    { name: 'Cotton', price: '$0.85/lb', trend: '-1.1%', up: false },
];

export const MarketHub = () => {
    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-12 animate-fadeInUp">
            <h2 className="text-3xl font-bold dark:text-white mb-2 text-slate-800">Commodity Market Hub</h2>
            <p className="text-slate-500 mb-8 max-w-2xl">Track real-time pricing trends for major agricultural commodities to optimize your selling schedule.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {commodities.map((item) => (
                    <div key={item.name} className="glass rounded-xl p-5 border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-2 bg-agri-50 dark:bg-agri-900/30 rounded-lg text-agri-600 dark:text-agri-400">
                                 <DollarSign size={20} />
                            </div>
                            <span className={`text-sm font-bold flex items-center gap-1 ${item.up ? 'text-emerald-500' : 'text-red-500'}`}>
                                {item.trend}
                                {item.up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                            </span>
                        </div>
                        <h3 className="text-slate-500 text-sm font-medium">{item.name}</h3>
                        <div className="text-2xl font-bold dark:text-white mt-1">{item.price}</div>
                    </div>
                ))}
            </div>

            <div className="glass mt-8 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg dark:text-white">Wheat 6-Month Projection</h3>
                    <select className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-lg text-sm dark:text-white outline-none">
                        <option>Wheat</option>
                        <option>Corn</option>
                        <option>Soybeans</option>
                    </select>
                </div>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RechartsLineChart data={mockData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} />
                            <XAxis dataKey="name" stroke="#64748b" />
                            <YAxis stroke="#64748b" />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                itemStyle={{ color: '#4ade80' }}
                            />
                            <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={4} dot={{ r: 6, fill: '#16a34a', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                        </RechartsLineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
