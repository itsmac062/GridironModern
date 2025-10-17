
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame, offseasonPhases } from '@/context/GameContext';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const PhaseControl = () => {
    const { advancePhase, currentPhaseIndex, isSeasonActive } = useGame();
    const navigate = useNavigate();

    // Do not render if the season is active or it's the last offseason phase
    if (isSeasonActive || currentPhaseIndex >= offseasonPhases.length) {
        return null;
    }

    const handleAdvance = () => {
        const nextPhaseIndex = currentPhaseIndex + 1;
        if (nextPhaseIndex < offseasonPhases.length) {
            advancePhase();
            navigate(offseasonPhases[nextPhaseIndex].path);
        } else {
            advancePhase(); // This will trigger isSeasonActive = true
            navigate('/season');
        }
    };

    const nextPhaseLabel = offseasonPhases[currentPhaseIndex + 1]?.label || 'Regular Season';

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }} 
            className="mt-8 flex justify-end"
        >
            <Button 
                onClick={handleAdvance} 
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-105"
            >
                Advance to {nextPhaseLabel}
                <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
        </motion.div>
    );
};

export default PhaseControl;
