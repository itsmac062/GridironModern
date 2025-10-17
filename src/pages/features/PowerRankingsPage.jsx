
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, ArrowDown, Minus, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const rankings = [
  { rank: 1, team: 'Kansas City Chiefs', change: 0, changeIcon: Minus, color: 'text-slate-400' },
  { rank: 2, team: 'Philadelphia Eagles', change: 1, changeIcon: ArrowUp, color: 'text-green-400' },
  { rank: 3, team: 'San Francisco 49ers', change: -1, changeIcon: ArrowDown, color: 'text-red-400' },
  { rank: 4, team: 'Buffalo Bills', change: 0, changeIcon: Minus, color: 'text-slate-400' },
  { rank: 5, team: 'Cincinnati Bengals', change: 2, changeIcon: ArrowUp, color: 'text-green-400' },
  { rank: 6, team: 'Dallas Cowboys', change: 0, changeIcon: Minus, color: 'text-slate-400' },
  { rank: 7, team: 'Miami Dolphins', change: 3, changeIcon: ArrowUp, color: 'text-green-400' },
  { rank: 8, team: 'Baltimore Ravens', change: -2, changeIcon: ArrowDown, color: 'text-red-400' },
];

const PowerRankingsPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Power Rankings - NFL GM Simulator</title>
                <meta name="description" content="View weekly AI-generated team power rankings." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Scouting Hub
                    </Button>
                    <div className="flex items-center gap-4">
                        <TrendingUp className="w-10 h-10 text-yellow-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                            Power Rankings
                        </h1>
                    </div>
                </div>

                <div className="glass-effect rounded-2xl p-6 space-y-3">
                    {rankings.map((team, index) => {
                      const ChangeIcon = team.changeIcon;
                      return (
                        <motion.div
                            key={team.rank}
                            className="flex items-center justify-between bg-white/5 p-4 rounded-lg"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-xl font-bold text-slate-400 w-8 text-center">{team.rank}</span>
                                <span className="font-semibold text-slate-200 text-lg">{team.team}</span>
                            </div>
                            <div className={`flex items-center gap-1 font-semibold ${team.color}`}>
                                <ChangeIcon className="w-5 h-5" />
                                <span>{team.change === 0 ? '' : Math.abs(team.change)}</span>
                            </div>
                        </motion.div>
                      );
                    })}
                </div>
            </motion.div>
        </>
    );
};

export default PowerRankingsPage;
