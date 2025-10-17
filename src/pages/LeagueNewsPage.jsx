
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Newspaper, TrendingUp, ArrowLeft } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const LeagueNewsPage = () => {
    const { toast } = useToast();
    const navigate = useNavigate();

    const newsItems = [
        { id: 1, title: 'QB Smith signs record-breaking 4-year extension with Patriots', team: 'Patriots', time: '2h ago', trending: true, content: 'In a move that surprised many, the New England Patriots have locked up their franchise quarterback for the foreseeable future...' },
        { id: 2, title: 'Star WR Johnson to test free agency after contract talks stall', team: 'Cowboys', time: '5h ago', trending: false, content: 'The Dallas Cowboys and their star wide receiver have failed to reach an agreement, meaning Johnson will hit the open market...' },
        { id: 3, title: 'Top draft prospect QB Williams dazzles at pro day', team: 'League', time: '8h ago', trending: true, content: 'All 32 teams were in attendance to watch the consensus #1 pick put on a throwing clinic...' },
        { id: 4, title: 'Trade rumors heat up around Chiefs RB Davis', team: 'Chiefs', time: '12h ago', trending: false, content: 'Sources close to the team suggest the Kansas City Chiefs are actively fielding calls for the veteran running back...' },
        { id: 5, title: '49ers lock down All-Pro LB with massive deal', team: '49ers', time: '1 day ago', trending: true, content: 'The San Francisco 49ers have secured a cornerstone of their defense for years to come...' },
        { id: 6, title: 'Jaguars release veteran cornerback, clearing cap space', team: 'Jaguars', time: '1 day ago', trending: false, content: 'In a move to create financial flexibility, the Jacksonville Jaguars have parted ways with a long-time starter...' },
    ];

    const handleNewsClick = () => {
        toast({
            title: "🚧 Feature Coming Soon!",
            description: "A full article view is on its way! You can request this in your next prompt. 🚀",
            duration: 3000,
        });
    };

    return (
        <>
            <Helmet>
                <title>League News - NFL GM Simulator</title>
                <meta name="description" content="Get the latest headlines, trade rumors, and breaking news from around the league." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Overview
                    </Button>
                    <div className="flex items-center gap-4">
                        <Newspaper className="w-10 h-10 text-purple-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                            League News
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {newsItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + index * 0.05 }}
                            className="glass-effect rounded-2xl p-6 space-y-3 flex flex-col hover:bg-slate-800/50 transition-colors duration-300 cursor-pointer"
                            onClick={handleNewsClick}
                        >
                            <div className="flex items-start justify-between">
                                <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
                                {item.trending && <TrendingUp className="w-5 h-5 text-orange-400 flex-shrink-0" />}
                            </div>
                            <p className="text-slate-400 text-sm flex-grow">{item.content.substring(0, 100)}...</p>
                            <div className="flex items-center justify-between text-xs text-slate-500 border-t border-white/10 pt-3 mt-auto">
                                <span>{item.team}</span>
                                <span>{item.time}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default LeagueNewsPage;
  