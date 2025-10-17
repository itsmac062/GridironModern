
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, RefreshCw, Mail } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const tradeBlockPlayers = [
        { name: 'Tee Higgins', team: 'Bengals', pos: 'WR', ovr: 87, value: 'High' },
        { name: 'Brian Burns', team: 'Panthers', pos: 'EDGE', ovr: 88, value: 'Very High' },
        { name: 'Jerry Jeudy', team: 'Broncos', pos: 'WR', ovr: 83, value: 'Medium' },
        { name: 'Kyle Pitts', team: 'Falcons', pos: 'TE', ovr: 85, value: 'High' },
    ];

    const TradeBlockPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleInquire = (playerName) => {
            toast({
                title: `Inquiring about ${playerName}`,
                description: "Sending a trade proposal request... 🚀",
            });
        };

        return (
            <>
                <Helmet>
                    <title>Trade Block - NFL GM Simulator</title>
                    <meta name="description" content="Explore trade opportunities with other teams." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Free Agency Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <RefreshCw className="w-10 h-10 text-orange-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                                Trade Block
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {tradeBlockPlayers.map((player, index) => (
                            <motion.div
                                key={player.name}
                                className="glass-effect rounded-2xl p-6 flex flex-col justify-between"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h2 className="text-xl font-bold text-slate-100">{player.name}</h2>
                                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                            player.value.includes('High') ? 'bg-red-500/20 text-red-300' : 'bg-yellow-500/20 text-yellow-300'
                                        }`}>
                                            {player.value} Value
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-sm">{`${player.pos} | ${player.team} | ${player.ovr} OVR`}</p>
                                </div>
                                <Button onClick={() => handleInquire(player.name)} className="w-full mt-6 bg-orange-500/20 hover:bg-orange-500/40 text-orange-300">
                                    <Mail className="w-4 h-4 mr-2" />
                                    Inquire
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default TradeBlockPage;
  