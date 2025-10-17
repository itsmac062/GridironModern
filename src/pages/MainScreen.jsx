import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Loader2, Save, Plus, Users, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const MainScreen = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [savedGames, setSavedGames] = useState(() => {
        // Load saved games from localStorage
        const saved = localStorage.getItem('nflGmSavedGames');
        return saved ? JSON.parse(saved) : [];
    });

    // Add a flag to track if we've already tried redirecting
    const navigationAttempted = React.useRef(false);

    const handleNewGame = () => {
        console.log('MainScreen: Starting navigation to /game-setup');
        console.log('MainScreen: Current path:', window.location.pathname);
        
        // Add a small delay to allow state updates to complete
        setTimeout(() => {
            console.log('MainScreen: Executing navigation to /game-setup');
            navigate('/game-setup', { 
                replace: true,
                state: { from: 'main-screen' }
            });
            
            // Log after navigation attempt
            console.log('MainScreen: Navigation attempt completed');
            console.log('MainScreen: New path should be /game-setup, current path:', window.location.pathname);
        }, 100);
    };

    const handleLoadGame = (gameId) => {
        navigate(`/team-hub/${gameId}`);
    };

    const handleDeleteGame = (gameId, e) => {
        e.stopPropagation();
        const updatedGames = savedGames.filter(game => game.id !== gameId);
        setSavedGames(updatedGames);
        localStorage.setItem('nflGmSavedGames', JSON.stringify(updatedGames));
        
        toast({
            title: "Game Deleted",
            description: "The saved game has been deleted.",
            variant: "destructive",
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-center justify-center p-4">
            <motion.div 
                className="w-full max-w-4xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                        NFL GM Simulator
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Build your dream team, manage your roster, and lead your franchise to victory
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Update the New Game Card section */}
<motion.div 
    className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700/50 hover:border-blue-400/50 transition-all"
    whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
>
    <div className="flex flex-col items-center text-center h-full">
        <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
            <Plus className="w-8 h-8 text-blue-400" />
        </div>
        <h3 className="text-xl font-bold mb-2">New Game</h3>
        <p className="text-slate-400 mb-6">Start a new franchise and build your team from scratch</p>
        <Button 
            className="mt-auto bg-blue-600 hover:bg-blue-700"
            onClick={handleNewGame}
        >
            <Play className="w-4 h-4 mr-2" /> Start New Game
        </Button>
    </div>
</motion.div>

                    {/* Load Game Card */}
                    <motion.div 
                        className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-slate-700/50 overflow-hidden"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-lg bg-purple-500/20">
                                <Save className="w-5 h-5 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold">Saved Games</h3>
                        </div>
                        
                        {savedGames.length > 0 ? (
                            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                                {savedGames.map((game) => (
                                    <div 
                                        key={game.id}
                                        className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer group"
                                        onClick={() => handleLoadGame(game.id)}
                                    >
                                        <div>
                                            <div className="font-medium">{game.teamName || 'My Team'}</div>
                                            <div className="text-xs text-slate-400">
                                                {new Date(game.lastSaved).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <Button 
                                            variant="ghost" 
                                            size="sm" 
                                            className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400"
                                            onClick={(e) => handleDeleteGame(game.id, e)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-slate-400">
                                <Users className="w-10 h-10 mx-auto mb-3 text-slate-600" />
                                <p>No saved games found</p>
                                <p className="text-sm mt-1">Start a new game to begin your journey</p>
                            </div>
                        )}
                    </motion.div>
                </div>

                <div className="mt-12 text-center text-slate-500 text-sm">
                    <p>NFL GM Simulator v1.0.0</p>
                </div>
            </motion.div>
        </div>
    );
};

export default MainScreen;
