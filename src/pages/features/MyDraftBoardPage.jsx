
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, FileText, Menu } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from '@/components/ui/use-toast';

    const board = [
      { rank: 1, name: 'Caleb Williams', pos: 'QB', school: 'USC' },
      { rank: 2, name: 'Marvin Harrison Jr.', pos: 'WR', school: 'Ohio State' },
      { rank: 3, name: 'Dallas Turner', pos: 'EDGE', school: 'Alabama' },
      { rank: 4, name: 'Joe Alt', pos: 'OT', school: 'Notre Dame' },
      { rank: 5, name: 'Brock Bowers', pos: 'TE', school: 'Georgia' },
      { rank: 6, name: 'Malik Nabers', pos: 'WR', school: 'LSU' },
      { rank: 7, name: 'Laiatu Latu', pos: 'EDGE', school: 'UCLA' },
    ];

    const MyDraftBoardPage = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const handleDrag = () => {
             toast({
                title: "🚧 Drag & Drop coming soon!",
                description: "You'll be able to re-order your board in a future update! 🚀",
             });
        }

        return (
            <>
                <Helmet>
                    <title>My Draft Board - NFL GM Simulator</title>
                    <meta name="description" content="Manage your personal draft board." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Scouting Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <FileText className="w-10 h-10 text-indigo-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                My Draft Board
                            </h1>
                        </div>
                    </div>
                    <div className="glass-effect rounded-2xl p-6 space-y-2">
                       {board.map((player, index) => (
                         <motion.div
                            key={player.rank}
                            className="flex items-center gap-4 bg-white/5 p-3 rounded-lg cursor-grab active:cursor-grabbing"
                            onClick={handleDrag}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                         >
                            <Menu className="w-5 h-5 text-slate-500"/>
                            <span className="font-bold text-lg text-slate-400 w-6 text-center">{player.rank}</span>
                            <span className="font-semibold text-slate-100 flex-1">{player.name}</span>
                            <span className="text-slate-300 w-12 text-center">{player.pos}</span>
                            <span className="text-slate-400 w-24 text-right">{player.school}</span>
                         </motion.div>
                       ))}
                    </div>
                </motion.div>
            </>
        );
    };

    export default MyDraftBoardPage;
  