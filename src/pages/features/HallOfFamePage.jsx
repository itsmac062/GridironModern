
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const inductees = [
    { name: 'Tom Brady', pos: 'QB', years: '2000-2022', bio: '7x Super Bowl champion, 5x Super Bowl MVP, 3x NFL MVP. Widely regarded as the greatest quarterback of all time.' },
    { name: 'Jerry Rice', pos: 'WR', years: '1985-2004', bio: 'The all-time leader in nearly every major receiving category. 3x Super Bowl champion and Super Bowl XXIII MVP.' },
    { name: 'Lawrence Taylor', pos: 'LB', years: '1981-1993', bio: 'Revolutionized the outside linebacker position. 2x Super Bowl champion and the last defensive player to win NFL MVP.' },
    { name: 'Jim Brown', pos: 'RB', years: '1957-1965', bio: 'Led the league in rushing in 8 of his 9 seasons. Retired at the peak of his career as the NFL\'s all-time leading rusher.' },
];

const HallOfFamePage = () => {
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>Hall of Fame - NFL GM Simulator</title>
                <meta name="description" content="Celebrate the legends of the game in the Hall of Fame." />
            </Helmet>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to League Overview
                    </Button>
                    <div className="flex items-center gap-4">
                        <Star className="w-10 h-10 text-purple-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Hall of Fame
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {inductees.map((player, index) => (
                        <motion.div
                            key={player.name}
                            className="glass-effect rounded-2xl p-6 flex flex-col items-center text-center border border-purple-400/20"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 + index * 0.1 }}
                        >
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-2 border-purple-400 mb-4">
                               <img class="w-20 h-20 rounded-full object-cover" alt={`${player.name} portrait`} src="https://images.unsplash.com/photo-1602901248846-e655ca3f53ce" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-100">{player.name}</h2>
                            <p className="text-purple-300 font-semibold">{player.pos} | {player.years}</p>
                            <p className="text-slate-400 mt-3 text-sm">{player.bio}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default HallOfFamePage;
