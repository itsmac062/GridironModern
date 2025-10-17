import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, ClipboardList, TrendingUp, TrendingDown, Swords } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const battles = [
        {
            position: 'Left Guard',
            players: [
                { name: 'Dylan Parham', ovr: 75, trend: 'up' },
                { name: 'Jackson Powers-Johnson', ovr: 74, trend: 'up' },
            ],
            notes: 'The rookie JPJ is pushing Parham hard. Winner could be a long-term starter.'
        },
        {
            position: 'Cornerback #2',
            players: [
                { name: 'Jakorian Bennett', ovr: 76, trend: 'stagnant' },
                { name: 'Brandon Facyson', ovr: 73, trend: 'down' },
            ],
            notes: 'Bennett has the edge, but neither has locked down the spot.'
        },
    ];

    const TrendIcon = ({ trend }) => {
        if (trend === 'up') return <TrendingUp className="w-5 h-5 text-green-400" />;
        if (trend === 'down') return <TrendingDown className="w-5 h-5 text-red-400" />;
        return <div className="w-5 h-5 text-slate-500 font-bold">-</div>;
    };

    const PositionBattlesPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Position Battles - NFL GM Simulator</title>
                    <meta name="description" content="Track key competitions for starting jobs on your roster." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Training Camp
                        </Button>
                        <div className="flex items-center gap-4">
                            <ClipboardList className="w-10 h-10 text-red-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                                Position Battles
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {battles.map((battle, index) => (
                            <motion.div
                                key={battle.position}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 + index * 0.1 }}
                                className="glass-effect rounded-2xl p-6"
                            >
                                <h2 className="text-2xl font-bold text-center text-red-300 mb-4">{battle.position}</h2>
                                <div className="flex justify-around items-center">
                                    {battle.players.map((p, i) => (
                                        <div key={p.name} className="flex flex-col items-center text-center">
                                            <p className="text-lg font-bold">{p.name}</p>
                                            <p className="text-3xl font-black text-cyan-300 my-1">{p.ovr}</p>
                                            <TrendIcon trend={p.trend} />
                                        </div>
                                    )).reduce((prev, curr, i) => [prev, <Swords key={`sword-${i}`} className="text-red-400 w-8 h-8" />, curr])}
                                </div>
                                <p className="text-center text-slate-400 mt-4 text-sm border-t border-white/10 pt-4">{battle.notes}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default PositionBattlesPage;