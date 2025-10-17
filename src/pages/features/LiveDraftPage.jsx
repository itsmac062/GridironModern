
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Clock, Users, ChevronsRight, BarChart } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const draftPicks = [
      { pick: 1, team: 'Bears', player: 'Caleb Williams', pos: 'QB' },
      { pick: 2, team: 'Commanders', player: 'Jayden Daniels', pos: 'QB' },
      { pick: 3, team: 'Patriots', player: 'Drake Maye', pos: 'QB' },
      { pick: 4, team: 'Cardinals', player: 'Marvin Harrison Jr.', pos: 'WR' },
      { pick: 5, team: 'Chargers', player: 'Joe Alt', pos: 'OT' },
      { pick: 6, team: 'Giants', player: 'Malik Nabers', pos: 'WR' },
      { pick: 7, team: 'Titans', player: 'JC Latham', pos: 'OT' },
      { pick: 8, team: 'Falcons', player: 'Michael Penix Jr.', pos: 'QB' },
      { pick: 9, team: 'Bears', player: 'Rome Odunze', pos: 'WR' },
      { pick: 10, team: 'Jets', player: 'Olu Fashanu', pos: 'OT' },
      { pick: 11, team: 'Vikings', player: 'J.J. McCarthy', pos: 'QB' },
      { pick: 12, team: 'Broncos', player: 'Bo Nix', pos: 'QB' },
    ];

    const bestAvailable = [
      { name: 'Brock Bowers', pos: 'TE', ovr: 88 },
      { name: 'Dallas Turner', pos: 'EDGE', ovr: 85 },
      { name: 'Laiatu Latu', pos: 'EDGE', ovr: 84 },
      { name: 'Quinyon Mitchell', pos: 'CB', ovr: 83 },
    ];

    const LiveDraftPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleMakePick = (player) => {
            toast({
                title: "Pick Is In!",
                description: `With the 13th pick, you have selected ${player.name}, ${player.pos}!`,
            });
        };
        
        const handleTrade = () => {
            toast({
                title: 'This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀',
            });
        };

        return (
            <>
                <Helmet>
                    <title>Live NFL Draft - NFL GM Simulator</title>
                    <meta name="description" content="You are on the clock! Make your pick and shape the future of your franchise." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Draft Hub
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <motion.div initial={{opacity: 0, x: -20}} animate={{opacity: 1, x: 0}} transition={{delay: 0.1}} className="lg:col-span-2 space-y-6">
                            <div className="glass-effect rounded-2xl p-6">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-slate-400">Round 1, Pick 13</p>
                                        <h1 className="text-3xl font-bold text-transparent bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text">You Are On The Clock!</h1>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-400 flex items-center gap-2"><Clock className="w-4 h-4" /> Time Remaining</p>
                                        <p className="text-4xl font-mono font-bold text-red-400">04:32</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2"><Users /> Best Available</h2>
                                <div className="space-y-2">
                                    {bestAvailable.map(player => (
                                        <div key={player.name} className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                                            <div>
                                                <p className="font-semibold text-slate-200">{player.name}</p>
                                                <p className="text-sm text-slate-400">{player.pos}</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{player.ovr} OVR</span>
                                                <Button onClick={() => handleMakePick(player)} size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                                                    Draft Player
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 flex justify-end">
                                     <Button onClick={handleTrade} variant="secondary">
                                        Explore Trade Offers
                                     </Button>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div initial={{opacity: 0, x: 20}} animate={{opacity: 1, x: 0}} transition={{delay: 0.2}} className="glass-effect rounded-2xl p-6">
                            <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2"><BarChart /> Draft Tracker</h2>
                            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                                {draftPicks.map(p => (
                                    <div key={p.pick} className="flex items-center gap-3 text-sm">
                                        <span className="font-bold text-slate-400 w-6">{p.pick}.</span>
                                        <img alt={`${p.team} logo`} class="w-5 h-5" src="https://images.unsplash.com/photo-1689624291716-0fd576982b4a" />
                                        <div>
                                          <p className="font-semibold text-slate-200">{p.player}</p>
                                          <p className="text-xs text-slate-500">{p.pos}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default LiveDraftPage;
  