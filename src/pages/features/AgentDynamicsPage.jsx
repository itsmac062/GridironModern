
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, UserCheck, Scale, BrainCircuit } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const agents = [
        { name: 'Drew Rosenhaus', style: 'Aggressive', priority: 'Max Money', relationship: 65 },
        { name: 'Tom Condon', style: 'Patient', priority: 'Team Prestige', relationship: 85 },
        { name: 'David Mulugheta', style: 'Strategic', priority: 'Guarantees', relationship: 72 },
        { name: 'Nicole Lynn', style: 'Player-focused', priority: 'Squad Role', relationship: 90 },
    ];

    const AgentDynamicsPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Agent Dynamics - NFL GM Simulator</title>
                    <meta name="description" content="Manage relationships and understand the personalities of player agents." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Free Agency Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <UserCheck className="w-10 h-10 text-indigo-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Agent Dynamics
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {agents.map((agent, index) => (
                            <motion.div
                                key={agent.name}
                                className="glass-effect rounded-2xl p-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h2 className="text-xl font-bold text-slate-100">{agent.name}</h2>
                                <div className="mt-4 space-y-3">
                                    <div className="flex items-center gap-3 text-sm">
                                        <BrainCircuit className="w-5 h-5 text-indigo-300" />
                                        <span className="text-slate-400">Style:</span>
                                        <span className="font-semibold text-slate-200">{agent.style}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <Scale className="w-5 h-5 text-indigo-300" />
                                        <span className="text-slate-400">Priority:</span>
                                        <span className="font-semibold text-slate-200">{agent.priority}</span>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <p className="text-sm text-slate-400 mb-1">Relationship</p>
                                    <div className="w-full bg-slate-700 rounded-full h-2.5">
                                        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full" style={{ width: `${agent.relationship}%` }}></div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default AgentDynamicsPage;
  