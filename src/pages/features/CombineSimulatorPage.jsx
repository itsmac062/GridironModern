
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Gamepad2, BrainCircuit, Mic } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const CombineSimulatorPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleAction = (title) => {
            toast({
                title: 'This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀',
            });
        };

        return (
            <>
                <Helmet>
                    <title>Combine Simulator - NFL GM Simulator</title>
                    <meta name="description" content="Run private workouts and interviews with top prospects before the draft." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Draft Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Gamepad2 className="w-10 h-10 text-green-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Combine Simulator
                            </h1>
                        </div>
                    </div>

                    <p className="text-slate-400 max-w-2xl">
                        The Combine is over, but your evaluation isn't. Bring in prospects for private workouts, Wonderlic tests, and intense interviews to get a better read on your top targets.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="glass-effect rounded-2xl p-6 text-center cursor-pointer"
                            onClick={() => handleAction('Private Workouts')}
                        >
                            <BrainCircuit className="w-12 h-12 mx-auto text-green-300" />
                            <h2 className="text-xl font-bold mt-4">Private Workouts</h2>
                            <p className="text-sm text-slate-400 mt-2">Put prospects through custom drills to test their skills.</p>
                        </motion.div>
                         <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="glass-effect rounded-2xl p-6 text-center cursor-pointer"
                            onClick={() => handleAction('Prospect Interviews')}
                        >
                            <Mic className="w-12 h-12 mx-auto text-green-300" />
                            <h2 className="text-xl font-bold mt-4">Prospect Interviews</h2>
                            <p className="text-sm text-slate-400 mt-2">Gauge personality, football IQ, and leadership potential.</p>
                        </motion.div>
                         <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="glass-effect rounded-2xl p-6 text-center cursor-pointer"
                            onClick={() => handleAction('Mock Drafts')}
                        >
                            <Gamepad2 className="w-12 h-12 mx-auto text-green-300" />
                            <h2 className="text-xl font-bold mt-4">Run Mock Drafts</h2>
                            <p className="text-sm text-slate-400 mt-2">Simulate draft scenarios to prepare for anything.</p>
                        </motion.div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default CombineSimulatorPage;
  