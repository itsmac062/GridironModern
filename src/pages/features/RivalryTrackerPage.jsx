
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Trophy, Swords } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const rivalries = [
      { name: 'Raiders vs. Chiefs', allTime: '70-55-2 (Chiefs)', lastMeeting: 'Raiders 20-14' },
      { name: 'Packers vs. Bears', allTime: '107-95-6 (Packers)', lastMeeting: 'Packers 17-9' },
      { name: 'Cowboys vs. Eagles', allTime: '73-56 (Cowboys)', lastMeeting: 'Eagles 27-13' },
      { name: 'Steelers vs. Ravens', allTime: '35-25 (Steelers)', lastMeeting: 'Steelers 17-10' },
    ];
    
    const RivalryTrackerPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Rivalry Tracker - NFL GM Simulator</title>
                    <meta name="description" content="Track historic rivalries and head-to-head records." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Scouting Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Trophy className="w-10 h-10 text-rose-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                                Rivalry Tracker
                            </h1>
                        </div>
                    </div>

                    <div className="space-y-4">
                      {rivalries.map((rivalry, index) => (
                        <motion.div
                          key={rivalry.name}
                          className="glass-effect rounded-2xl p-6"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2"><Swords className="text-rose-400"/> {rivalry.name}</h2>
                            <span className="text-xs font-semibold bg-rose-500/20 text-rose-300 px-3 py-1 rounded-full">HEATED</span>
                          </div>
                          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-slate-400">All-Time Series:</p>
                              <p className="font-semibold text-slate-200">{rivalry.allTime}</p>
                            </div>
                            <div>
                              <p className="text-slate-400">Last Meeting:</p>
                              <p className="font-semibold text-slate-200">{rivalry.lastMeeting}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default RivalryTrackerPage;
  