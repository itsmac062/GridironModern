
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Trophy, BookOpen, Shield, Star, Newspaper } from 'lucide-react';
import WidgetCard from '@/components/WidgetCard';
import { useToast } from '@/components/ui/use-toast';
import UpcomingGames from '@/components/UpcomingGames';
import SeasonStats from '@/components/SeasonStats';
import { useNavigate } from 'react-router-dom';

const LeagueOverviewPage = () => {
    const { toast } = useToast();
    const navigate = useNavigate();

    const handleWidgetClick = (path) => {
        if (path) {
            navigate(path);
        } else {
            toast({
                title: "🚧 Feature Coming Soon!",
                description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
                duration: 3000,
            });
        }
    };

    const widgets = [
        { title: 'Season Archives', path: '/feature/season-archives', icon: BookOpen, color: 'from-blue-500 to-cyan-500', description: 'Explore past standings, scores, and awards.', stats: '5 Seasons' },
        { title: 'Championship Timeline', path: '/feature/championship-timeline', icon: Trophy, color: 'from-yellow-500 to-amber-500', description: 'A visual history of Super Bowl winners and MVPs.', stats: 'View Timeline' },
        { title: 'Franchise Legacy', path: '/feature/franchise-legacy', icon: Shield, color: 'from-red-500 to-orange-500', description: 'All-time records and playoff appearances for each team.', stats: '32 Teams' },
        { title: 'Hall of Fame', path: '/feature/hall-of-fame', icon: Star, color: 'from-purple-500 to-pink-500', description: 'Induct and view legendary players and coaches.', stats: '25 Inductees' },
    ];

    const newsWidget = {
        title: 'League News',
        icon: Newspaper,
        color: 'from-indigo-400 to-purple-400',
        description: 'Get the latest headlines, trade rumors, and breaking news.',
        stats: 'View All News',
        path: '/league/news',
    };

    return (
        <>
            <Helmet>
                <title>League Overview - NFL GM Simulator</title>
                <meta name="description" content="Explore the rich history, news, and stats of the league." />
            </Helmet>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                    League Overview
                </h1>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-6">
                        <UpcomingGames />
                        <SeasonStats />
                    </div>
                     <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             {widgets.map((widget, index) => (
                                <WidgetCard key={widget.title} {...widget} index={index} onClick={() => handleWidgetClick(widget.path)} />
                            ))}
                             <WidgetCard {...newsWidget} index={4} onClick={() => handleWidgetClick(newsWidget.path)} />
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default LeagueOverviewPage;
