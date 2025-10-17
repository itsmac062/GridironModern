
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Smile, Meh, Frown } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const moraleData = [
        { name: 'Patrick Mahomes', pos: 'QB', morale: 95, status: 'Ecstatic', icon: Smile, color: 'text-green-400' },
        { name: 'Travis Kelce', pos: 'TE', morale: 92, status: 'Happy', icon: Smile, color: 'text-green-400' },
        { name: 'Chris Jones', pos: 'DT', morale: 65, status: 'Content', icon: Meh, color: 'text-yellow-400' },
        { name: 'Kadarius Toney', pos: 'WR', morale: 40, status: 'Unhappy', icon: Frown, color: 'text-red-400' },
    ];

    const PlayerMoralePage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Player Morale - NFL GM Simulator</title>
                    <meta name="description" content="Track player happiness and locker room chemistry." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Resigning Period
                        </Button>
                        <div className="flex items-center gap-4">
                            <Smile className="w-10 h-10 text-yellow-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                                Player Morale
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-slate-100">Locker Room Status</h2>
                            <div className="text-right">
                                <p className="text-sm text-slate-400">Overall Morale</p>
                                <p className="text-3xl font-bold text-green-400">88%</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {moraleData.map((player, index) => {
                                const MoraleIcon = player.icon;
                                return (
                                    <motion.div
                                        key={player.name}
                                        className="flex items-center justify-between bg-white/5 p-4 rounded-lg"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <div>
                                            <p className="font-semibold text-slate-200">{player.name}</p>
                                            <p className="text-sm text-slate-400">{player.pos}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-24 bg-slate-700 rounded-full h-2.5">
                                                <div className={`${player.color.replace('text-', 'bg-')} h-2.5 rounded-full`} style={{ width: `${player.morale}%` }}></div>
                                            </div>
                                            <div className={`flex items-center gap-2 font-semibold ${player.color}`}>
                                                <MoraleIcon className="w-5 h-5" />
                                                <span>{player.status}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default PlayerMoralePage;
  