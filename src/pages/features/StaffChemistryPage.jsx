
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Users2, Link2 } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const chemistryLinks = [
        { from: 'Andy Reid (HC)', to: 'Steve Spagnuolo (DC)', strength: 95, desc: 'Excellent long-term partnership.' },
        { from: 'Andy Reid (HC)', to: 'Matt Nagy (OC)', strength: 88, desc: 'Strong offensive synergy.' },
        { from: 'Steve Spagnuolo (DC)', to: 'Dave Merritt (DB)', strength: 92, desc: 'Aligned defensive philosophy.' },
        { from: 'Matt Nagy (OC)', to: 'Joe Bleymaier (QB)', strength: 85, desc: 'Good QB development chemistry.' },
    ];

    const StaffChemistryPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Staff Chemistry - NFL GM Simulator</title>
                    <meta name="description" content="Analyze the cohesion and chemistry of your coaching staff." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Resigning Period
                        </Button>
                        <div className="flex items-center gap-4">
                            <Users2 className="w-10 h-10 text-indigo-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Staff Chemistry
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-slate-100">Coaching Cohesion</h2>
                            <div className="text-right">
                                <p className="text-sm text-slate-400">Overall Chemistry</p>
                                <p className="text-3xl font-bold text-indigo-300">92%</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {chemistryLinks.map((link, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-white/5 p-4 rounded-lg"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm font-semibold">
                                            <span className="text-slate-200">{link.from}</span>
                                            <Link2 className="w-4 h-4 text-indigo-400" />
                                            <span className="text-slate-200">{link.to}</span>
                                        </div>
                                        <span className="font-bold text-lg text-indigo-300">{link.strength}%</span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">{link.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default StaffChemistryPage;
  