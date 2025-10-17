
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const leaders = [
      { category: 'Passing Yards', player: 'P. Mahomes', team: 'KC', stat: '5,250' },
      { category: 'Passing TDs', player: 'J. Allen', team: 'BUF', stat: '42' },
      { category: 'Rushing Yards', player: 'C. McCaffrey', team: 'SF', stat: '1,568' },
      { category: 'Rushing TDs', player: 'D. Henry', team: 'TEN', stat: '16' },
      { category: 'Receiving Yards', player: 'J. Jefferson', team: 'MIN', stat: '1,809' },
      { category: 'Receiving TDs', player: 'D. Adams', team: 'LV', stat: '14' },
      { category: 'Sacks', player: 'M. Parsons', team: 'DAL', stat: '17.5' },
      { category: 'Interceptions', player: 'M. Fitzpatrick', team: 'PIT', stat: '6' },
    ];
    
    const LeagueLeadersPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>League Leaders - NFL GM Simulator</title>
                    <meta name="description" content="View the top performing players across the league." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Scouting Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <BarChart3 className="w-10 h-10 text-green-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                League Leaders
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/5">
                                    <tr>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Category</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Player</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Team</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Stat</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {leaders.map((leader, index) => (
                                        <motion.tr
                                            key={leader.category}
                                            className="border-t border-white/10"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <td className="p-4 font-semibold text-slate-200">{leader.category}</td>
                                            <td className="p-4 text-slate-300">{leader.player}</td>
                                            <td className="p-4 text-slate-300">{leader.team}</td>
                                            <td className="p-4 text-green-300 font-mono font-bold text-right">{leader.stat}</td>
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

    export default LeagueLeadersPage;
  