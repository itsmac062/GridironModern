
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, Siren as Whistle, Users, FileText } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';
    import { useToast } from "@/components/ui/use-toast";

    const coachingStaff = [
        {
            id: 1, role: 'Head Coach', name: 'Antonio Pierce', rating: 88, scheme: 'Vertical Offense / 4-3 Defense',
            bonuses: ['Player Motivator', 'Game Manager'], contract: { years: 4, salary: '$7.5M/yr' }
        },
        {
            id: 2, role: 'Offensive Coordinator', name: 'Luke Getsy', rating: 82, scheme: 'West Coast Offense',
            bonuses: ['QB Guru', 'Play-Action Expert'], contract: { years: 3, salary: '$3.0M/yr' }
        },
        {
            id: 3, role: 'Defensive Coordinator', name: 'Patrick Graham', rating: 85, scheme: 'Multiple D',
            bonuses: ['Master Blitzer', 'Turnover Specialist'], contract: { years: 3, salary: '$3.2M/yr' }
        },
        {
            id: 4, role: 'Special Teams Coordinator', name: 'Tom McMahon', rating: 79, scheme: 'Aggressive Coverage',
            bonuses: ['Return Game Genius'], contract: { years: 2, salary: '$1.5M/yr' }
        },
    ];

    const CoachCard = ({ coach, index }) => {
        const { toast } = useToast();
        const handleActionClick = () => {
            toast({
                title: "🚧 Feature Coming Soon!",
                description: "Managing coach contracts and actions is on the way! You can request this in your next prompt. 🚀",
                duration: 3000,
            });
        };

        return (
            <motion.div
                className="glass-effect rounded-2xl p-6 flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
            >
                <div>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold text-2xl text-slate-100">{coach.name}</p>
                            <p className="text-purple-300 font-semibold">{coach.role}</p>
                        </div>
                        <p className="font-black text-4xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{coach.rating}</p>
                    </div>
                    <div className="my-4">
                        <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Scheme</p>
                        <p className="text-slate-200">{coach.scheme}</p>
                    </div>
                    <div className="mb-4">
                        <p className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Bonuses</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {coach.bonuses.map(bonus => (
                                <span key={bonus} className="bg-purple-500/20 text-purple-300 text-xs font-semibold px-2 py-1 rounded-full">{bonus}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between items-center text-slate-400 text-sm mb-4">
                        <span>Contract: {coach.contract.years} years</span>
                        <span>{coach.contract.salary}</span>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" className="w-full" onClick={handleActionClick}>
                            <FileText className="w-4 h-4 mr-2" />
                            View Contract
                        </Button>
                        <Button className="w-full" onClick={handleActionClick}>
                            <Users className="w-4 h-4 mr-2" />
                            Actions
                        </Button>
                    </div>
                </div>
            </motion.div>
        );
    };

    const CoachingStaffPage = () => {
        const navigate = useNavigate();

        return (
            <>
                <Helmet>
                    <title>Coaching Staff - NFL GM Simulator</title>
                    <meta name="description" content="Manage your team's head coach, coordinators, and coaching tree." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Team Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <Whistle className="w-10 h-10 text-purple-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                                Coaching Staff
                            </h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {coachingStaff.map((coach, index) => (
                            <CoachCard key={coach.id} coach={coach} index={index} />
                        ))}
                    </div>

                    <div className="glass-effect rounded-2xl p-6 text-center">
                        <h2 className="text-2xl font-bold mb-2">Build Your Coaching Tree</h2>
                        <p className="text-slate-400 mb-4">Develop young coaches and build a dynasty that lasts for generations.</p>
                        <Button onClick={() => navigate('/feature/coaching-tree')}>View Coaching Tree</Button>
                    </div>

                </motion.div>
            </>
        );
    };

    export default CoachingStaffPage;
  