
    import React from 'react';
    import { motion } from 'framer-motion';
    import WidgetCard from '@/components/WidgetCard';
    import { Users, FileText, Briefcase, HeartHandshake as Handshake, Smile, Users2 } from 'lucide-react';
    import { useToast } from '@/components/ui/use-toast';

    const ResigningPhase = () => {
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
          title: 'Expiring Player Contracts',
          icon: Users,
          color: 'from-blue-500 to-cyan-500',
          description: 'Review and manage players with expiring deals.',
          stats: '12 Players'
        },
        {
          title: 'Contract Negotiations',
          icon: Handshake,
          color: 'from-purple-500 to-pink-500',
          description: 'Negotiate new terms with your key players.',
          stats: '4 Active Talks'
        },
        {
          title: 'Salary Cap Management',
          icon: Briefcase,
          color: 'from-green-500 to-emerald-500',
          description: 'Analyze financial impact of re-signings.',
          stats: '$28.5M Projected'
        },
        {
          title: 'Player Morale System',
          icon: Smile,
          color: 'from-yellow-500 to-amber-500',
          description: 'Track happiness and motivation in the locker room.',
          stats: '88% Morale'
        },
        {
          title: 'Roster Management',
          icon: FileText,
          color: 'from-orange-500 to-red-500',
          description: 'View current roster and plan for the future.',
          stats: '53/53 Roster Spots'
        },
        {
          title: 'Staff Chemistry',
          icon: Users2,
          color: 'from-indigo-500 to-purple-500',
          description: 'Impact of coaching cohesion on player development.',
          stats: '92% Cohesion'
        }
      ];

      return (
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Resigning Period
            </h2>
            <p className="text-slate-400">Secure your core. Decide which of your current players to re-sign before they hit the open market.</p>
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

    export default ResigningPhase;
  