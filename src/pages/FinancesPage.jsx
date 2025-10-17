
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import WidgetCard from '@/components/WidgetCard';
import { DollarSign, FileText, TrendingUp, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FinancesPage = () => {
    const navigate = useNavigate();

    const widgets = [
        { title: 'Salary Cap Central', id: 'salary-cap-central', icon: DollarSign, color: 'from-green-500 to-emerald-500', description: 'A complete overview of your cap situation.', stats: '$45.2M Space' },
        { title: 'Player Contracts', id: 'player-contracts', icon: FileText, color: 'from-blue-500 to-cyan-500', description: 'View all active player contracts and salaries.', stats: '53 Contracts' },
        { title: 'Cap Projections', id: 'cap-projections', icon: TrendingUp, color: 'from-purple-500 to-pink-500', description: 'Forecast future cap health and flexibility.', stats: 'View Future' },
        { title: 'Financial Risk', id: 'financial-risk', icon: AlertTriangle, color: 'from-red-500 to-orange-500', description: 'Model long-term cap penalties and risks.', stats: 'Low Risk' },
    ];

    return (
        <>
            <Helmet>
                <title>Finances Hub - NFL GM Simulator</title>
                <meta name="description" content="Manage your team's salary cap, contracts, and long-term financial health." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                    Team Finances Hub
                </h1>
                <p className="text-slate-400 max-w-2xl">Championships are built on smart financial decisions. Manage your salary cap, structure contracts, and plan for the future to maintain flexibility and competitiveness.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {widgets.map((widget, index) => (
                        <WidgetCard key={widget.title} {...widget} index={index} onClick={() => navigate(`/feature/${widget.id}`)} />
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default FinancesPage;
  