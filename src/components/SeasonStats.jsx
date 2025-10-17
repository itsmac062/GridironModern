
import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const SeasonStats = () => {
    const { toast } = useToast();

    const statLeaders = {
        'Passing Yards': { player: 'Patrick Mahomes', stat: '4,839' },
        'Rushing Yards': { player: 'Christian McCaffrey', stat: '1,459' },
        'Receiving Yards': { player: 'Tyreek Hill', stat: '1,799' },
        'Sacks': { player: 'T.J. Watt', stat: '19.0' },
    };

    const handleClick = () => {
        toast({
            title: "🚧 Feature Coming Soon!",
            description: "Full league leaderboards are on the way! You can request this in your next prompt. 🚀",
            duration: 3000,
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-effect rounded-2xl p-6 space-y-4"
        >
            <div className="flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-yellow-400" />
                <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                    Season Leaders
                </h2>
            </div>
            
            <div className="space-y-3">
                {Object.entries(statLeaders).map(([category, data], index) => (
                    <motion.div
                        key={category}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                        onClick={handleClick}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-sm text-slate-300">{category}</span>
                            <div className="text-right">
                                <p className="font-bold text-sm text-yellow-400">{data.stat}</p>
                                <p className="text-xs text-slate-400">{data.player}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default SeasonStats;
