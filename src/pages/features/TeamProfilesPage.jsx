
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Users, DollarSign, Shield } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const teams = [
        { name: 'Kansas City Chiefs', ovr: 92, offense: 95, defense: 88, cap: '$15.2M' },
        { name: 'Philadelphia Eagles', ovr: 91, offense: 93, defense: 89, cap: '$22.1M' },
        { name: 'San Francisco 49ers', ovr: 90, offense: 91, defense: 90, cap: '$8.5M' },
        { name: 'Buffalo Bills', ovr: 89, offense: 92, defense: 86, cap: '$5.3M' },
        { name: 'Cincinnati Bengals', ovr: 88, offense: 90, defense: 85, cap: '$35.8M' },
        { name: 'Dallas Cowboys', ovr: 88, offense: 87, defense: 89, cap: '$12.4M' },
    ];

    const TeamProfilesPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleViewTeam = () => {
             toast({
                title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
             });
        }

        return (
            <>
                <Helmet>
                    <title>Team Profiles - NFL GM Simulator</title>
                    <meta name="description" content="Browse and analyze every team in the league." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Scouting Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Users className="w-10 h-10 text-blue-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                Team Profiles
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {teams.map((team, index) => (
                            <motion.div
                                key={team.name}
                                className="glass-effect rounded-2xl p-6 flex flex-col justify-between"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <div>
                                    <h2 className="text-xl font-bold text-slate-100">{team.name}</h2>
                                    <div className="mt-4 space-y-3">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400">Overall Rating</span>
                                            <span className="font-bold text-lg text-yellow-400">{team.ovr}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400">Offense / Defense</span>
                                            <span className="font-semibold text-slate-200">{team.offense} / {team.defense}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400 flex items-center gap-2"><DollarSign className="w-4 h-4"/> Cap Space</span>
                                            <span className="font-semibold text-green-400">{team.cap}</span>
                                        </div>
                                    </div>
                                </div>
                                <Button onClick={handleViewTeam} className="w-full mt-6 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300">View Full Profile</Button>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default TeamProfilesPage;
  