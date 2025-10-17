
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Heart } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from "@/components/ui/use-toast";

    const injuredPlayers = [
        { id: 1, name: 'Zamir White', pos: 'HB', injury: 'Sprained Ankle', status: 'Questionable', expectedReturn: '1-2 Weeks' },
        { id: 2, name: 'Michael Mayer', pos: 'TE', injury: 'Turf Toe', status: 'Out', expectedReturn: '4-6 Weeks' },
        { id: 3, name: 'Divine Deablo', pos: 'LB', injury: 'Broken Finger', status: 'Probable', expectedReturn: '0-1 Weeks' },
        { id: 4, name: 'Kolton Miller', pos: 'LT', injury: 'Shoulder Subluxation', status: 'Injured Reserve', expectedReturn: '8+ Weeks' },
    ];

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'questionable':
                return 'text-yellow-400';
            case 'out':
                return 'text-red-400';
            case 'probable':
                return 'text-green-400';
            case 'injured reserve':
                return 'text-orange-500';
            default:
                return 'text-slate-400';
        }
    };

    const InjuryReportPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        React.useEffect(() => {
            toast({
                title: "🩺 Med Staff Update",
                description: "You can request features to manage rehab assignments or sign free agents to fill injury gaps! 🚀",
                duration: 5000,
            });
        }, [toast]);

        return (
            <>
                <Helmet>
                    <title>Injury Report - NFL GM Simulator</title>
                    <meta name="description" content="Track player injuries, recovery timelines, and game status." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Team Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Heart className="w-10 h-10 text-red-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                                Injury Report
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/5">
                                    <tr>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Player</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Position</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Injury</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Status</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Expected Return</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {injuredPlayers.map((player, index) => (
                                        <motion.tr
                                            key={player.id}
                                            className="border-t border-white/10 hover:bg-white/5"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <td className="p-4 font-semibold">{player.name}</td>
                                            <td className="p-4 text-slate-300">{player.pos}</td>
                                            <td className="p-4 text-slate-300">{player.injury}</td>
                                            <td className={`p-4 font-bold ${getStatusColor(player.status)}`}>{player.status}</td>
                                            <td className="p-4 text-slate-300 font-mono text-right">{player.expectedReturn}</td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default InjuryReportPage;
  