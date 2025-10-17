
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, TrendingUp, DollarSign } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const trends = [
        { pos: 'QB', avgSalary: 38.5, change: 5.2, tier: 'Elite' },
        { pos: 'EDGE', avgSalary: 24.1, change: 3.1, tier: 'Elite' },
        { pos: 'WR', avgSalary: 22.8, change: 4.5, tier: 'Elite' },
        { pos: 'CB', avgSalary: 18.2, change: 2.0, tier: 'Elite' },
        { pos: 'LT', avgSalary: 20.5, change: 1.8, tier: 'Elite' },
        { pos: 'RB', avgSalary: 8.5, change: -1.2, tier: 'Veteran' },
    ];

    const MarketTrendsPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Market Trends - NFL GM Simulator</title>
                    <meta name="description" content="Analyze salary trends across the league by position." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Free Agency Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <TrendingUp className="w-10 h-10 text-yellow-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-amber-400 bg-clip-text text-transparent">
                                Market Trends
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/5">
                                    <tr>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Position</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400">Tier</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Avg Salary (APY)</th>
                                        <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">YOY Change</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {trends.map((trend, index) => (
                                        <motion.tr
                                            key={trend.pos}
                                            className="border-t border-white/10"
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <td className="p-4 font-bold text-yellow-300 text-lg">{trend.pos}</td>
                                            <td className="p-4 text-slate-300">{trend.tier}</td>
                                            <td className="p-4 text-slate-100 font-mono font-semibold text-right">${trend.avgSalary}M</td>
                                            <td className={`p-4 font-mono font-semibold text-right ${trend.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                                {trend.change > 0 ? '+' : ''}{trend.change}%
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default MarketTrendsPage;
  