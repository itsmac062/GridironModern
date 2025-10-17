
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import WidgetCard from '@/components/WidgetCard';
import { Activity, Users, Target, ClipboardList, SlidersHorizontal, Gamepad2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TrainingCampPage = () => {
    const navigate = useNavigate();
    
    const widgets = [
        { title: 'Practice Management', id: 'practice-management', icon: Activity, color: 'from-green-500 to-emerald-500', description: 'Run drills to improve player skills.', stats: '90 Players' },
        { title: 'Mentorship System', id: 'mentorship-system', icon: Users, color: 'from-blue-500 to-cyan-500', description: 'Pair veterans with rookies for accelerated growth.', stats: '5 Pairs' },
        { title: 'Player Development', id: 'player-development', icon: Target, color: 'from-purple-500 to-pink-500', description: 'Focus training on specific player skills.', stats: '12 Focus Areas' },
        { title: 'Position Battles', id: 'position-battles', icon: ClipboardList, color: 'from-red-500 to-orange-500', description: 'Track key competitions on the depth chart.', stats: '8 Battles' },
        { title: 'Training Intensity', id: 'training-intensity', icon: SlidersHorizontal, color: 'from-yellow-500 to-amber-500', description: 'Balance development and injury risk.', stats: 'Medium' },
        { title: 'Training Mini-Games', id: 'training-mini-games', icon: Gamepad2, color: 'from-indigo-500 to-purple-500', description: 'Interactive drills to boost player stats.', stats: 'Play Drills' },
    ];

    return (
        <>
            <Helmet>
                <title>Training Camp - NFL GM Simulator</title>
                <meta name="description" content="Develop your players and finalize your roster in training camp." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                    Training Camp
                </h1>
                <p className="text-slate-400 max-w-2xl">Shape your team for the upcoming season. Develop your young talent, watch position battles unfold, and identify your top players.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {widgets.map((widget, index) => (
                        <WidgetCard key={widget.title} {...widget} index={index} onClick={() => navigate(`/feature/${widget.id}`)} />
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default TrainingCampPage;
  