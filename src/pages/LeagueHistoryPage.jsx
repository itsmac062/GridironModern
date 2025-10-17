
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { Trophy, BookOpen, Shield, BarChart2 } from 'lucide-react';
    import WidgetCard from '@/components/WidgetCard';
    import { useToast } from '@/components/ui/use-toast';

    const LeagueHistoryPage = () => {
        const { toast } = useToast();

        const handleWidgetClick = () => {
            toast({
                title: "🚧 Feature Coming Soon!",
                description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
                duration: 3000,
            });
        };

        const widgets = [
            { title: 'Season Archives', icon: BookOpen, color: 'from-blue-500 to-cyan-500', description: 'Explore past standings, scores, and awards.', stats: '5 Seasons' },
            { title: 'Championship Timeline', icon: Trophy, color: 'from-yellow-500 to-amber-500', description: 'A visual history of Super Bowl winners and MVPs.', stats: 'View Timeline' },
            { title: 'Franchise Legacy Tracker', icon: Shield, color: 'from-red-500 to-orange-500', description: 'All-time records and playoff appearances for each team.', stats: '32 Teams' },
            { title: 'Hall of Fame', icon: BarChart2, color: 'from-purple-500 to-pink-500', description: 'Induct and view legendary players and coaches.', stats: '25 Inductees' },
            { title: 'Era Comparison Tool', icon: BarChart2, color: 'from-green-500 to-emerald-500', description: 'Compare player stats across different decades.', stats: 'Analyze Data' },
            { title: 'Dynasty Analyzer', icon: Trophy, color: 'from-indigo-500 to-purple-500', description: 'Identify dominant teams across eras.', stats: 'Find Dynasties' }
        ];

        return (
            <>
                <Helmet>
                    <title>League History - NFL GM Simulator</title>
                    <meta name="description" content="Explore the rich history of the league, from past champions to the Hall of Fame." />
                </Helmet>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                        League History
                    </h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {widgets.map((widget, index) => (
                            <WidgetCard key={widget.title} {...widget} index={index} onClick={handleWidgetClick} />
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default LeagueHistoryPage;
  