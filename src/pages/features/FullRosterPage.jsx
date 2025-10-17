import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import { generateRandomName, generateRandomGrade } from '../../lib/players/nameGenerator';
import { POSITION_CONFIG } from '../../lib/players/positionConfig';

const FullRosterPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [roster, setRoster] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sortConfig, setSortConfig] = useState({ key: 'ovr', direction: 'desc' });

    // Generate players for all positions
    const generateRoster = () => {
        const generatedRoster = [];
        
        // Generate players for each position group
        Object.entries(POSITION_CONFIG).forEach(([category, positions]) => {
            positions.forEach(({ position, depth }) => {
                for (let i = 0; i < depth; i++) {
                    const name = generateRandomName();
                    const ovr = generateRandomGrade(60, 99);
                    const age = generateRandomGrade(20, 32);
                    
                    generatedRoster.push({
                        id: `${position}-${i}-${Date.now()}`,
                        pos: position,
                        name,
                        age,
                        ovr,
                        salary: `$${Math.round((ovr * 10000) + 50000).toLocaleString()}`,
                        years: Math.ceil(Math.random() * 4),
                        positionGroup: category
                    });
                }
            });
        });

        return generatedRoster;
    };

    // Initialize roster with generated players
    useEffect(() => {
        setRoster(generateRoster());
        setIsLoading(false);
    }, []);

    const handleRegenerate = () => {
        setIsLoading(true);
        setRoster(generateRoster());
        setIsLoading(false);
        toast({
            title: "🔄 Roster Regenerated",
            description: "A new set of players has been generated.",
            duration: 2000,
        });
    };

    const handleActionClick = () => {
        toast({
            title: "🚧 Feature Coming Soon!",
            description: "Detailed player actions are on the way! You can request this in your next prompt. 🚀",
            duration: 3000,
        });
    };
    
    const sortedRoster = React.useMemo(() => {
        let sortableItems = [...roster];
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
    }, [roster, sortConfig]);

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

    const tableHeaders = [
        { key: 'name', label: 'Player Name' },
        { key: 'pos', label: 'Position' },
        { key: 'age', label: 'Age' },
        { key: 'ovr', label: 'Overall' },
        { key: 'salary', label: 'Salary' },
        { key: 'years', label: 'Years' },
    ];
    
    return (
        <>
            <Helmet>
                <title>Full Roster - NFL GM Simulator</title>
                <meta name="description" content="View and manage your full team roster." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                 <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Team Hub
                    </Button>
                    <div className="flex items-center gap-4">
                        <Users className="w-10 h-10 text-purple-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                            Full Roster
                        </h1>
                    </div>
                </div>

                <div className="glass-effect rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5">
                                <tr>
                                    {tableHeaders.map(header => (
                                        <th key={header.key} className="p-4 uppercase text-sm font-semibold text-slate-400 cursor-pointer" onClick={() => requestSort(header.key)}>
                                            <div className="flex items-center gap-1">
                                                {header.label} {getSortIcon(header.key)}
                                            </div>
                                        </th>
                                    ))}
                                    <th className="p-4 uppercase text-sm font-semibold text-slate-400 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedRoster.map((player, index) => (
                                    <motion.tr 
                                        key={player.id} 
                                        className="border-t border-white/10 hover:bg-white/5"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.03 }}
                                    >
                                        <td className="p-4 font-semibold">{player.name}</td>
                                        <td className="p-4">{player.pos}</td>
                                        <td className="p-4">{player.age}</td>
                                        <td className="p-4">
                                            <span className="font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{player.ovr}</span>
                                        </td>
                                        <td className="p-4 text-slate-300">{player.salary}</td>
                                        <td className="p-4 text-slate-300">{player.years}</td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="sm" onClick={handleActionClick}>View</Button>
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

export default FullRosterPage;