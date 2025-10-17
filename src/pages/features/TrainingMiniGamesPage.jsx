import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Gamepad2, Target, Footprints, Shield } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const miniGames = [
        { name: 'Pocket Presence', description: 'QB drill: Avoid the rush and make throws.', icon: Target, category: 'Offense' },
        { name: 'Trench Warfare', description: 'OL/DL drill: Win your one-on-one matchup.', icon: Shield, category: 'Linemen' },
        { name: 'Open-Field Tackling', description: 'DB/LB drill: Bring down the ball carrier.', icon: Footprints, category: 'Defense' },
        { name: 'Route Apprentice', description: 'WR/TE drill: Run perfect routes against coverage.', icon: Footprints, category: 'Offense' },
    ];

    const TrainingMiniGamesPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handlePlay = (gameName) => {
            toast({
                title: 'This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀',
                description: `Get ready to play ${gameName}!`,
            });
        };

        return (
            <>
                <Helmet>
                    <title>Training Mini-Games - NFL GM Simulator</title>
                    <meta name="description" content="Play interactive drills to boost player stats." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Training Camp
                        </Button>
                        <div className="flex items-center gap-4">
                            <Gamepad2 className="w-10 h-10 text-indigo-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Training Mini-Games
                            </h1>
                        </div>
                    </div>
                    
                    <p className="text-slate-400 max-w-2xl">
                        Take direct control and improve your players' skills through challenging, hands-on mini-games. Success here provides significant XP boosts.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {miniGames.map((game, index) => {
                            const Icon = game.icon;
                            return (
                                <motion.div
                                    key={game.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                    className="glass-effect rounded-2xl p-6 flex flex-col"
                                >
                                    <div className="flex items-start gap-4">
                                        <Icon className="w-12 h-12 text-indigo-300 flex-shrink-0" />
                                        <div>
                                            <h2 className="text-xl font-bold text-slate-100">{game.name}</h2>
                                            <p className="text-slate-400 text-sm mt-1">{game.description}</p>
                                        </div>
                                    </div>
                                    <Button onClick={() => handlePlay(game.name)} className="w-full mt-4">Play Drill</Button>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </>
        );
    };

    export default TrainingMiniGamesPage;