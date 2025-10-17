
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, ShieldCheck, PieChart } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const TendencyCard = ({ title, value, description }) => (
        <div className="glass-effect p-6 rounded-2xl text-center flex flex-col items-center">
            <p className="text-4xl font-bold text-red-400">{value}</p>
            <p className="mt-2 font-semibold text-slate-200">{title}</p>
            <p className="mt-1 text-sm text-slate-400">{description}</p>
        </div>
    );

    const OpponentTendenciesPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Opponent Tendencies - NFL GM Simulator</title>
                    <meta name="description" content="Analyze your next opponent's tendencies." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Scouting Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <ShieldCheck className="w-10 h-10 text-red-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                                Opponent Tendencies
                            </h1>
                        </div>
                        <p className="mt-2 text-lg text-slate-300">Next Opponent: <span className="font-bold text-white">Kansas City Chiefs</span></p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <TendencyCard title="Run/Pass Ratio" value="42/58" description="Slightly pass-heavy offense" />
                        <TendencyCard title="Blitz Frequency" value="35%" description="Aggressive on defense" />
                        <TendencyCard title="3rd Down Conv %" value="48%" description="Elite on crucial downs" />
                        <TendencyCard title="Red Zone TD %" value="65%" description="Very efficient near goal line" />
                    </div>

                    <div className="glass-effect rounded-2xl p-6">
                      <h2 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-2"><PieChart className="text-red-400"/>Play Call Breakdown (1st Down)</h2>
                      <div className="flex items-center gap-4">
                        <div className="w-1/2">
                          <p className="text-lg font-semibold text-slate-300">Run Plays: 45%</p>
                           <div className="w-full bg-slate-700 rounded-full h-4 mt-1"><div className="bg-red-400 h-4 rounded-full" style={{width: '45%'}}></div></div>
                        </div>
                        <div className="w-1/2">
                          <p className="text-lg font-semibold text-slate-300">Pass Plays: 55%</p>
                           <div className="w-full bg-slate-700 rounded-full h-4 mt-1"><div className="bg-cyan-400 h-4 rounded-full" style={{width: '55%'}}></div></div>
                        </div>
                      </div>
                    </div>

                </motion.div>
            </>
        );
    };

    export default OpponentTendenciesPage;
  