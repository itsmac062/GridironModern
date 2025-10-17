
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { Play, Pause, FastForward, Repeat, BarChart2, Shield, User, Clock } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useToast } from '@/components/ui/use-toast';

    const GameSimulatorPage = () => {
        const { toast } = useToast();

        const handleActionClick = () => {
            toast({
                title: "🚧 Feature Coming Soon!",
                description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
                duration: 3000,
            });
        };

        const playLog = [
            { time: '14:55', text: 'KC receives the kickoff. Touchback.', team: 'none' },
            { time: '14:55', text: '1st & 10 at KC 25. P. Mahomes pass short right to T. Kelce for 12 yards.', team: 'kc' },
            { time: '14:10', text: '1st & 10 at KC 37. I. Pacheco run up the middle for 4 yards.', team: 'kc' },
            { time: '13:30', text: '2nd & 6 at KC 41. P. Mahomes sacked by C. Jones for -7 yards.', team: 'lv' },
        ];

        return (
            <>
                <Helmet>
                    <title>Game Simulator - NFL GM Simulator</title>
                    <meta name="description" content="Watch the game unfold in real-time with live play-by-play, stats, and tactical controls." />
                </Helmet>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <div className="glass-effect rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <Shield className="w-12 h-12 text-blue-400" />
                            <div>
                                <p className="text-slate-400 text-sm">HOME</p>
                                <p className="text-2xl font-bold">RAIDERS</p>
                            </div>
                            <p className="text-5xl font-black">24</p>
                        </div>
                        <div className="text-center">
                            <p className="text-lg font-bold">1st QTR</p>
                            <p className="text-3xl font-bold">12:45</p>
                            <p className="text-sm text-slate-400">2nd & 10</p>
                        </div>
                        <div className="flex items-center gap-4 text-right">
                             <p className="text-5xl font-black">21</p>
                            <div>
                                <p className="text-slate-400 text-sm">AWAY</p>
                                <p className="text-2xl font-bold">CHIEFS</p>
                            </div>
                            <Shield className="w-12 h-12 text-red-400" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-2xl font-bold mb-4">Play-by-Play</h2>
                                <div className="space-y-3 h-[400px] overflow-y-auto pr-2">
                                    {playLog.map((play, i) => (
                                        <motion.div key={i} initial={{opacity:0, x:-10}} animate={{opacity:1, x:0, transition:{delay:i*0.1}}} className="flex items-start gap-3 text-sm">
                                            <p className="font-mono text-slate-500 w-16 flex-shrink-0">{play.time}</p>
                                            <p className="flex-1">{play.text}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                            <div className="glass-effect rounded-2xl p-6 flex items-center justify-center gap-4">
                                <Button variant="outline" size="lg" className="bg-transparent" onClick={handleActionClick}><Repeat className="w-6 h-6" /></Button>
                                <Button variant="outline" size="lg" className="bg-transparent" onClick={handleActionClick}><Pause className="w-6 h-6" /></Button>
                                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 scale-110" onClick={handleActionClick}><Play className="w-6 h-6" /></Button>
                                <Button variant="outline" size="lg" className="bg-transparent" onClick={handleActionClick}><FastForward className="w-6 h-6" /></Button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-2xl font-bold mb-4">Drive Summary</h2>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span className="text-slate-400">Plays</span><span>3</span></div>
                                    <div className="flex justify-between"><span className="text-slate-400">Yards Gained</span><span className="text-green-400">9 YDS</span></div>
                                    <div className="flex justify-between"><span className="text-slate-400">Time of Possession</span><span>0:45</span></div>
                                </div>
                            </div>
                             <div className="glass-effect rounded-2xl p-6">
                                <h2 className="text-2xl font-bold mb-4">Live Playcalling</h2>
                                <div className="grid grid-cols-2 gap-2">
                                   <Button className="w-full" onClick={handleActionClick}>Inside Run</Button>
                                   <Button className="w-full" onClick={handleActionClick}>Outside Run</Button>
                                   <Button className="w-full" onClick={handleActionClick}>Short Pass</Button>
                                   <Button className="w-full" onClick={handleActionClick}>Deep Pass</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default GameSimulatorPage;
  