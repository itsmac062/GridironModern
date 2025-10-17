
    import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Scissors, Check, X } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const bubblePlayers = [
        { id: 1, name: 'Chase Garbers', pos: 'QB', ovr: 65, status: 'On Bubble' },
        { id: 2, name: 'Sincere McCormick', pos: 'RB', ovr: 68, status: 'On Bubble' },
        { id: 3, name: 'Keelan Cole Sr.', pos: 'WR', ovr: 72, status: 'On Bubble' },
        { id: 4, name: 'John Simpson', pos: 'G', ovr: 74, status: 'Likely Safe' },
        { id: 5, name: 'Amik Robertson', pos: 'CB', ovr: 73, status: 'On Bubble' },
        { id: 6, name: 'Matthew Butler', pos: 'DT', ovr: 69, status: 'On Bubble' },
    ];

    const FinalRosterCutsPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();
        const [players, setPlayers] = useState(bubblePlayers);

        const handleCut = (playerId) => {
            setPlayers(players.filter(p => p.id !== playerId));
            const playerName = players.find(p => p.id === playerId)?.name;
            toast({
                title: 'Player Cut',
                description: `${playerName} has been released.`,
                variant: 'destructive',
            });
        };

        const handleKeep = (playerId) => {
            setPlayers(players.map(p => p.id === playerId ? { ...p, status: 'Safe' } : p));
             const playerName = players.find(p => p.id === playerId)?.name;
            toast({
                title: 'Player Kept',
                description: `${playerName} has secured a roster spot.`,
            });
        };

        const getStatusColor = (status) => {
            if (status === 'Safe') return 'text-green-400';
            if (status === 'Likely Safe') return 'text-yellow-400';
            return 'text-red-400';
        }

        return (
            <>
                <Helmet>
                    <title>Final Roster Cuts - NFL GM Simulator</title>
                    <meta name="description" content="Make the final decisions to trim your roster down to 53 players." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Preseason Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Scissors className="w-10 h-10 text-red-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                                Final Roster Cuts
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl p-6 flex justify-between items-center">
                        <p>Current Roster Size: <span className="font-bold text-2xl">90</span></p>
                        <p>Target Roster Size: <span className="font-bold text-2xl text-green-400">53</span></p>
                        <p>Cuts Remaining: <span className="font-bold text-2xl text-red-400">37</span></p>
                    </div>

                    <div className="glass-effect rounded-2xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="p-4">Player</th>
                                    <th className="p-4">Position</th>
                                    <th className="p-4">Overall</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {players.map(p => (
                                    <tr key={p.id} className="border-t border-white/10">
                                        <td className="p-4 font-semibold">{p.name}</td>
                                        <td className="p-4">{p.pos}</td>
                                        <td className="p-4 font-bold">{p.ovr}</td>
                                        <td className={`p-4 font-semibold ${getStatusColor(p.status)}`}>{p.status}</td>
                                        <td className="p-4 text-right flex justify-end gap-2">
                                            {p.status !== 'Safe' && <>
                                                <Button onClick={() => handleKeep(p.id)} size="sm" variant="outline" className="text-green-400 border-green-400 hover:bg-green-400/10 hover:text-green-300">
                                                    <Check className="w-4 h-4 mr-1"/> Keep
                                                </Button>
                                                <Button onClick={() => handleCut(p.id)} size="sm" variant="destructive">
                                                    <X className="w-4 h-4 mr-1"/> Cut
                                                </Button>
                                            </>}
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

    export default FinalRosterCutsPage;
  