
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Users, Star } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const draftClass = [
      { round: 1, pick: 13, name: 'Brock Bowers', pos: 'TE', ovr: 88, status: 'Projected Starter' },
      { round: 2, pick: 44, name: 'Cooper DeJean', pos: 'CB', ovr: 81, status: 'Rotational Player' },
      { round: 3, pick: 77, name: 'Braden Fiske', pos: 'DT', ovr: 76, status: 'Key Depth' },
    ];
    
    const roster = [
        { name: 'Davante Adams', pos: 'WR', ovr: 95, isRookie: false },
        { name: 'Maxx Crosby', pos: 'DE', ovr: 98, isRookie: false },
        { name: 'Brock Bowers', pos: 'TE', ovr: 88, isRookie: true },
        { name: 'Aidan O\'Connell', pos: 'QB', ovr: 78, isRookie: false },
        { name: 'Cooper DeJean', pos: 'CB', ovr: 81, isRookie: true },
        { name: 'Braden Fiske', pos: 'DT', ovr: 76, isRookie: true },
    ];

    const PostDraftRosterPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Post-Draft Roster - NFL GM Simulator</title>
                    <meta name="description" content="Review your new roster including your freshly drafted rookies." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Draft Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Users className="w-10 h-10 text-yellow-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                                Post-Draft Roster
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 glass-effect rounded-2xl p-6">
                            <h2 className="text-xl font-bold text-slate-100 mb-4">Roster Overview</h2>
                             <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="p-3 uppercase text-sm font-semibold text-slate-400">Player</th>
                                            <th className="p-3 uppercase text-sm font-semibold text-slate-400">Position</th>
                                            <th className="p-3 uppercase text-sm font-semibold text-slate-400 text-right">OVR</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {roster.sort((a,b) => b.ovr - a.ovr).map((p, i) => (
                                            <tr key={i} className={`border-t border-white/10 ${p.isRookie ? 'bg-yellow-500/10' : ''}`}>
                                                <td className="p-3 font-semibold flex items-center gap-2">
                                                    {p.name} {p.isRookie && <Star className="w-4 h-4 text-yellow-400" />}
                                                </td>
                                                <td className="p-3 text-slate-300">{p.pos}</td>
                                                <td className="p-3 font-bold text-slate-200 text-right">{p.ovr}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="glass-effect rounded-2xl p-6">
                            <h2 className="text-xl font-bold text-slate-100 mb-4">Your 2025 Draft Class</h2>
                            <div className="space-y-4">
                                {draftClass.map((p, i) => (
                                    <motion.div 
                                        key={i} 
                                        className="bg-white/5 p-4 rounded-lg"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 + i * 0.1 }}
                                    >
                                        <p className="text-xs text-slate-400">R{p.round} | P{p.pick}</p>
                                        <p className="font-bold text-lg text-yellow-300">{p.name} <span className="text-base font-normal text-slate-300">- {p.pos} ({p.ovr})</span></p>
                                        <p className="text-sm text-slate-400">{p.status}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                </motion.div>
            </>
        );
    };

    export default PostDraftRosterPage;
  