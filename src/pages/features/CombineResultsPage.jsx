
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Zap, Dumbbell, ChevronsRight } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const results = [
      { name: 'Xavier Worthy', pos: 'WR', forty: 4.21, bench: 18, vertical: 41, shuttle: 4.15 },
      { name: 'Dallas Turner', pos: 'EDGE', forty: 4.46, bench: 24, vertical: 40.5, shuttle: 4.31 },
      { name: 'Quinyon Mitchell', pos: 'CB', forty: 4.33, bench: 20, vertical: 38, shuttle: 4.22 },
      { name: 'Joe Alt', pos: 'OT', forty: 5.05, bench: 27, vertical: 28, shuttle: 4.51 },
      { name: 'Braden Fiske', pos: 'DT', forty: 4.78, bench: 29, vertical: 33.5, shuttle: 4.37 },
    ];

    const ResultCard = ({ label, value, unit, icon: Icon }) => (
        <div className="bg-slate-800/50 rounded-lg p-3 text-center">
            <Icon className="w-6 h-6 mx-auto text-green-400" />
            <p className="text-xl font-bold mt-1">{value}</p>
            <p className="text-xs text-slate-400">{label}</p>
        </div>
    );

    const CombineResultsPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Combine Results - NFL GM Simulator</title>
                    <meta name="description" content="Analyze athletic testing results from the NFL Combine." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Draft Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Zap className="w-10 h-10 text-green-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Combine Results
                            </h1>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {results.map((player, index) => (
                            <motion.div
                                key={player.name}
                                className="glass-effect rounded-2xl p-4"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-lg font-bold text-slate-100">{player.name}</p>
                                        <p className="text-sm text-slate-400">{player.pos}</p>
                                    </div>
                                    <div className="grid grid-cols-4 gap-3 w-1/2">
                                        <ResultCard label="40-Yard" value={player.forty.toFixed(2)} icon={ChevronsRight} />
                                        <ResultCard label="Bench" value={player.bench} icon={Dumbbell} />
                                        <ResultCard label="Vertical" value={`${player.vertical}"`} icon={Zap} />
                                        <ResultCard label="Shuttle" value={player.shuttle.toFixed(2)} icon={ChevronsRight} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default CombineResultsPage;
  