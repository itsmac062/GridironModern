
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Briefcase, FileSignature, DollarSign } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const rookieContracts = [
      { round: 1, pick: 13, name: 'Brock Bowers', capHit: '$4.8M' },
      { round: 2, pick: 44, name: 'Cooper DeJean', capHit: '$1.5M' },
      { round: 3, pick: 77, name: 'Braden Fiske', capHit: '$985K' },
    ];
    const totalRookieCap = 4.8 + 1.5 + 0.985;
    const availableCap = 45.2;

    const RookieSalaryPoolPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Rookie Salary Pool - NFL GM Simulator</title>
                    <meta name="description" content="Manage your salary cap space for signing your new rookie class." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                     <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Draft Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Briefcase className="w-10 h-10 text-indigo-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Rookie Salary Pool
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="glass-effect rounded-2xl p-6 text-center">
                            <p className="text-slate-400">Total Rookie Cap Hit</p>
                            <p className="text-5xl font-bold text-red-400 my-2">${totalRookieCap.toFixed(3)}M</p>
                            <p className="text-sm text-slate-500">for {rookieContracts.length} rookies</p>
                        </div>
                        <div className="glass-effect rounded-2xl p-6 text-center">
                            <p className="text-slate-400">Remaining Cap Space</p>
                            <p className="text-5xl font-bold text-green-400 my-2">${(availableCap - totalRookieCap).toFixed(3)}M</p>
                             <p className="text-sm text-slate-500">after signing rookies</p>
                        </div>
                    </div>
                    
                    <div className="glass-effect rounded-2xl p-6">
                        <h2 className="text-xl font-bold text-slate-100 mb-4">Projected Contracts</h2>
                        <div className="space-y-3">
                            {rookieContracts.map((p, i) => (
                                <motion.div 
                                    key={i}
                                    className="flex justify-between items-center bg-white/5 p-4 rounded-lg"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                >
                                    <div>
                                        <p className="text-xs text-slate-400">R{p.round} P{p.pick}</p>
                                        <p className="font-semibold text-slate-200 text-lg">{p.name}</p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-slate-400 text-sm">Est. Cap Hit</p>
                                      <p className="font-bold text-lg text-indigo-300">{p.capHit}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default RookieSalaryPoolPage;
  