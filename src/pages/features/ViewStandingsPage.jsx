
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Trophy } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

    const afcStandings = {
      'East': [
        { team: 'Buffalo Bills', w: 2, l: 0, t: 0 },
        { team: 'Miami Dolphins', w: 1, l: 1, t: 0 },
        { team: 'New York Jets', w: 1, l: 1, t: 0 },
        { team: 'New England Patriots', w: 0, l: 2, t: 0 },
      ],
      'West': [
        { team: 'Las Vegas Raiders', w: 2, l: 0, t: 0 },
        { team: 'Kansas City Chiefs', w: 1, l: 1, t: 0 },
        { team: 'Denver Broncos', w: 1, l: 1, t: 0 },
        { team: 'Los Angeles Chargers', w: 0, l: 2, t: 0 },
      ],
      'North': [
        { team: 'Baltimore Ravens', w: 2, l: 0, t: 0 },
        { team: 'Cincinnati Bengals', w: 1, l: 1, t: 0 },
        { team: 'Pittsburgh Steelers', w: 1, l: 1, t: 0 },
        { team: 'Cleveland Browns', w: 0, l: 2, t: 0 },
      ],
      'South': [
        { team: 'Jacksonville Jaguars', w: 2, l: 0, t: 0 },
        { team: 'Indianapolis Colts', w: 1, l: 1, t: 0 },
        { team: 'Tennessee Titans', w: 1, l: 1, t: 0 },
        { team: 'Houston Texans', w: 0, l: 2, t: 0 },
      ]
    };

    const nfcStandings = {
        'East': [
            { team: 'Dallas Cowboys', w: 2, l: 0, t: 0 },
            { team: 'Philadelphia Eagles', w: 2, l: 0, t: 0 },
            { team: 'Washington Commanders', w: 1, l: 1, t: 0 },
            { team: 'New York Giants', w: 0, l: 2, t: 0 },
        ],
        'West': [
            { team: 'San Francisco 49ers', w: 2, l: 0, t: 0 },
            { team: 'Seattle Seahawks', w: 1, l: 1, t: 0 },
            { team: 'Los Angeles Rams', w: 1, l: 1, t: 0 },
            { team: 'Arizona Cardinals', w: 0, l: 2, t: 0 },
        ],
        'North': [
            { team: 'Detroit Lions', w: 2, l: 0, t: 0 },
            { team: 'Green Bay Packers', w: 1, l: 1, t: 0 },
            { team: 'Minnesota Vikings', w: 0, l: 2, t: 0 },
            { team: 'Chicago Bears', w: 0, l: 2, t: 0 },
        ],
        'South': [
            { team: 'Atlanta Falcons', w: 2, l: 0, t: 0 },
            { team: 'New Orleans Saints', w: 2, l: 0, t: 0 },
            { team: 'Tampa Bay Buccaneers', w: 1, l: 1, t: 0 },
            { team: 'Carolina Panthers', w: 0, l: 2, t: 0 },
        ]
    };

    const StandingsTable = ({ title, teams }) => (
        <div className="glass-effect rounded-2xl p-4">
            <h3 className="text-xl font-bold mb-3 text-cyan-300">{title}</h3>
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-white/10">
                        <th className="text-left py-2 font-semibold">Team</th>
                        <th className="text-center py-2 font-semibold">W</th>
                        <th className="text-center py-2 font-semibold">L</th>
                        <th className="text-center py-2 font-semibold">T</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((team, index) => (
                        <tr key={index} className={`${team.team === 'Las Vegas Raiders' ? 'bg-cyan-500/10' : ''}`}>
                            <td className="py-2 font-medium">{team.team}</td>
                            <td className="text-center py-2">{team.w}</td>
                            <td className="text-center py-2">{team.l}</td>
                            <td className="text-center py-2">{team.t}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const ViewStandingsPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>League Standings - NFL GM Simulator</title>
                    <meta name="description" content="View the current standings for all teams in the league." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                     <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Season Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Trophy className="w-10 h-10 text-cyan-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                League Standings
                            </h1>
                        </div>
                    </div>

                    <Tabs defaultValue="afc" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="afc">AFC</TabsTrigger>
                            <TabsTrigger value="nfc">NFC</TabsTrigger>
                        </TabsList>
                        <TabsContent value="afc" className="mt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {Object.entries(afcStandings).map(([division, teams]) => (
                                    <StandingsTable key={division} title={`AFC ${division}`} teams={teams} />
                                ))}
                            </div>
                        </TabsContent>
                        <TabsContent value="nfc" className="mt-6">
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {Object.entries(nfcStandings).map(([division, teams]) => (
                                    <StandingsTable key={division} title={`NFC ${division}`} teams={teams} />
                                ))}
                            </div>
                        </TabsContent>
                    </Tabs>
                </motion.div>
            </>
        );
    };

    export default ViewStandingsPage;
  