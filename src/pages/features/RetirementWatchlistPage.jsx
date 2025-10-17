
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, TrendingDown, Sun, Moon } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const players = [
        { name: 'Jimmy Graham', pos: 'TE', age: 37, ovr: 78, retirementRisk: 'Very High', notes: 'Veteran presence, but declining skills.' },
        { name: 'Jason Peters', pos: 'LT', age: 42, ovr: 75, retirementRisk: 'Very High', notes: 'Future Hall of Famer, likely his last season.' },
        { name: 'Marcedes Lewis', pos: 'TE', age: 40, ovr: 79, retirementRisk: 'High', notes: 'Primarily a blocking TE, could return for one more year.' },
        { name: 'Davante Adams', pos: 'WR', age: 31, ovr: 95, retirementRisk: 'Low', notes: 'Still at the top of his game.' },
    ];

    const RetirementWatchlistPage = () => {
        const navigate = useNavigate();

        const getRiskColor = (risk) => {
            if (risk.includes('Very High')) return 'text-red-500';
            if (risk === 'High') return 'text-orange-400';
            if (risk === 'Medium') return 'text-yellow-400';
            return 'text-green-400';
        };

        return (
            <>
                <Helmet>
                    <title>Retirement Watchlist - NFL GM Simulator</title>
                    <meta name="description" content="Monitor veteran players who may be nearing the end of their careers." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Preseason Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <TrendingDown className="w-10 h-10 text-green-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Retirement Watchlist
                            </h1>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {players.map((player, index) => (
                            <motion.div
                                key={player.name}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-effect rounded-2xl p-4 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center font-bold text-3xl">
                                        {player.ovr}
                                    </div>
                                    <div>
                                        <p className="text-lg font-bold">{player.name}</p>
                                        <p className="text-sm text-slate-400">{player.pos} | Age: {player.age}</p>
                                        <p className="text-xs mt-1 italic text-slate-500">{player.notes}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold">Retirement Risk</p>
                                    <p className={`text-xl font-bold ${getRiskColor(player.retirementRisk)}`}>{player.retirementRisk}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default RetirementWatchlistPage;
  