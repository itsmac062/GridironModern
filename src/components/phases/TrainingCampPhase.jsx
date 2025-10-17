
    import React from 'react';
    import { motion } from 'framer-motion';
    import WidgetCard from '@/components/WidgetCard';
    import { Activity, Users, Target, ClipboardList, SlidersHorizontal, Gamepad2 } from 'lucide-react';
    import { useToast } from '@/components/ui/use-toast';

    const TrainingCampPhase = () => {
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
          title: 'Practice Management',
          icon: Activity,
          color: 'from-green-500 to-emerald-500',
          description: 'Run drills to improve player skills.',
          stats: '53 Players Active'
        },
        {
          title: 'Mentorship System',
          icon: Users,
          color: 'from-blue-500 to-cyan-500',
          description: 'Pair veterans with rookies for accelerated growth.',
          stats: '5 Pairs'
        },
        {
          title: 'Player Development',
          icon: Target,
          color: 'from-purple-500 to-pink-500',
          description: 'Focus training on specific player skills.',
          stats: '12 Focus Areas'
        },
        {
          title: 'Depth Chart',
          icon: ClipboardList,
          color: 'from-red-500 to-orange-500',
          description: 'Set and adjust your team\'s depth chart.',
          stats: '8 Position Battles'
        },
        {
          title: 'Training Intensity',
          icon: SlidersHorizontal,
          color: 'from-yellow-500 to-amber-500',
          description: 'Adjust workload to balance development and injury risk.',
          stats: 'Set to Medium'
        },
        {
          title: 'Training Mini-Games',
          icon: Gamepad2,
          color: 'from-indigo-500 to-purple-500',
          description: 'Interactive drills to boost player stats.',
          stats: 'Play Drills'
        }
      ];

      return (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
              Training Camp
            </h2>
            <p className="text-slate-400">Develop your players and watch roster battles unfold as you prepare for the upcoming season.</p>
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

    export default TrainingCampPhase;
  