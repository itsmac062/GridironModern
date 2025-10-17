
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const archives = [
    {
        year: 2024,
        champion: 'Kansas City Chiefs',
        mvp: 'Patrick Mahomes',
        standings: ['Chiefs', 'Raiders', 'Chargers', 'Broncos']
    },
    {
        year: 2023,
        champion: 'Philadelphia Eagles',
        mvp: 'Jalen Hurts',
        standings: ['Eagles', 'Cowboys', 'Giants', 'Commanders']
    },
    {
        year: 2022,
        champion: 'Los Angeles Rams',
        mvp: 'Cooper Kupp',
        standings: ['Rams', 'Cardinals', '49ers', 'Seahawks']
    },
];

const SeasonArchivesPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Season Archives - NFL GM Simulator</title>
                <meta name="description" content="Explore past season standings, awards, and champions." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to League Overview
                    </Button>
                    <div className="flex items-center gap-4">
                        <BookOpen className="w-10 h-10 text-blue-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            Season Archives
                        </h1>
                    </div>
                </div>

                <div className="space-y-10">
                    {archives.map((season, index) => (
                        <motion.div
                            key={season.year}
                            className="glass-effect rounded-2xl p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + index * 0.15 }}
                        >
                            <h2 className="text-3xl font-bold text-slate-100 mb-4 border-b-2 border-blue-400 pb-2">{season.year} Season</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Award className="w-6 h-6 text-yellow-400" />
                                        <div>
                                            <p className="font-semibold text-lg">League MVP</p>
                                            <p className="text-slate-300">{season.mvp}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Award className="w-6 h-6 text-green-400" />
                                        <div>
                                            <p className="font-semibold text-lg">Super Bowl Champion</p>
                                            <p className="text-slate-300">{season.champion}</p>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-2 text-slate-200">Example Division Standings</h3>
                                    <ol className="list-decimal list-inside space-y-1 text-slate-400">
                                        {season.standings.map(team => <li key={team}>{team}</li>)}
                                    </ol>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default SeasonArchivesPage;
