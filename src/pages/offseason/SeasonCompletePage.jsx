import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { RotateCw } from 'lucide-react';
import { useGame } from '@/context/GameContext';

const SeasonCompletePage = () => {
    const { resetSeason } = useGame();
    const navigate = useNavigate();

    const handleReset = () => {
        resetSeason();
        navigate('/offseason/resigning');
    };

    return (
        <>
            <Helmet>
                <title>Season Complete - NFL GM Simulator</title>
                <meta name="description" content="Review your season and prepare to start a new one." />
            </Helmet>
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="flex items-center justify-center h-full"
            >
                <div className="glass-effect rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-6 min-h-[500px]">
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
                        Season Complete!
                    </h1>
                    <p className="text-slate-300 max-w-md">
                        You've successfully navigated the entire offseason. Congratulations, GM! Ready to do it all again and build an even stronger dynasty?
                    </p>
                    <Button 
                        onClick={handleReset} 
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-105"
                    >
                        <RotateCw className="w-5 h-5 mr-2" /> Start New Season
                    </Button>
                </div>
            </motion.div>
        </>
    );
};

export default SeasonCompletePage;