
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import TeamOverview from '@/components/TeamOverview';
import LeagueNewsFeed from '@/components/LeagueNewsFeed';
import ScoutingAlerts from '@/components/ScoutingAlerts';
import TradeBlock from '@/components/TradeBlock';
import { useNavigate } from 'react-router-dom';
import WidgetCard from '@/components/WidgetCard';
import { Users, DollarSign, Calendar, Shield, ArrowRight } from 'lucide-react';
import { useGame, offseasonPhases } from '@/context/GameContext';

const DashboardPage = () => {
    const navigate = useNavigate();
    const { currentPhaseIndex, advancePhase, isSeasonActive } = useGame();
    const currentPhase = offseasonPhases[currentPhaseIndex];

    const handleAdvancePhase = () => {
        const nextPhaseIndex = currentPhaseIndex + 1;
        if (nextPhaseIndex < offseasonPhases.length) {
            advancePhase();
            navigate(offseasonPhases[nextPhaseIndex].path);
        } else {
            advancePhase(); // This will trigger isSeasonActive = true
            navigate('/season');
        }
    };
    
    let phaseWidgetProps;
    if (isSeasonActive) {
        phaseWidgetProps = {
            title: 'Season in Progress',
            description: 'Manage your team week by week.',
            stats: 'Go to Season',
            onClick: () => navigate('/season'),
            icon: Calendar,
            color: 'from-blue-500 to-cyan-500'
        };
    } else if (currentPhase) {
        const nextPhaseLabel = offseasonPhases[currentPhaseIndex + 1]?.label || 'Regular Season';
        phaseWidgetProps = {
            title: `Current: ${currentPhase.label}`,
            description: `Ready to move on? Advance to the ${nextPhaseLabel}.`,
            stats: `To ${nextPhaseLabel}`,
            onClick: handleAdvancePhase,
            icon: ArrowRight,
            color: 'from-green-500 to-emerald-500'
        };
    } else {
         phaseWidgetProps = {
            title: 'Season Complete!',
            description: 'View your season summary and start a new one.',
            stats: 'View Summary',
            onClick: () => navigate('/offseason/complete'),
            icon: Calendar,
            color: 'from-purple-500 to-pink-500'
        };
    }


    const quickAccessWidgets = [
        { title: 'My Team Hub', icon: Users, color: 'from-blue-500 to-cyan-500', description: 'View your roster, depth chart, stats, and more.', stats: 'To Team Hub', path: '/team' },
        { title: 'Team Finances', icon: DollarSign, color: 'from-orange-500 to-red-500', description: 'Check salary cap, contracts, and financial health.', stats: 'To Finances', path: '/finances' },
        { title: 'League Scouting', icon: Shield, color: 'from-purple-500 to-pink-500', description: 'Scout other teams and check league standings.', stats: 'To Scouting', path: '/league/scouting' },
    ];

    return (
        <>
            <Helmet>
                <title>Dashboard - NFL GM Simulator</title>
                <meta name="description" content="Your central hub for managing your NFL team. Get a quick overview of your team, news, and alerts." />
            </Helmet>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <div className="flex justify-between items-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                        Dashboard
                    </h1>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                     <WidgetCard
                        {...phaseWidgetProps}
                        index={0}
                    />
                    {quickAccessWidgets.map((widget, index) => (
                        <WidgetCard
                            key={widget.title}
                            {...widget}
                            index={index + 1}
                            onClick={() => navigate(widget.path)}
                        />
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-6">
                        <TeamOverview />
                        <TradeBlock />
                    </div>
                    <div className="lg:col-span-2 space-y-6">
                        <LeagueNewsFeed />
                        <ScoutingAlerts />
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default DashboardPage;
  