
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, BarChart3, TrendingUp, ShieldCheck, Search, FileText, Gamepad2, Trophy } from 'lucide-react';
import WidgetCard from '@/components/WidgetCard';
import { useNavigate } from 'react-router-dom';

const TeamScoutingPage = () => {
    const navigate = useNavigate();

    const widgets = [
        { title: 'Team Profiles', id: 'team-profiles', icon: Users, color: 'from-blue-500 to-cyan-500', description: 'Roster strength, schemes, and cap space for all teams.', stats: '31 Opponents' },
        { title: 'League Leaders', id: 'league-leaders', icon: BarChart3, color: 'from-green-500 to-emerald-500', description: 'Top performers by stat category, sortable by week or season.', stats: 'View Leaders' },
        { title: 'Power Rankings', id: 'power-rankings', icon: TrendingUp, color: 'from-yellow-500 to-amber-500', description: 'AI-generated weekly team rankings based on performance.', stats: 'Updated Weekly' },
        { title: 'Opponent Tendencies', id: 'opponent-tendencies', icon: ShieldCheck, color: 'from-red-500 to-orange-500', description: 'Analyze run/pass ratios, blitz frequency, and more.', stats: 'Scout Teams' },
        { title: 'Scouting Prospects', id: 'prospect-scouting', icon: Search, color: 'from-purple-500 to-pink-500', description: 'Review scouting reports on upcoming draft prospects.', stats: '125 Reports' },
        { title: 'My Draft Board', id: 'my-draft-board', icon: FileText, color: 'from-indigo-500 to-purple-500', description: 'Manage your ranked list of prospects for the draft.', stats: '350 Prospects' },
        { title: 'Combine Simulator', id: 'combine-simulator', icon: Gamepad2, color: 'from-teal-500 to-cyan-500', description: 'Run drills and interviews pre-draft for prospects.', stats: 'Simulate' },
        { title: 'Rivalry Tracker', id: 'rivalry-tracker', icon: Trophy, color: 'from-rose-500 to-pink-500', description: 'Highlight historic matchups and win/loss trends.', stats: 'View Rivalries' }
    ];

    return (
        <>
            <Helmet>
                <title>Scouting & League Hub - NFL GM Simulator</title>
                <meta name="description" content="Scout teams and players to gain a competitive edge from this central hub." />
            </Helmet>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                    Scouting & League Analysis
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {widgets.map((widget, index) => (
                        <WidgetCard key={widget.title} {...widget} index={index} onClick={() => navigate(`/feature/${widget.id}`)} />
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default TeamScoutingPage;
  