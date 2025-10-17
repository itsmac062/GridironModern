import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const risks = [
    { name: 'Davante Adams', age: 32, type: 'Age/Decline', riskLevel: 'Medium', details: 'Large cap hit for an aging receiver. A decline in production could make this contract an issue.' },
    { name: 'Maxx Crosby', age: 28, type: 'Performance', riskLevel: 'Low', details: 'Elite player in his prime. Contract is large but justified by production.' },
    { name: 'Christian Wilkins', age: 29, type: 'New Contract', riskLevel: 'Medium', details: 'Massive new contract. Must maintain high level of play to justify the investment.' },
    { name: 'Kolton Miller', age: 30, type: 'Injury History', riskLevel: 'High', details: 'History of shoulder injuries. Further issues could lead to significant dead cap if cut.' },
];

const getRiskColor = (level) => {
    if (level === 'High') return 'bg-red-500/20 text-red-300 border-red-500/30';
    if (level === 'Medium') return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
    return 'bg-green-500/20 text-green-300 border-green-500/30';
};

const FinancialRiskPage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Financial Risk - NFL GM Simulator</title>
                <meta name="description" content="Analyze and model long-term financial risks for your team." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Finances Hub
                    </Button>
                    <div className="flex items-center gap-4">
                        <AlertTriangle className="w-10 h-10 text-red-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                            Financial Risk Analysis
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {risks.map((risk, index) => (
                        <motion.div
                            key={risk.name}
                            className={`glass-effect rounded-2xl p-6 border ${getRiskColor(risk.riskLevel)}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + index * 0.1 }}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <p className="font-bold text-xl text-slate-100">{risk.name}</p>
                                    <p className="text-sm text-slate-400">Age: {risk.age} | Type: {risk.type}</p>
                                </div>
                                <span className={`font-bold text-sm px-3 py-1 rounded-full ${getRiskColor(risk.riskLevel).replace('border-transparent', '')}`}>
                                    {risk.riskLevel} Risk
                                </span>
                            </div>
                            <p className="text-slate-300">{risk.details}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="glass-effect rounded-2xl p-6 text-center">
                    <ShieldCheck className="w-12 h-12 text-green-400 mx-auto mb-3" />
                    <h2 className="text-2xl font-bold mb-2">Overall Risk Profile: Low</h2>
                    <p className="text-slate-400 max-w-xl mx-auto">Your team currently has a healthy cap situation with manageable long-term risks. Continue monitoring aging player contracts.</p>
                </div>
            </motion.div>
        </>
    );
};

export default FinancialRiskPage;