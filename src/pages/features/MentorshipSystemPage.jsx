import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Users, Link as LinkIcon, Star } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const pairs = [
        { mentor: { name: 'Davante Adams', pos: 'WR', ovr: 95 }, mentee: { name: 'Tre Tucker', pos: 'WR', ovr: 74 }, trait: 'Route Runner' },
        { mentor: { name: 'Maxx Crosby', pos: 'DE', ovr: 98 }, mentee: { name: 'Tyree Wilson', pos: 'DE', ovr: 77 }, trait: 'Relentless Motor' },
        { mentor: { name: 'Christian Wilkins', pos: 'DT', ovr: 91 }, mentee: { name: 'Byron Young', pos: 'DT', ovr: 72 }, trait: 'Run Stopper' },
    ];

    const MentorshipSystemPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleCreatePair = () => {
            toast({
                title: 'This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀',
            });
        };

        return (
            <>
                <Helmet>
                    <title>Mentorship System - NFL GM Simulator</title>
                    <meta name="description" content="Pair veterans with rookies to accelerate development." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Training Camp
                        </Button>
                        <div className="flex items-center gap-4">
                            <Users className="w-10 h-10 text-blue-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                Mentorship System
                            </h1>
                        </div>
                    </div>
                    
                    <p className="text-slate-400 max-w-2xl">
                       Pair experienced veterans with promising young players. Mentees can gain XP faster and have a chance to inherit traits from their mentors.
                    </p>
                    
                    <div className="text-right">
                        <Button onClick={handleCreatePair}>
                            <LinkIcon className="w-4 h-4 mr-2"/>
                            Create New Pair
                        </Button>
                    </div>

                    <div className="space-y-4">
                        {pairs.map((pair, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 + index * 0.1 }}
                                className="glass-effect rounded-2xl p-4"
                            >
                                <div className="flex items-center justify-around text-center">
                                    <div className="w-1/3">
                                        <p className="text-lg font-bold">{pair.mentor.name}</p>
                                        <p className="text-sm text-slate-400">{pair.mentor.pos} | <span className="font-bold text-cyan-300">{pair.mentor.ovr} OVR</span></p>
                                        <p className="text-xs text-blue-300 font-semibold mt-1">MENTOR</p>
                                    </div>
                                    <div className="w-1/3 flex flex-col items-center">
                                        <LinkIcon className="w-8 h-8 text-blue-400" />
                                        <div className="flex items-center gap-2 mt-2 bg-blue-500/20 text-blue-300 text-xs font-semibold px-2 py-1 rounded-full">
                                            <Star className="w-3 h-3"/>
                                            <span>{pair.trait} Trait</span>
                                        </div>
                                    </div>
                                    <div className="w-1/3">
                                        <p className="text-lg font-bold">{pair.mentee.name}</p>
                                        <p className="text-sm text-slate-400">{pair.mentee.pos} | <span className="font-bold text-cyan-300">{pair.mentee.ovr} OVR</span></p>
                                        <p className="text-xs text-blue-300 font-semibold mt-1">MENTEE</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default MentorshipSystemPage;