
import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, TrendingUp } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const LeagueNewsFeed = () => {
  const { toast } = useToast();
  
  const news = [
    { title: 'QB Smith signs 4-year extension', team: 'Patriots', time: '2h ago', trending: true },
    { title: 'WR Johnson enters free agency', team: 'Cowboys', time: '5h ago', trending: false },
    { title: 'Draft prospect Williams impresses', team: 'League', time: '8h ago', trending: true },
    { title: 'Trade rumors swirl around RB Davis', team: 'Chiefs', time: '12h ago', trending: false }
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
      transition={{ delay: 0.2 }}
      className="glass-effect rounded-2xl p-6 space-y-4"
    >
      <div className="flex items-center gap-2">
        <Newspaper className="w-6 h-6 text-purple-400" />
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          League News
        </h2>
      </div>
      
      <div className="space-y-3 max-h-[250px] overflow-y-auto">
        {news.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
            onClick={handleClick}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="font-semibold text-sm group-hover:text-purple-400 transition-colors">
                  {item.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-400">{item.team}</span>
                  <span className="text-xs text-slate-500">•</span>
                  <span className="text-xs text-slate-400">{item.time}</span>
                </div>
              </div>
              {item.trending && (
                <TrendingUp className="w-4 h-4 text-orange-400 flex-shrink-0" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default LeagueNewsFeed;
  