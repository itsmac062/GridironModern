
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, BarChart2, ChevronDown, ChevronUp } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
    import { useToast } from "@/components/ui/use-toast";

    const offensiveStats = [
        { id: 1, name: 'Aidan O\'Connell', pos: 'QB', stats: { 'CMP': 310, 'ATT': 502, 'YDS': 3850, 'TD': 25, 'INT': 11 } },
        { id: 2, name: 'Zamir White', pos: 'HB', stats: { 'CAR': 250, 'YDS': 1120, 'AVG': 4.5, 'TD': 9, 'REC': 35 } },
        { id: 3, name: 'Davante Adams', pos: 'WR', stats: { 'REC': 105, 'YDS': 1350, 'AVG': 12.9, 'TD': 11, 'TGT': 160 } },
        { id: 4, name: 'Jakobi Meyers', pos: 'WR', stats: { 'REC': 82, 'YDS': 910, 'AVG': 11.1, 'TD': 7, 'TGT': 121 } },
        { id: 5, name: 'Michael Mayer', pos: 'TE', stats: { 'REC': 65, 'YDS': 720, 'AVG': 11.1, 'TD': 5, 'TGT': 95 } },
    ];

    const defensiveStats = [
        { id: 11, name: 'Maxx Crosby', pos: 'DE', stats: { 'TKL': 68, 'SACK': 14.5, 'TFL': 22, 'FF': 4 } },
        { id: 12, name: 'Christian Wilkins', pos: 'DT', stats: { 'TKL': 75, 'SACK': 9.0, 'TFL': 15, 'FF': 2 } },
        { id: 14, name: 'Robert Spillane', pos: 'LB', stats: { 'TKL': 135, 'SACK': 3.5, 'INT': 3, 'PD': 8 } },
        { id: 15, name: 'Nate Hobbs', pos: 'CB', stats: { 'TKL': 95, 'INT': 4, 'PD': 15, 'TD': 1 } },
        { id: 17, name: 'Tre\'von Moehrig', pos: 'S', stats: { 'TKL': 88, 'INT': 5, 'PD': 11, 'FF': 1 } },
    ];
    
    const specialTeamsStats = [
        { id: 19, name: 'Daniel Carlson', pos: 'K', stats: { 'FGM': 32, 'FGA': 35, 'PCT': 91.4, 'LNG': 57, 'XPM': 45, 'XPA': 45 } },
        { id: 20, name: 'A.J. Cole', pos: 'P', stats: { 'PUNTS': 65, 'AVG': 48.2, 'NET': 44.1, 'IN20': 30, 'LNG': 68 } },
    ];

    const StatTable = ({ data, headers, defaultSort }) => {
        const [stats, setStats] = React.useState(data);
        const [sortConfig, setSortConfig] = React.useState({ key: defaultSort, direction: 'desc' });

        const sortedStats = React.useMemo(() => {
            let sortableItems = [...stats];
            if (sortConfig !== null) {
                sortableItems.sort((a, b) => {
                    const valA = a.stats[sortConfig.key] || 0;
                    const valB = b.stats[sortConfig.key] || 0;
                    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
                    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
                    return 0;
                });
            }
            return sortableItems;
        }, [stats, sortConfig]);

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

        return (
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-white/5">
                        <tr>
                            <th className="p-4 uppercase text-sm font-semibold text-slate-400">Player</th>
                            <th className="p-4 uppercase text-sm font-semibold text-slate-400">POS</th>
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
                        {sortedStats.map((player, index) => (
                            <motion.tr 
                                key={player.id} 
                                className="border-t border-white/10 hover:bg-white/5"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.03 }}
                            >
                                <td className="p-4 font-semibold">{player.name}</td>
                                <td className="p-4">{player.pos}</td>
                                {headers.map(header => (
                                    <td key={header.key} className="p-4 text-slate-300 font-mono">{player.stats[header.key]}</td>
                                ))}
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    const PlayerStatsPage = () => {
        const navigate = useNavigate();
        
        const offenseHeaders = [
            { key: 'CMP', label: 'CMP' }, { key: 'ATT', label: 'ATT' }, { key: 'YDS', label: 'YDS' }, { key: 'TD', label: 'TD' }, { key: 'INT', label: 'INT' }, { key: 'CAR', label: 'CAR' }, {key: 'REC', label: 'REC'}
        ];

        const defenseHeaders = [
            { key: 'TKL', label: 'TKL' }, { key: 'SACK', label: 'SACK' }, { key: 'TFL', label: 'TFL' }, { key: 'FF', label: 'FF' }, { key: 'INT', label: 'INT' }, { key: 'PD', label: 'PD' }
        ];

        const specialTeamsHeaders = [
            { key: 'FGM', label: 'FGM' }, { key: 'FGA', label: 'FGA' }, { key: 'PCT', label: 'PCT' }, { key: 'LNG', label: 'LNG' }, { key: 'PUNTS', label: 'Punts' }, { key: 'AVG', label: 'AVG' }
        ];


        return (
            <>
                <Helmet>
                    <title>Player Stats - NFL GM Simulator</title>
                    <meta name="description" content="View detailed season statistics for all players on your team." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Team Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <BarChart2 className="w-10 h-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                                Player Statistics
                            </h1>
                        </div>
                    </div>

                    <Tabs defaultValue="offense">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="offense">Offense</TabsTrigger>
                            <TabsTrigger value="defense">Defense</TabsTrigger>
                            <TabsTrigger value="special_teams">Special Teams</TabsTrigger>
                        </TabsList>
                        <TabsContent value="offense" className="glass-effect rounded-2xl overflow-hidden mt-4">
                             <StatTable data={offensiveStats} headers={offenseHeaders} defaultSort="YDS" />
                        </TabsContent>
                        <TabsContent value="defense" className="glass-effect rounded-2xl overflow-hidden mt-4">
                            <StatTable data={defensiveStats} headers={defenseHeaders} defaultSort="TKL" />
                        </TabsContent>
                        <TabsContent value="special_teams" className="glass-effect rounded-2xl overflow-hidden mt-4">
                           <StatTable data={specialTeamsStats} headers={specialTeamsHeaders} defaultSort="PCT" />
                        </TabsContent>
                    </Tabs>
                </motion.div>
            </>
        );
    };

    export default PlayerStatsPage;
  