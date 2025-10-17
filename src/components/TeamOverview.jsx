
import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, TrendingUp, Award } from 'lucide-react';

const TeamOverview = () => {
  const stats = [
    { label: 'Cap Space', value: '$45.2M', icon: DollarSign, color: 'text-green-400' },
    { label: 'Roster Size', value: '53/53', icon: Users, color: 'text-blue-400' },
    { label: 'Team Rating', value: '87', icon: TrendingUp, color: 'text-purple-400' },
    { label: 'Division Rank', value: '2nd', icon: Award, color: 'text-orange-400' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-effect rounded-2xl p-6 space-y-4"
    >
      <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Team Overview
      </h2>
      
      <div className="space-y-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-slate-300">{stat.label}</span>
              </div>
              <span className="font-bold text-lg">{stat.value}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default TeamOverview;
  