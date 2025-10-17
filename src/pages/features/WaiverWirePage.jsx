
    import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Layers, Plus } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const waiverPlayers = [
        { id: 1, name: 'Kellen Mond', pos: 'QB', age: 25, ovr: 68, prevTeam: 'IND' },
        { id: 2, name: 'Jake Funk', pos: 'RB', age: 26, ovr: 67, prevTeam: 'BAL' },
        { id: 3, name: 'Lynn Bowden Jr.', pos: 'WR', age: 26, ovr: 70, prevTeam: 'NO' },
        { id: 4, name: 'Ifeadi Odenigbo', pos: 'DE', age: 30, ovr: 71, prevTeam: 'NYJ' },
    ];

    const WaiverWirePage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();
        const [players, setPlayers] = useState(waiverPlayers);

        const handleClaim = (player) => {
            setPlayers(players.filter(p => p.id !== player.id));
            toast({
                title: 'Waiver Claim Submitted',
                description: `You have placed a claim for ${player.name}.`,
            });
        };

        return (
            <>
                <Helmet>
                    <title>Waiver Wire - NFL GM Simulator</title>
                    <meta name="description" content="Claim players who have been cut from other teams." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Preseason Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Layers className="w-10 h-10 text-pink-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                                Waiver Wire
                            </h1>
                        </div>
                    </div>
                    
                    <div className="glass-effect rounded-2xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="p-4">Player</th>
                                    <th className="p-4">Position</th>
                                    <th className="p-4">Age</th>
                                    <th className="p-4">Overall</th>
                                    <th className="p-4">Previous Team</th>
                                    <th className="p-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {players.map(p => (
                                    <tr key={p.id} className="border-t border-white/10">
                                        <td className="p-4 font-semibold">{p.name}</td>
                                        <td className="p-4">{p.pos}</td>
                                        <td className="p-4">{p.age}</td>
                                        <td className="p-4 font-bold">{p.ovr}</td>
                                        <td className="p-4">{p.prevTeam}</td>
                                        <td className="p-4 text-right">
                                            <Button onClick={() => handleClaim(p)} size="sm">
                                                <Plus className="w-4 h-4 mr-2" />
                                                Claim
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </>
        );
    };

    export default WaiverWirePage;
  