import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useGame } from '@/context/GameContext';

const ProtectedRoute = ({ children, isSeasonRequired }) => {
    const { isSeasonActive } = useGame();
    const location = useLocation();

    if (isSeasonRequired && !isSeasonActive) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;