
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { ArrowLeft, HeartPulse, ThumbsUp, ThumbsDown } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { useNavigate } from 'react-router-dom';

    const recentMoves = [
        { move: 'Did not re-sign DT Chris Jones', sentiment: 'Negative', impact: -15 },
        { move: 'Let CB L\'Jarius Sneed walk', sentiment: 'Negative', impact: -10 },
        { move: 'Cleared $10M in cap space', sentiment: 'Positive', impact: 5 },
    ];

    const FanSentimentPage = () => {
        const navigate = useNavigate();
        const overallSentiment = 88 - 15 - 10 + 5;

        return (
            <>
                <Helmet>
                    <title>Fan Sentiment - NFL GM Simulator</title>
                    <meta name="description" content="Track fan approval and reaction to your roster moves." />
                </Helmet>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <div>
                        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Free Agency Hub
                        </Button>
                        <div className="flex items-center gap-4">
                            <HeartPulse className="w-10 h-10 text-rose-400" />
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                                Fan Sentiment
                            </h1>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl p-8 text-center">
                        <h2 className="text-lg font-semibold text-slate-300">Overall Fan Approval</h2>
                        <p className={`text-7xl font-bold mt-2 ${overallSentiment > 75 ? 'text-green-400' : overallSentiment > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                            {overallSentiment}%
                        </p>
                        <div className="w-full bg-slate-700 rounded-full h-4 mt-4">
                            <div className="bg-gradient-to-r from-rose-500 to-pink-500 h-4 rounded-full" style={{ width: `${overallSentiment}%` }}></div>
                        </div>
                    </div>

                    <div className="glass-effect rounded-2xl p-6">
                        <h2 className="text-2xl font-bold text-slate-100 mb-4">Recent Moves Impact</h2>
                        <div className="space-y-3">
                            {recentMoves.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-center justify-between bg-white/5 p-4 rounded-lg"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                >
                                    <p className="font-semibold text-slate-200">{item.move}</p>
                                    <div className={`flex items-center gap-2 font-bold ${item.sentiment === 'Positive' ? 'text-green-400' : 'text-red-400'}`}>
                                        {item.sentiment === 'Positive' ? <ThumbsUp className="w-5 h-5" /> : <ThumbsDown className="w-5 h-5" />}
                                        <span>{item.impact > 0 ? `+${item.impact}` : item.impact}%</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </>
        );
    };

    export default FanSentimentPage;
  