
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import WidgetCard from '@/components/WidgetCard';
import { Users, FileText, Briefcase, HeartHandshake, Smile, Users2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ResigningPage = () => {
    const navigate = useNavigate();
    
    const widgets = [
        { title: 'Expiring Contracts', id: 'expiring-contracts', icon: Users, color: 'from-blue-500 to-cyan-500', description: 'Review and manage players with expiring deals.', stats: '12 Players' },
        { title: 'Contract Negotiations', id: 'contract-negotiations', icon: HeartHandshake, color: 'from-purple-500 to-pink-500', description: 'Negotiate new terms with your key players.', stats: '4 Active' },
        { title: 'Salary Cap Analysis', id: 'salary-cap-central', icon: Briefcase, color: 'from-green-500 to-emerald-500', description: 'Analyze financial impact of re-signings.', stats: '$28.5M Space' },
        { title: 'Player Morale', id: 'player-morale', icon: Smile, color: 'from-yellow-500 to-amber-500', description: 'Track happiness and locker room chemistry.', stats: '88% Morale' },
        { title: 'Roster Management', id: 'full-roster', icon: FileText, color: 'from-orange-500 to-red-500', description: 'View current roster and plan for the future.', stats: '53/53 Spots' },
        { title: 'Staff Chemistry', id: 'staff-chemistry', icon: Users2, color: 'from-indigo-500 to-purple-500', description: 'Impact of coaching cohesion on player development.', stats: '92% Cohesion' }
    ];

    return (
        <>
            <Helmet>
                <title>Resigning Period - NFL GM Simulator</title>
                <meta name="description" content="Secure your core players for the future during the resigning period." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Resigning Period
                </h1>
                <p className="text-slate-400 max-w-2xl">Secure your core. Decide which of your current players to re-sign before they hit the open market. This is your only chance to negotiate exclusively with them.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {widgets.map((widget, index) => (
                        <WidgetCard key={widget.title} {...widget} index={index} onClick={() => navigate(`/feature/${widget.id}`)} />
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default ResigningPage;
  