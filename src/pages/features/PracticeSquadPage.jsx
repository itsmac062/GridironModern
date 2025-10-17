
    import React, { useState } from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Users, Plus, Minus } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const eligiblePlayers = [
        { id: 1, name: 'Chase Garbers', pos: 'QB', ovr: 65, onSquad: false },
        { id: 2, name: 'Sincere McCormick', pos: 'RB', ovr: 68, onSquad: false },
        { id: 5, name: 'Amik Robertson', pos: 'CB', ovr: 73, onSquad: false },
        { id: 6, name: 'Matthew Butler', pos: 'DT', ovr: 69, onSquad: false },
        { id: 7, name: 'DJ Turner', pos: 'WR', ovr: 67, onSquad: true },
        { id: 8, name: 'Dalton Wagner', pos: 'OT', ovr: 66, onSquad: true },
    ];

    const PracticeSquadPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();
        const [players, setPlayers] = useState(eligiblePlayers);
        
        const squadSize = players.filter(p => p.onSquad).length;
        const maxSquadSize = 16;

        const toggleSquadStatus = (playerId) => {
            const player = players.find(p => p.id === playerId);
            if (!player.onSquad && squadSize >= maxSquadSize) {
                toast({ title: 'Practice Squad Full', description: 'You cannot add more than 16 players.', variant: 'destructive'});
                return;
            }

            setPlayers(players.map(p => p.id === playerId ? { ...p, onSquad: !p.onSquad } : p));
            toast({
                title: player.onSquad ? 'Removed from Squad' : 'Added to Squad',
                description: `${player.name} has been ${player.onSquad ? 'removed from' : 'added to'} the practice squad.`,
            });
        };

        return (
            <>
                <Helmet>
                    <title>Practice Squad - NFL GM Simulator</title>
                    <meta name="description" content="Manage your 16-player practice squad." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Preseason Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Users className="w-10 h-10 text-indigo-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Practice Squad
                            </h1>
                        </div>
                    </div>
                    <div className="glass-effect rounded-2xl p-6 text-center">
                        <p className="text-slate-400">Squad Members</p>
                        <p className="text-5xl font-bold"><span className={squadSize > maxSquadSize ? 'text-red-400' : 'text-indigo-300'}>{squadSize}</span> / {maxSquadSize}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="glass-effect rounded-2xl p-6">
                            <h2 className="text-xl font-bold mb-4">Practice Squad ({squadSize})</h2>
                            <div className="space-y-2">
                                {players.filter(p => p.onSquad).map(p => (
                                    <div key={p.id} className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                                        <p>{p.name} <span className="text-slate-400 text-sm">({p.pos} / {p.ovr})</span></p>
                                        <Button size="sm" variant="destructive" onClick={() => toggleSquadStatus(p.id)}><Minus className="w-4 h-4" /></Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="glass-effect rounded-2xl p-6">
                            <h2 className="text-xl font-bold mb-4">Eligible Players</h2>
                            <div className="space-y-2">
                                {players.filter(p => !p.onSquad).map(p => (
                                    <div key={p.id} className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                                        <p>{p.name} <span className="text-slate-400 text-sm">({p.pos} / {p.ovr})</span></p>
                                        <Button size="sm" variant="secondary" onClick={() => toggleSquadStatus(p.id)}><Plus className="w-4 h-4" /></Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default PracticeSquadPage;
  