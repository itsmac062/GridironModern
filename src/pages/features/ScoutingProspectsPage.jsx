
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Search, Star } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const prospects = [
      { name: 'Caleb Williams', pos: 'QB', school: 'USC', grade: '9.5', notes: 'Generational talent. Elite arm and mobility.' },
      { name: 'Marvin Harrison Jr.', pos: 'WR', school: 'Ohio State', grade: '9.3', notes: 'Polished, complete receiver. Day 1 starter.' },
      { name: 'Dallas Turner', pos: 'EDGE', school: 'Alabama', grade: '9.0', notes: 'Explosive pass rusher with high ceiling.' },
      { name: 'Brock Bowers', pos: 'TE', school: 'Georgia', grade: '8.8', notes: 'Mismatch nightmare. Can line up anywhere.' },
      { name: 'Kool-Aid McKinstry', pos: 'CB', school: 'Alabama', grade: '8.7', notes: 'Physical corner with great instincts.' },
    ];
    
    const ScoutingProspectsPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Scouting Prospects - NFL GM Simulator</title>
                    <meta name="description" content="Review scouting reports for upcoming draft prospects." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Scouting Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Search className="w-10 h-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Scouting Prospects
                            </h1>
                        </div>
                    </div>

                    <div className="space-y-4">
                      {prospects.map((prospect, index) => (
                        <motion.div
                          key={prospect.name}
                          className="glass-effect rounded-2xl p-4 flex items-center justify-between"
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="flex items-center gap-4">
                            <div className="text-center w-16">
                              <p className="text-2xl font-bold text-purple-300">{prospect.grade}</p>
                              <p className="text-xs text-slate-400">Grade</p>
                            </div>
                            <div>
                              <p className="text-lg font-bold text-slate-100">{prospect.name} <span className="font-normal text-slate-400 text-sm">{prospect.pos} - {prospect.school}</span></p>
                              <p className="text-sm text-slate-300">{prospect.notes}</p>
                            </div>
                          </div>
                          <Button variant="ghost"><Star className="w-5 h-5 text-slate-500 hover:text-yellow-400 transition-colors"/></Button>
                        </motion.div>
                      ))}
                    </div>

                </motion.div>
            </>
        );
    };

    export default ScoutingProspectsPage;
  