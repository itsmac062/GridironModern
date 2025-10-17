import React from 'react';
import { Navigate } from 'react-router-dom';
import { useGame, offseasonPhases } from '@/context/GameContext';

const ProtectedPhaseRoute = ({ children, phaseIndex }) => {
    const { currentPhaseIndex } = useGame();

    if (currentPhaseIndex >= offseasonPhases.length) {
         return <Navigate to="/offseason/complete" replace />;
    }

    if (phaseIndex !== currentPhaseIndex) {
        return <Navigate to={offseasonPhases[currentPhaseIndex].path} replace />;
    }

    return children;
};

export default ProtectedPhaseRoute;