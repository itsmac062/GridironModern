
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/context/GameContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Shield, Dumbbell, Grab, Users } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import WidgetCard from '@/components/WidgetCard';

const SeasonPage = () => {
    const { currentWeek, seasonLength, advanceWeek } = useGame();
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleAdvanceWeek = () => {
        if (currentWeek < seasonLength) {
            advanceWeek();
            toast({
                title: `Week ${currentWeek} Advanced!`,
                description: `Now entering Week ${currentWeek + 1}.`,
            });
        } else {
            advanceWeek();
            navigate('/offseason/complete');
        }
    };

    const handleWidgetClick = (path) => {
        navigate(path);
    };

    const schedule = [
        { week: currentWeek, opponent: 'Kansas City Chiefs', location: '@ Arrowhead', result: 'W 27-24' },
        { week: currentWeek + 1, opponent: 'Denver Broncos', location: 'vs. Allegiant Stadium', result: null },
        { week: currentWeek + 2, opponent: 'Los Angeles Chargers', location: '@ SoFi Stadium', result: null },
    ];

    const widgets = [
        { title: 'Play Next Game', id: '/game-sim', icon: Shield, color: "from-green-500 to-emerald-500", stats: "To Game Sim" },
        { title: 'Practice', id: '/feature/practice', icon: Dumbbell, color: "from-yellow-500 to-amber-500", stats: 'Start Practice' },
        { title: 'Waiver Wire', id: '/feature/waiver-wire', icon: Grab, color: 'from-orange-500 to-red-500', stats: 'Claim Players' },
        { title: 'View Standings', id: '/feature/view-standings', icon: Calendar, color: "from-blue-500 to-cyan-500", stats: "League Info" },
        { title: 'Manage Team', id: '/team', icon: Users, color: "from-purple-500 to-pink-500", stats: "Go to Team Hub" },
    ];

    return (
        <>
            <Helmet>
                <title>Regular Season - NFL GM Simulator</title>
                <meta name="description" content="Manage your team through the regular season week by week." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                        Regular Season
                    </h1>
                    <div className="text-right">
                        <p className="text-2xl font-bold">Week {currentWeek}</p>
                        <p className="text-slate-400">Record: 1-0</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {widgets.map((widget, index) => (
                        <WidgetCard 
                            key={widget.title}
                            title={widget.title}
                            description=""
                            icon={widget.icon}
                            color={widget.color}
                            stats={widget.stats}
                            index={index}
                            onClick={() => handleWidgetClick(widget.id)}
                        />
                    ))}
                </div>
                
                <div className="glass-effect rounded-2xl p-6">
                    <h2 className="text-2xl font-bold mb-4">Upcoming Schedule</h2>
                    <div className="space-y-3">
                        {schedule.map((game, i) => (
                             <motion.div key={i} initial={{opacity:0, x:-10}} animate={{opacity:1, x:0, transition:{delay:i*0.1}}} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                                <div>
                                    <p className="font-bold text-lg">Week {game.week}</p>
                                    <p className="text-slate-400">{game.opponent} <span className="text-xs">{game.location}</span></p>
                                </div>
                                {game.result ? (
                                    <p className="text-lg font-bold text-green-400">{game.result}</p>
                                ) : (
                                    <Button size="sm" onClick={() => navigate('/game-sim')}>Play Game</Button>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end mt-8">
                     <Button 
                        onClick={handleAdvanceWeek} 
                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-105"
                        disabled={currentWeek >= seasonLength}
                    >
                        {currentWeek >= seasonLength ? 'Finish Season' : `Advance to Week ${currentWeek + 1}`}
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                </div>

            </motion.div>
        </>
    );
};

export default SeasonPage;
  