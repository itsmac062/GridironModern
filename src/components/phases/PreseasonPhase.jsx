
    import React from 'react';
    import { motion } from 'framer-motion';
    import WidgetCard from '@/components/WidgetCard';
    import { PlayCircle, Users, Scissors, ClipboardList, Gamepad2, TrendingDown } from 'lucide-react';
    import { useToast } from '@/components/ui/use-toast';

    const PreseasonPhase = () => {
      const { toast } = useToast();

      const handleWidgetClick = () => {
        toast({
          title: "🚧 Feature Coming Soon!",
          description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
          duration: 3000,
        });
      };

      const widgets = [
        {
          title: 'Preseason Games',
          icon: PlayCircle,
          color: 'from-yellow-500 to-amber-500',
          description: 'Play or simulate preseason games.',
          stats: '4 Games to Play'
        },
        {
          title: 'Game Simulation',
          icon: Gamepad2,
          color: 'from-blue-500 to-cyan-500',
          description: 'Simulate games and view play-by-play results.',
          stats: 'Week 1 @ KC'
        },
        {
          title: 'Final Roster Cuts',
          icon: Scissors,
          color: 'from-red-500 to-orange-500',
          description: 'Make the tough decisions to get to a 53-man roster.',
          stats: '37 Cuts to Make'
        },
        {
          title: 'Final Depth Chart',
          icon: ClipboardList,
          color: 'from-purple-500 to-pink-500',
          description: 'Lock in your starters and backups for the season.',
          stats: '22 Starters Set'
        },
        {
          title: 'Retirement Watchlist',
          icon: TrendingDown,
          color: 'from-green-500 to-emerald-500',
          description: 'Predict and prepare for veteran exits.',
          stats: '3 Players'
        },
        {
          title: 'Roster Management',
          icon: Users,
          color: 'from-indigo-500 to-purple-500',
          description: 'Manage the final 53-man roster and practice squad.',
          stats: '53/53 Roster'
        }
      ];

      return (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent mb-2">
              Preseason
            </h2>
            <p className="text-slate-400">Evaluate your team in game action and make the final cuts to form your 53-man roster.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {widgets.map((widget, index) => (
              <WidgetCard
                key={widget.title}
                {...widget}
                index={index}
                onClick={handleWidgetClick}
              />
            ))}
          </div>
        </div>
      );
    };

    export default PreseasonPhase;
  