
import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const ScoutingAlerts = () => {
    const { toast } = useToast();

    const alerts = [
      { name: 'DE Marcus Thorne', detail: 'Combine standout, rising fast' },
      { name: 'WR Leo Vance', detail: 'Sleeper pick with elite speed' },
      { name: 'OT Ben Wallace', detail: 'Injury concerns, dropping on boards' },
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
          transition={{ delay: 0.3 }}
          className="glass-effect rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Search className="w-6 h-6 text-cyan-400" />
            <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Scouting Alerts
            </h2>
          </div>
          <div className="space-y-3 max-h-[250px] overflow-y-auto">
            {alerts.map((alert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                onClick={handleClick}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
              >
                  <p className="font-semibold text-sm group-hover:text-cyan-400 transition-colors">{alert.name}</p>
                  <p className="text-xs text-slate-400 mt-1">{alert.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
    );
};

export default ScoutingAlerts;
  