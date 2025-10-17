
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import WidgetCard from '@/components/WidgetCard';
    import { Users, Briefcase, TrendingUp, RefreshCw, UserCheck, HeartPulse } from 'lucide-react';
    import { useNavigate } from 'react-router-dom';
    import { useGame } from '@/context/GameContext';

    const FreeAgencyPage = () => {
        const navigate = useNavigate();
        const { currentTurn, currentPhase } = useGame();
        
        const widgets = [
            { title: 'Available Free Agents', id: 'available-free-agents', icon: Users, color: 'from-purple-500 to-pink-500', description: 'Scout and sign players from the open market.', stats: '247 Players' },
            { title: 'Salary Cap Center', id: 'salary-cap-central', icon: Briefcase, color: 'from-green-500 to-emerald-500', description: 'Track your available cap space in real-time.', stats: '$45.2M Avail.' },
            { title: 'Trade Block', id: 'trade-block', icon: RefreshCw, color: 'from-orange-500 to-red-500', description: 'Explore trade opportunities with other teams.', stats: '3 Active' },
            { title: 'Market Trends', id: 'market-trends', icon: TrendingUp, color: 'from-yellow-500 to-amber-500', description: 'Analyze average salaries by position.', stats: 'QB: $32M AVG' },
            { title: 'Agent Dynamics', id: 'agent-dynamics', icon: UserCheck, color: 'from-indigo-500 to-purple-500', description: 'Track relationships and styles with agents.', stats: 'View Profiles' },
            { title: 'Fan Sentiment', id: 'fan-sentiment', icon: HeartPulse, color: 'from-rose-500 to-red-500', description: 'Gauge public reaction to your moves.', stats: '88% Approval' }
        ];

        return (
            <>
                <Helmet>
                    <title>Free Agency - NFL GM Simulator</title>
                    <meta name="description" content="Build your roster by signing free agents and making strategic trades." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Free Agency
                            </h1>
                            <p className="text-slate-400 max-w-2xl mt-2">The market is open! Sign free agents to fill roster holes, add depth, or find your next superstar. Manage your budget carefully to build a contender.</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold text-slate-400">Turn</p>
                            <p className="text-3xl font-bold text-purple-300">{currentTurn} <span className="text-xl text-slate-500">/ {currentPhase.turns}</span></p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {widgets.map((widget, index) => (
                            <WidgetCard key={widget.title} {...widget} index={index} onClick={() => navigate(`/feature/${widget.id}`)} />
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default FreeAgencyPage;
  