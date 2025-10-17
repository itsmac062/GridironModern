
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, BrainCircuit, Shield, Sparkles } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';
    import { useGame } from '@/context/GameContext';
    import {
      Tooltip,
      TooltipContent,
      TooltipProvider,
      TooltipTrigger,
    } from "@/components/ui/tooltip";

    const PracticePage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();
        const { currentWeek } = useGame();

        const handleFocus = (focusArea) => {
            toast({
                title: "Weekly Practice Focus Set!",
                description: `Team focus for Week ${currentWeek} is now ${focusArea}.`,
            });
            navigate('/season');
        };

        const focusAreas = [
            { name: 'Offensive Gameplan', icon: BrainCircuit, color: 'text-blue-400', description: 'Exploit defensive weaknesses and fine-tune offensive plays.' },
            { name: 'Defensive Adjustments', icon: Shield, color: 'text-red-400', description: 'Counter opponent strengths and shore up defensive schemes.' },
            { name: 'Special Teams Prep', icon: Sparkles, color: 'text-green-400', description: 'Improve kicking, punting, and return game execution.' },
        ];

        return (
            <>
                <Helmet>
                    <title>Weekly Practice - NFL GM Simulator</title>
                    <meta name="description" content="Set your team's weekly practice focus for the upcoming game." />
                </Helmet>
                <TooltipProvider>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Season Hub
                        </Button>
                        <div className="flex items-center gap-4">
                             <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                                Weekly Practice: Week {currentWeek}
                            </h1>
                        </div>
                    </div>
                     <p className="text-slate-400 max-w-2xl">
                        Focus your team's practice to gain a temporary boost for this week's game. Choose wisely, as you can only focus on one area.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {focusAreas.map((area, index) => {
                           const Icon = area.icon;
                           return(
                            <motion.div
                                key={area.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + index * 0.1 }}
                                className="glass-effect rounded-2xl p-6 flex flex-col items-center text-center"
                            >
                                <Icon className={`w-16 h-16 ${area.color}`} />
                                <h2 className="text-2xl font-bold text-slate-100 mt-4">{area.name}</h2>
                                <p className="text-slate-400 mt-2 flex-grow">{area.description}</p>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button onClick={() => handleFocus(area.name)} className="w-full mt-6">Set Focus</Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Click to focus practice on {area.name} for this week.</p>
                                    </TooltipContent>
                                </Tooltip>
                            </motion.div>
                           )
                        })}
                    </div>
                </motion.div>
                </TooltipProvider>
            </>
        );
    };

    export default PracticePage;
  