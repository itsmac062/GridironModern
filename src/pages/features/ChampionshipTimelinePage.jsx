
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const champions = [
    { year: 2024, winner: 'Kansas City Chiefs', mvp: 'Patrick Mahomes' },
    { year: 2023, winner: 'Philadelphia Eagles', mvp: 'Jalen Hurts' },
    { year: 2022, winner: 'Los Angeles Rams', mvp: 'Cooper Kupp' },
    { year: 2021, winner: 'Tampa Bay Buccaneers', mvp: 'Tom Brady' },
    { year: 2020, winner: 'Kansas City Chiefs', mvp: 'Patrick Mahomes' },
];

const ChampionshipTimelinePage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Championship Timeline - NFL GM Simulator</title>
                <meta name="description" content="A visual history of every Super Bowl champion and MVP." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to League Overview
                    </Button>
                    <div className="flex items-center gap-4">
                        <Trophy className="w-10 h-10 text-yellow-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                            Championship Timeline
                        </h1>
                    </div>
                </div>

                <div className="relative pl-8 border-l-2 border-slate-700 space-y-12">
                    {champions.map((champ, index) => (
                        <motion.div
                            key={champ.year}
                            className="relative"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.15 }}
                        >
                            <div className="absolute -left-[3.2rem] top-0.5 w-8 h-8 bg-slate-800 border-2 border-yellow-400 rounded-full flex items-center justify-center">
                                <Trophy className="w-4 h-4 text-yellow-400" />
                            </div>
                            <div className="glass-effect rounded-2xl p-6">
                                <p className="absolute -top-4 right-4 bg-yellow-500 text-slate-900 font-bold px-3 py-1 rounded-full text-sm">{champ.year}</p>
                                <h2 className="text-2xl font-bold text-slate-100">{champ.winner}</h2>
                                <p className="text-yellow-300 font-semibold">Super Bowl MVP: {champ.mvp}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default ChampionshipTimelinePage;
