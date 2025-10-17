
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import WidgetCard from '@/components/WidgetCard';
    import { Trophy, Search, FileText, Gamepad2, Users, Briefcase, ArrowLeft } from 'lucide-react';
    import { useNavigate } from 'react-router-dom';
    import { Button } from '@/components/ui/button';

    const DraftPage = () => {
        const navigate = useNavigate();
        
        const widgets = [
            { title: 'Live NFL Draft', id: 'live-draft', icon: Trophy, color: 'from-orange-500 to-red-500', description: 'Participate in the annual player draft.', stats: 'On The Clock!' },
            { title: 'Prospect Scouting', id: 'prospect-scouting', icon: Search, color: 'from-purple-500 to-pink-500', description: 'Review your final scouting reports on prospects.', stats: '125 Reports' },
            { title: 'My Draft Board', id: 'my-draft-board', icon: FileText, color: 'from-blue-500 to-cyan-500', description: 'Manage your ranked list of prospects.', stats: '350 Prospects' },
            { title: 'Combine Results', id: 'combine-results', icon: Gamepad2, color: 'from-green-500 to-emerald-500', description: 'Analyze athletic testing data.', stats: 'View Results' },
            { title: 'Post-Draft Roster', id: 'post-draft-roster', icon: Users, color: 'from-yellow-500 to-amber-500', description: 'See how new rookies fit into your depth chart.', stats: '3 Needs Met' },
            { title: 'Rookie Salary Pool', id: 'rookie-salary-pool', icon: Briefcase, color: 'from-indigo-500 to-purple-500', description: 'Project cap space after signing rookies.', stats: '$7.3M Pool' },
        ];

        return (
            <>
                <Helmet>
                    <title>NFL Draft - NFL GM Simulator</title>
                    <meta name="description" content="Build the future of your franchise through the NFL Draft." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                            NFL Draft
                        </h1>
                        <p className="text-slate-400 max-w-2xl mt-2">The future of your franchise is now. Make your selections, find hidden gems, and build a dynasty through the draft.</p>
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

    export default DraftPage;
  