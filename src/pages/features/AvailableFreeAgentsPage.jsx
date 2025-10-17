
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Users, FileSignature } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const freeAgents = [
        { name: 'Danielle Hunter', pos: 'EDGE', age: 29, ovr: 90, interest: 'High', demand: '$25M/yr' },
        { name: 'Kirk Cousins', pos: 'QB', age: 36, ovr: 85, interest: 'Medium', demand: '$40M/yr' },
        { name: 'Saquon Barkley', pos: 'RB', age: 27, ovr: 88, interest: 'High', demand: '$12M/yr' },
        { name: 'Calvin Ridley', pos: 'WR', age: 29, ovr: 86, interest: 'Low', demand: '$18M/yr' },
        { name: 'Justin Simmons', pos: 'S', age: 30, ovr: 91, interest: 'Very High', demand: '$15M/yr' },
    ];

    const AvailableFreeAgentsPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleNegotiate = (playerName) => {
            toast({
                title: `Opening negotiations with ${playerName}`,
                description: "Let's get this deal done! 🚀",
            });
            navigate('/feature/negotiation-tree');
        };

        return (
            <>
                <Helmet>
                    <title>Available Free Agents - NFL GM Simulator</title>
                    <meta name="description" content="Scout and sign top players from the open market." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Free Agency Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Users className="w-10 h-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Available Free Agents
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/5">
                                    <tr>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Player</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Details</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Interest</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Est. Demand</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {freeAgents.map((player, index) => (
                                        <motion.tr
                                            key={player.name}
                                            className="border-t border-white/10"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <td className="p-4 font-semibold text-slate-100">{player.name}</td>
                                            <td className="p-4 text-slate-300">{`${player.pos} | ${player.age} | ${player.ovr} OVR`}</td>
                                            <td className="p-4">
                                                <span className={`font-semibold ${player.interest.includes('High') ? 'text-green-400' : player.interest === 'Medium' ? 'text-yellow-400' : 'text-red-400'}`}>{player.interest}</span>
                                            </td>
                                            <td className="p-4 font-mono text-slate-300">{player.demand}</td>
                                            <td className="p-4 text-right">
                                                <Button onClick={() => handleNegotiate(player.name)} size="sm" className="bg-purple-500/80 hover:bg-purple-500 text-white">
                                                    <FileSignature className="w-4 h-4 mr-2" />
                                                    Negotiate
                                                </Button>
                                            </td>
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

    export default AvailableFreeAgentsPage;
  