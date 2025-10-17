
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const UpcomingGames = () => {
    const { toast } = useToast();

    const games = [
        { week: 1, away: 'Packers', home: 'Bears' },
        { week: 1, away: 'Cowboys', home: 'Giants' },
        { week: 1, away: '49ers', home: 'Steelers' },
        { week: 1, away: 'Bills', home: 'Jets' }
    ];

    const handleClick = () => {
        toast({
            title: "🚧 Feature Coming Soon!",
            description: "View game details and predictions here! You can request this in your next prompt. 🚀",
            duration: 3000,
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-effect rounded-2xl p-6 space-y-4"
        >
            <div className="flex items-center gap-2">
                <Calendar className="w-6 h-6 text-cyan-400" />
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Upcoming Games
                </h2>
            </div>
            
            <div className="space-y-3 max-h-[250px] overflow-y-auto">
                {games.map((game, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
                        onClick={handleClick}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-sm text-cyan-400 group-hover:text-white transition-colors">{game.away}</span>
                                <span className="text-xs text-slate-400">@</span>
                                <span className="font-bold text-sm text-cyan-400 group-hover:text-white transition-colors">{game.home}</span>
                            </div>
                            <span className="text-xs text-slate-500 font-mono bg-slate-700/50 px-2 py-1 rounded">Week {game.week}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default UpcomingGames;