
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, PlayCircle, Gamepad2, Calendar } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const games = [
      { week: 1, opponent: 'Kansas City Chiefs', location: 'Away', result: null },
      { week: 2, opponent: 'Los Angeles Chargers', location: 'Home', result: null },
      { week: 3, opponent: 'San Francisco 49ers', location: 'Home', result: 'W 24-17' },
      { week: 4, opponent: 'Denver Broncos', location: 'Away', result: 'L 10-21' },
    ];

    const PreseasonGamesPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleSimulate = (game) => {
            toast({
                title: 'Simulating Game...',
                description: `Simulating Preseason Week ${game.week} vs ${game.opponent}.`,
            });
        };

        const handlePlay = () => {
             navigate('/feature/live-game-simulator');
        };

        return (
            <>
                <Helmet>
                    <title>Preseason Games - NFL GM Simulator</title>
                    <meta name="description" content="Manage and play your preseason schedule." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Preseason Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Calendar className="w-10 h-10 text-yellow-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                                Preseason Schedule
                            </h1>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {games.map((game, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-effect rounded-2xl p-4 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="text-center w-16">
                                        <p className="text-xs text-slate-400">WEEK</p>
                                        <p className="text-2xl font-bold">{game.week}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-400">{game.location === 'Home' ? 'vs.' : '@'} {game.opponent}</p>
                                        <p className={`text-lg font-bold ${game.result ? (game.result.startsWith('W') ? 'text-green-400' : 'text-red-400') : 'text-slate-100'}`}>
                                            {game.result ? game.result : "Upcoming"}
                                        </p>
                                    </div>
                                </div>
                                {!game.result && (
                                    <div className="flex gap-2">
                                        <Button onClick={() => handlePlay(game)}><Gamepad2 className="w-4 h-4 mr-2" /> Play Game</Button>
                                        <Button variant="secondary" onClick={() => handleSimulate(game)}><PlayCircle className="w-4 h-4 mr-2" /> Simulate</Button>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default PreseasonGamesPage;
  