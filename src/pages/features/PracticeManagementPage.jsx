import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Activity, Shield, BrainCircuit } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';
    import {
      Tooltip,
      TooltipContent,
      TooltipProvider,
      TooltipTrigger,
    } from "@/components/ui/tooltip";

    const PracticeManagementPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleFocus = (focusArea) => {
            toast({
                title: "Practice Focus Set!",
                description: `Team focus set to ${focusArea}.`,
            });
        };

        const focusAreas = [
            { name: 'Offensive Playbook', icon: BrainCircuit, color: 'text-blue-400', description: 'Install new plays and improve execution.' },
            { name: 'Defensive Schemes', icon: Shield, color: 'text-red-400', description: 'Work on coverage, blitz packages, and run defense.' },
            { name: 'Conditioning', icon: Activity, color: 'text-green-400', description: 'Improve stamina and reduce late-game fatigue.' },
        ];

        return (
            <>
                <Helmet>
                    <title>Practice Management - NFL GM Simulator</title>
                    <meta name="description" content="Set your team's practice focus to improve performance." />
                </Helmet>
                <TooltipProvider>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Training Camp
                        </Button>
                        <div className="flex items-center gap-4">
                            <Activity className="w-10 h-10 text-green-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Practice Management
                            </h1>
                        </div>
                    </div>
                     <p className="text-slate-400 max-w-2xl">
                        Allocate your practice time wisely. Focusing on specific areas will grant XP boosts to relevant players and improve on-field execution, but may leave other areas underdeveloped.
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
                                        <p>Click to focus practice on {area.name}.</p>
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

    export default PracticeManagementPage;