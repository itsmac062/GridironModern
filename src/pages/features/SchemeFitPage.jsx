
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Crosshair, HelpCircle } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from "@/components/ui/use-toast";
    import {
      Tooltip,
      TooltipContent,
      TooltipProvider,
      TooltipTrigger,
    } from "@/components/ui/tooltip";


    const schemeFits = {
      'Offense: Vertical Power Run': [
        { name: 'Aidan O\'Connell', pos: 'QB', fit: 88, notes: 'Strong arm fits vertical passing.' },
        { name: 'Zamir White', pos: 'HB', fit: 92, notes: 'Excellent power and vision for the scheme.' },
        { name: 'Davante Adams', pos: 'WR', fit: 95, notes: 'Elite route runner, excels on deep routes.' },
        { name: 'Brock Bowers', pos: 'TE', fit: 78, notes: 'More of a receiving TE, less of a blocker.' },
      ],
      'Defense: Aggressive 4-3': [
        { name: 'Maxx Crosby', pos: 'DE', fit: 98, notes: 'Perfect fit, elite pass rusher.' },
        { name: 'Christian Wilkins', pos: 'DT', fit: 94, notes: 'Dominant interior presence.' },
        { name: 'Robert Spillane', pos: 'LB', fit: 82, notes: 'Solid tackler, average in coverage.' },
        { name: 'Nate Hobbs', pos: 'CB', fit: 85, notes: 'Great in man coverage, fits press style.' },
      ],
    };

    const FitBar = ({ fit }) => {
        let colorClass = 'bg-green-500';
        if (fit < 80) colorClass = 'bg-yellow-500';
        if (fit < 60) colorClass = 'bg-red-500';

        return (
            <div className="w-full bg-slate-700 rounded-full h-2.5">
                <motion.div
                    className={`${colorClass} h-2.5 rounded-full`}
                    style={{ width: `${fit}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${fit}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                />
            </div>
        );
    };

    const SchemeFitPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Scheme Fit - NFL GM Simulator</title>
                    <meta name="description" content="Analyze how well your players fit your offensive and defensive schemes." />
                </Helmet>
                 <TooltipProvider>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                        <div>
                            <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Team Hub
                            </Button>
                            <div className="flex items-center gap-4">
                                <Crosshair className="w-10 h-10 text-yellow-400" />
                                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                                    Scheme Fit
                                </h1>
                            </div>
                        </div>

                        {Object.entries(schemeFits).map(([scheme, players], idx) => (
                             <motion.div 
                                key={scheme}
                                className="space-y-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + idx * 0.2 }}
                            >
                                <h2 className="text-3xl font-bold text-slate-200 border-b-2 border-yellow-500 pb-2">{scheme}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {players.map((player, pIdx) => (
                                        <motion.div
                                            key={player.name}
                                            className="glass-effect rounded-2xl p-4"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.3 + pIdx * 0.05 + idx * 0.2 }}
                                        >
                                            <div className="flex justify-between items-center mb-2">
                                                <div>
                                                    <p className="font-bold text-lg">{player.name}</p>
                                                    <p className="text-sm text-slate-400">{player.pos}</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-2xl font-black text-cyan-300">{player.fit}</span>
                                                    <Tooltip>
                                                        <TooltipTrigger>
                                                            <HelpCircle className="w-4 h-4 text-slate-500 cursor-pointer" />
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>{player.notes}</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </div>
                                            </div>
                                            <FitBar fit={player.fit} />
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </TooltipProvider>
            </>
        );
    };

    export default SchemeFitPage;
  