
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Users, FileSignature } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const expiringPlayers = [
        { name: 'Chris Jones', pos: 'DT', age: 30, ovr: 92, currentSalary: '$20.0M', desiredSalary: '$28.5M' },
        { name: 'L\'Jarius Sneed', pos: 'CB', age: 27, ovr: 88, currentSalary: '$3.9M', desiredSalary: '$16.0M' },
        { name: 'Mike Evans', pos: 'WR', age: 31, ovr: 90, currentSalary: '$16.5M', desiredSalary: '$22.0M' },
        { name: 'Derrick Henry', pos: 'RB', age: 30, ovr: 89, currentSalary: '$12.5M', desiredSalary: '$10.0M' },
    ];

    const ExpiringContractsPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleNegotiate = (playerName) => {
            toast({
                title: `Negotiating with ${playerName}`,
                description: "Redirecting to contract negotiation screen... 🚀",
            });
            navigate('/feature/contract-negotiations');
        };

        return (
            <>
                <Helmet>
                    <title>Expiring Contracts - NFL GM Simulator</title>
                    <meta name="description" content="Manage players with expiring contracts." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Resigning Period
                        </Button>
                        <div className="flex items-center gap-4">
                            <Users className="w-10 h-10 text-blue-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                Expiring Contracts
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
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Salary (Current/Desired)</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {expiringPlayers.map((player, index) => (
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
                                                <span className="text-slate-400">{player.currentSalary}</span>
                                                <span className="text-white mx-1">→</span>
                                                <span className="text-red-400 font-semibold">{player.desiredSalary}</span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <Button onClick={() => handleNegotiate(player.name)} size="sm" className="bg-blue-500/80 hover:bg-blue-500 text-white">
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

    export default ExpiringContractsPage;
  