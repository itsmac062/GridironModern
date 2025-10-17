import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Target, Star, Plus } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const players = [
        { id: 1, name: 'Aidan O\'Connell', pos: 'QB', age: 25, devTrait: 'Star', progress: 65, focusAreas: ['Deep Accuracy', 'Play Action'] },
        { id: 2, name: 'Zamir White', pos: 'HB', age: 24, devTrait: 'Normal', progress: 80, focusAreas: ['Trucking', 'Receiving'] },
        { id: 3, name: 'Tre Tucker', pos: 'WR', age: 22, devTrait: 'Star', progress: 40, focusAreas: ['Route Running', 'Catch in Traffic'] },
        { id: 4, name: 'Michael Mayer', pos: 'TE', age: 22, devTrait: 'Superstar', progress: 55, focusAreas: ['Run Blocking', 'Spectacular Catch'] },
    ];

    const PlayerDevelopmentPage = () => {
        const navigate = useNavigate();
        const [focusSlots, setFocusSlots] = useState(3);

        const getDevTraitColor = (trait) => {
            if (trait === 'Superstar') return 'text-purple-400';
            if (trait === 'Star') return 'text-yellow-400';
            return 'text-slate-400';
        }

        return (
            <>
                <Helmet>
                    <title>Player Development - NFL GM Simulator</title>
                    <meta name="description" content="Focus training on specific players and skills to maximize their potential." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Training Camp
                        </Button>
                        <div className="flex items-center gap-4">
                            <Target className="w-10 h-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Player Development
                            </h1>
                        </div>
                    </div>
                    
                    <div className="glass-effect rounded-2xl p-6 flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold">Focus Training Slots</h2>
                            <p className="text-slate-400">Choose which players get extra attention this week.</p>
                        </div>
                        <p className="text-4xl font-bold text-purple-300">{focusSlots} <span className="text-lg text-slate-500">Available</span></p>
                    </div>

                    <div className="overflow-x-auto glass-effect rounded-2xl">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Player</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">Dev Trait</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400">XP Progress</th>
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {players.map((player, index) => (
                                    <motion.tr
                                        key={player.id}
                                        className="border-t border-white/10"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <td className="p-4">
                                            <p className="font-semibold text-slate-100">{player.name}</p>
                                            <p className="text-sm text-slate-400">{player.pos} | Age {player.age}</p>
                                        </td>
                                        <td className="p-4">
                                            <span className={`font-bold flex items-center gap-2 ${getDevTraitColor(player.devTrait)}`}>
                                                <Star className="w-4 h-4" /> {player.devTrait}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="w-full bg-slate-700 rounded-full h-2.5">
                                                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full" style={{ width: `${player.progress}%` }}></div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button size="sm">
                                                <Plus className="w-4 h-4 mr-2" />
                                                Set Focus
                                            </Button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </>
        );
    };

    export default PlayerDevelopmentPage;