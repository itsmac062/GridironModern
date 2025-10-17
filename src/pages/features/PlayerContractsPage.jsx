import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const contracts = [
    { name: 'Davante Adams', pos: 'WR', age: 32, totalValue: 140, years: '3/5', salary2025: 25.3 },
    { name: 'Maxx Crosby', pos: 'DE', age: 28, totalValue: 98.9, years: '2/4', salary2025: 21.5 },
    { name: 'Christian Wilkins', pos: 'DT', age: 29, totalValue: 110, years: '1/4', salary2025: 20.1 },
    { name: 'Aidan O\'Connell', pos: 'QB', age: 27, totalValue: 80, years: '1/4', salary2025: 18.5 },
    { name: 'Zamir White', pos: 'HB', age: 26, totalValue: 2.1, years: '3/4', salary2025: 0.9 },
    { name: 'Michael Mayer', pos: 'TE', age: 24, totalValue: 5.4, years: '2/4', salary2025: 1.3 },
    { name: 'Robert Spillane', pos: 'LB', age: 30, totalValue: 7, years: '2/2', salary2025: 3.5 },
];

const PlayerContractsPage = () => {
    const navigate = useNavigate();
    const [sortConfig, setSortConfig] = React.useState({ key: 'salary2025', direction: 'desc' });

    const sortedContracts = React.useMemo(() => {
        let sortableItems = [...contracts];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [sortConfig]);

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (key) => {
        if (sortConfig.key !== key) return null;
        if (sortConfig.direction === 'asc') return <ChevronUp className="w-4 h-4" />;
        return <ChevronDown className="w-4 h-4" />;
    };
    
    const headers = [
        { key: 'name', label: 'Player' },
        { key: 'pos', label: 'POS' },
        { key: 'age', label: 'Age' },
        { key: 'totalValue', label: 'Total Value ($M)' },
        { key: 'years', label: 'Years (Rem/Total)' },
        { key: 'salary2025', label: '2025 Salary ($M)' },
    ];

    return (
        <>
            <Helmet>
                <title>Player Contracts - NFL GM Simulator</title>
                <meta name="description" content="View all active player contracts on your team." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Finances Hub
                    </Button>
                    <div className="flex items-center gap-4">
                        <FileText className="w-10 h-10 text-blue-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            Player Contracts
                        </h1>
                    </div>
                </div>

                <div className="glass-effect rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    {headers.map(header => (
                                        <th key={header.key} className="p-4 uppercase text-sm font-semibold text-slate-400 cursor-pointer" onClick={() => requestSort(header.key)}>
                                            <div className="flex items-center gap-1">
                                                {header.label} {getSortIcon(header.key)}
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {sortedContracts.map((player, index) => (
                                    <motion.tr
                                        key={player.name}
                                        className="border-t border-white/10 hover:bg-white/5"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                    >
                                        <td className="p-4 font-semibold">{player.name}</td>
                                        <td className="p-4 text-slate-300">{player.pos}</td>
                                        <td className="p-4 text-slate-300">{player.age}</td>
                                        <td className="p-4 text-slate-300 font-mono">{player.totalValue.toFixed(1)}</td>
                                        <td className="p-4 text-slate-300">{player.years}</td>
                                        <td className="p-4 text-green-300 font-mono font-semibold">${player.salary2025.toFixed(1)}M</td>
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

export default PlayerContractsPage;