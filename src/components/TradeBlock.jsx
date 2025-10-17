
import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const TradeBlock = () => {
    const { toast } = useToast();

    const players = [
      { name: 'QB Aaron Rodgers', pos: 'QB', team: 'Jets', interest: 'High' },
      { name: 'WR Davante Adams', pos: 'WR', team: 'Raiders', interest: 'Medium' },
      { name: 'CB Jalen Ramsey', pos: 'CB', team: 'Dolphins', interest: 'Low' },
    ];

    const handleClick = () => {
      toast({
        title: "🚧 Feature Coming Soon!",
        description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        duration: 3000,
      });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-effect rounded-2xl p-6 space-y-4"
        >
            <div className="flex items-center gap-2">
                <RefreshCw className="w-6 h-6 text-orange-400" />
                <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  Trade Block
                </h2>
            </div>
            <div className="space-y-3 max-h-[250px] overflow-y-auto">
                {players.map((player, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        onClick={handleClick}
                        className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-sm group-hover:text-orange-400 transition-colors">{player.name}</p>
                                <p className="text-xs text-slate-400 mt-1">{player.pos} - {player.team}</p>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                player.interest === 'High' ? 'bg-red-500/20 text-red-400' : 
                                player.interest === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'
                            }`}>
                                {player.interest}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default TradeBlock;
  