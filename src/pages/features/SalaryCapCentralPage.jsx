import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const topCapHits = [
    { name: 'Davante Adams', pos: 'WR', capHit: 25.3 },
    { name: 'Maxx Crosby', pos: 'DE', capHit: 21.5 },
    { name: 'Christian Wilkins', pos: 'DT', capHit: 20.1 },
    { name: 'Aidan O\'Connell', pos: 'QB', capHit: 18.5 },
    { name: 'Kolton Miller', pos: 'LT', capHit: 15.7 },
];

const StatCard = ({ icon: Icon, label, value, color, change }) => (
    <div className="glass-effect rounded-2xl p-6">
        <div className="flex justify-between items-center mb-2">
            <p className="text-slate-400 font-semibold">{label}</p>
            <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <p className="text-3xl font-bold text-white">{value}</p>
        {change && <p className="text-sm text-slate-500 mt-1">{change}</p>}
    </div>
);

const SalaryCapCentralPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Salary Cap Central - NFL GM Simulator</title>
                <meta name="description" content="Detailed overview of your team's current salary cap situation." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Finances Hub
                    </Button>
                    <div className="flex items-center gap-4">
                        <DollarSign className="w-10 h-10 text-green-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                            Salary Cap Central
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard icon={DollarSign} label="Total Cap Space" value="$45.2M" color="text-green-400" />
                    <StatCard icon={TrendingUp} label="Total Cap Liabilities" value="$210.8M" color="text-orange-400" />
                    <StatCard icon={TrendingDown} label="Dead Cap" value="$5.1M" color="text-red-400" />
                </div>
                
                <motion.div 
                    className="glass-effect rounded-2xl overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="p-6 text-2xl font-bold text-slate-100">Top 5 Cap Hits</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Player</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Position</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Cap Hit (2025)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topCapHits.map((player, index) => (
                                    <motion.tr
                                        key={player.name}
                                        className="border-t border-white/10 hover:bg-white/5"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + index * 0.05 }}
                                    >
                                        <td className="p-4 font-semibold">{player.name}</td>
                                        <td className="p-4 text-slate-300">{player.pos}</td>
                                        <td className="p-4 text-green-300 font-mono text-right">${player.capHit}M</td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </motion.div>
        </>
    );
};

export default SalaryCapCentralPage;