
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, BarChart, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const franchises = [
    { name: 'Las Vegas Raiders', wins: 505, losses: 458, ties: 11, championships: 3, playoffApps: 23 },
    { name: 'Kansas City Chiefs', wins: 532, losses: 433, ties: 12, championships: 4, playoffApps: 26 },
    { name: 'Green Bay Packers', wins: 799, losses: 598, ties: 38, championships: 13, playoffApps: 36 },
    { name: 'Dallas Cowboys', wins: 562, losses: 413, ties: 6, championships: 5, playoffApps: 36 },
    { name: 'New England Patriots', wins: 541, losses: 432, ties: 9, championships: 6, playoffApps: 29 },
];

const FranchiseLegacyPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Franchise Legacy - NFL GM Simulator</title>
                <meta name="description" content="Compare all-time records and accomplishments for every team." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to League Overview
                    </Button>
                    <div className="flex items-center gap-4">
                        <Shield className="w-10 h-10 text-red-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                            Franchise Legacy Tracker
                        </h1>
                    </div>
                </div>

                <div className="glass-effect rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Team</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">All-Time Record</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Championships</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Playoff Appearances</th>
                                </tr>
                            </thead>
                            <tbody>
                                {franchises.map((team, index) => (
                                    <motion.tr
                                        key={team.name}
                                        className="border-t border-white/10 hover:bg-white/5"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <td className="p-4 font-semibold">{team.name}</td>
                                        <td className="p-4 text-slate-300 font-mono">{`${team.wins}-${team.losses}-${team.ties}`}</td>
                                        <td className="p-4 text-slate-300 flex items-center gap-2">
                                            <Trophy className="w-4 h-4 text-yellow-400"/>
                                            <span className="font-bold">{team.championships}</span>
                                        </td>
                                        <td className="p-4 text-slate-300">
                                            <span className="font-bold">{team.playoffApps}</span>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default FranchiseLegacyPage;
