import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const projections = [
    { year: 2026, leagueCap: '$280M', teamCap: '$275M', capSpace: '$60M' },
    { year: 2027, leagueCap: '$305M', teamCap: '$298M', capSpace: '$85M' },
    { year: 2028, leagueCap: '$330M', teamCap: '$320M', capSpace: '$110M' },
];

const expiringContracts = [
    { name: 'Robert Spillane', pos: 'LB', age: 30, demand: 'High' },
    { name: 'Andre James', pos: 'C', age: 28, demand: 'Medium' },
    { name: 'Jakobi Meyers', pos: 'WR', age: 29, demand: 'High' },
];

const CapProjectionsPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Cap Projections - NFL GM Simulator</title>
                <meta name="description" content="Forecast your future salary cap health and flexibility." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Finances Hub
                    </Button>
                    <div className="flex items-center gap-4">
                        <TrendingUp className="w-10 h-10 text-purple-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Cap Projections
                        </h1>
                    </div>
                </div>

                <div className="glass-effect rounded-2xl overflow-hidden">
                    <h2 className="p-6 text-2xl font-bold text-slate-100">Future Cap Space</h2>
                     <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Year</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Est. League Cap</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Your Team Cap</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Projected Space</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projections.map((proj, index) => (
                                    <motion.tr
                                        key={proj.year}
                                        className="border-t border-white/10 hover:bg-white/5"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2 + index * 0.1 }}
                                    >
                                        <td className="p-4 font-semibold text-xl">{proj.year}</td>
                                        <td className="p-4 text-slate-300 font-mono">{proj.leagueCap}</td>
                                        <td className="p-4 text-slate-300 font-mono">{proj.teamCap}</td>
                                        <td className="p-4 text-green-300 font-bold font-mono text-right text-xl">{proj.capSpace}</td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div className="glass-effect rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Users className="w-6 h-6 text-pink-400" />
                        <h2 className="text-2xl font-bold text-slate-100">Key Upcoming Free Agents (2026)</h2>
                    </div>
                    <div className="space-y-3">
                        {expiringContracts.map((player) => (
                             <div key={player.name} className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                                <div>
                                    <p className="font-semibold">{player.name} <span className="text-sm text-slate-400">({player.pos}, {player.age})</span></p>
                                </div>
                                <span className={`text-sm font-semibold px-2 py-1 rounded-full ${player.demand === 'High' ? 'bg-red-500/20 text-red-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                                    {player.demand} Demand
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default CapProjectionsPage;