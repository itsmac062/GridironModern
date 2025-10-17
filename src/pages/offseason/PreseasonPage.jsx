
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import WidgetCard from '@/components/WidgetCard';
    import { PlayCircle, Users, Scissors, ClipboardList, Gamepad2, TrendingDown, Layers } from 'lucide-react';
    import { useNavigate } from 'react-router-dom';

    const PreseasonPage = () => {
        const navigate = useNavigate();
        
        const widgets = [
            { title: 'Preseason Games', id: 'preseason-games', icon: PlayCircle, color: 'from-yellow-500 to-amber-500', description: 'Play or simulate preseason games.', stats: '4 Games' },
            { title: 'Live Game Simulator', id: 'live-game-simulator', icon: Gamepad2, color: 'from-blue-500 to-cyan-500', description: 'Watch games and make tactical adjustments.', stats: 'Week 1 @ KC' },
            { title: 'Final Roster Cuts', id: 'final-roster-cuts', icon: Scissors, color: 'from-red-500 to-orange-500', description: 'Trim the roster to the final 53 players.', stats: '37 Cuts Left' },
            { title: 'Final Depth Chart', id: 'depth-chart', icon: ClipboardList, color: 'from-purple-500 to-pink-500', description: 'Lock in starters for the regular season.', stats: '22 Starters' },
            { title: 'Retirement Watchlist', id: 'retirement-watchlist', icon: TrendingDown, color: 'from-green-500 to-emerald-500', description: 'Predict and prepare for veteran exits.', stats: '3 Players' },
            { title: 'Practice Squad', id: 'practice-squad', icon: Users, color: 'from-indigo-500 to-purple-500', description: 'Assemble your 16-player practice squad.', stats: 'Assign Players' },
            { title: 'Waiver Wire', id: 'waiver-wire', icon: Layers, color: 'from-pink-500 to-rose-500', description: 'Claim players cut by other teams.', stats: '5 New Players' },
        ];

        return (
            <>
                <Helmet>
                    <title>Preseason - NFL GM Simulator</title>
                    <meta name="description" content="Finalize your 53-man roster through preseason games and final cuts." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                        Preseason
                    </h1>
                    <p className="text-slate-400 max-w-2xl">It's time for the final evaluation. Test your players in game situations and make the tough decisions to form your final 53-man roster.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {widgets.map((widget, index) => (
                            <WidgetCard key={widget.title} {...widget} index={index} onClick={() => navigate(`/feature/${widget.id}`)} />
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default PreseasonPage;
  