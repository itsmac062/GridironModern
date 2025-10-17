import React, { createContext, useState, useContext, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";

const GameContext = createContext();

export const offseasonPhases = [
    { id: 0, path: '/offseason/resigning', label: 'Resigning' },
    { id: 1, path: '/offseason/free-agency', label: 'Free Agency', turns: 4 },
    { id: 2, path: '/offseason/draft', label: 'Draft' },
    { id: 3, path: '/offseason/training-camp', label: 'Training Camp' },
    { id: 4, path: '/offseason/preseason', label: 'Preseason' },
];

export const GameProvider = ({ children }) => {
    const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
    const [currentTurn, setCurrentTurn] = useState(1);
    const [isSeasonActive, setIsSeasonActive] = useState(false);
    const [currentWeek, setCurrentWeek] = useState(1);
    const [seasonLength, setSeasonLength] = useState(16);
    const [currentGameId, setCurrentGameId] = useState(null);
    const [teamName, setTeamName] = useState('My Team');
    const [roster, setRoster] = useState([]);
    const navigate = useNavigate();
    const { toast } = useToast();
    const [teams, setTeams] = useState([]);
    const [currentTeamId, setCurrentTeamId] = useState(null);

    // Load game state from localStorage on mount
    useEffect(() => {
        console.log('GameContext: useEffect triggered, path:', window.location.pathname);
        const loadGame = () => {
            const pathParts = window.location.pathname.split('/');
            const gameId = pathParts[pathParts.length - 1];
            
            console.log('GameContext: Checking gameId:', gameId);
            
            // Skip loading if we're on main or game-setup pages
            if (!gameId || gameId === 'main' || gameId === 'game-setup') {
                console.log('GameContext: No game ID found or on setup page, skipping load');
                return;
            }
            
            const savedGames = JSON.parse(localStorage.getItem('nflGmSavedGames') || '[]');
            const savedGame = savedGames.find(game => game.id === gameId);
            
            if (savedGame) {
                console.log('GameContext: Loading saved game:', savedGame.teamName);
                const { state } = savedGame;
                setCurrentPhaseIndex(state.currentPhaseIndex);
                setCurrentTurn(state.currentTurn);
                setIsSeasonActive(state.isSeasonActive);
                setCurrentWeek(state.currentWeek);
                setSeasonLength(state.seasonLength);
                setTeamName(state.teamName);
                setRoster(state.roster || []);
                setCurrentGameId(gameId);
            } else {
                console.log('GameContext: No saved game found, redirecting to /main');
                navigate('/main');
            }
        };

        loadGame();
    }, [navigate]);

    // Save game state to localStorage whenever it changes
    const saveGame = (customRoster = null) => {
        if (!currentGameId) return;
        
        const gameState = {
            currentPhaseIndex,
            currentTurn,
            isSeasonActive,
            currentWeek,
            seasonLength,
            teamName,
            roster: customRoster || roster,
            lastSaved: new Date().toISOString()
        };

        const savedGames = JSON.parse(localStorage.getItem('nflGmSavedGames') || '[]');
        const existingGameIndex = savedGames.findIndex(game => game.id === currentGameId);
        
        const gameData = {
            id: currentGameId,
            teamName,
            lastSaved: new Date().toISOString(),
            state: gameState
        };

        if (existingGameIndex >= 0) {
            savedGames[existingGameIndex] = gameData;
        } else {
            savedGames.push(gameData);
        }

        localStorage.setItem('nflGmSavedGames', JSON.stringify(savedGames));
        toast({
            title: "Game Saved",
            description: `Your progress has been saved.`,
        });
    };

    const updateTeam = (teamData) => {
        setTeams(prev => {
            const updated = prev.map(t => 
                t.id === teamData.id ? { ...t, ...teamData } : t
            );
            saveGame();
            return updated;
        });
    };

    const addTeam = (teamData) => {
        const newTeam = {
            id: `team-${Date.now()}`,
            name: teamData.name || 'New Team',
            city: teamData.city || '',
            abbreviation: teamData.abbreviation || 'TEA',
            players: teamData.players || [],
            ...teamData
        };
        setTeams(prev => [...prev, newTeam]);
        saveGame();
        return newTeam;
    };

    const removeTeam = (teamId) => {
        setTeams(prev => {
            const updated = prev.filter(t => t.id !== teamId);
            saveGame();
            return updated;
        });
    };

    const updatePlayer = (teamId, playerData) => {
        setTeams(prev => prev.map(team => {
            if (team.id === teamId) {
                const updatedPlayers = team.players.map(p => 
                    p.id === playerData.id ? { ...p, ...playerData } : p
                );
                return { ...team, players: updatedPlayers };
            }
            return team;
        }));
        saveGame();
    };

    const addPlayer = (teamId, playerData) => {
        const newPlayer = {
            id: `player-${Date.now()}`,
            firstName: playerData.firstName || '',
            lastName: playerData.lastName || '',
            position: playerData.position || '',
            number: playerData.number || '',
            age: playerData.age || 21,
            overall: playerData.overall || 70,
            potential: playerData.potential || 80,
            ...playerData
        };
        
        setTeams(prev => prev.map(team => {
            if (team.id === teamId) {
                return {
                    ...team,
                    players: [...team.players, newPlayer]
                };
            }
            return team;
        }));
        saveGame();
    };

    const removePlayer = (teamId, playerId) => {
        setTeams(prev => prev.map(team => {
            if (team.id === teamId) {
                return {
                    ...team,
                    players: team.players.filter(p => p.id !== playerId)
                };
            }
            return team;
        }));
        saveGame();
    };

    const startNewGame = async (config) => {
        const gameId = config.id || `game_${Date.now()}`;
        const teamName = config.teamName || 'My Team';
        
        setCurrentGameId(gameId);
        setTeamName(teamName);
        setCurrentPhaseIndex(0);
        setCurrentTurn(1);
        setIsSeasonActive(false);
        setCurrentWeek(1);
        setRoster([]);
        
        // Save the initial game state with all config
        await new Promise(resolve => setTimeout(resolve, 0)); // Allow state to update
        
        // Navigate to the dashboard
        navigate('/dashboard');
        const newGame = {
            id: gameId,
            ...config,
            lastSaved: new Date().toISOString(),
            state: {
                ...config,
                currentPhaseIndex: 0,
                currentTurn: 1,
                isSeasonActive: false,
                currentWeek: 1,
                seasonLength: 16,
                roster: [],
                lastSaved: new Date().toISOString()
            }
        };

        const savedGames = JSON.parse(localStorage.getItem('nflGmSavedGames') || '[]');
        savedGames.push(newGame);
        localStorage.setItem('nflGmSavedGames', JSON.stringify(savedGames));
        
        navigate(`/team-hub/${gameId}`);
    };

    const advancePhase = () => {
        const currentPhase = offseasonPhases[currentPhaseIndex];
        if (currentPhase.turns && currentTurn < currentPhase.turns) {
            setCurrentTurn(currentTurn + 1);
            return;
        }

        setCurrentTurn(1);
        const nextPhaseIndex = currentPhaseIndex + 1;
        if (nextPhaseIndex < offseasonPhases.length) {
            setCurrentPhaseIndex(nextPhaseIndex);
        } else {
            setIsSeasonActive(true);
        }
    };
    
    const advanceWeek = () => {
        if (currentWeek < seasonLength) {
            setCurrentWeek(prevWeek => prevWeek + 1);
        } else {
            setIsSeasonActive(false);
            setCurrentPhaseIndex(offseasonPhases.length);
        }
    };

    const resetSeason = () => {
        setCurrentPhaseIndex(0);
        setCurrentTurn(1);
        setIsSeasonActive(false);
        setCurrentWeek(1);
    };

    const value = useMemo(() => ({
        // Game state
        currentPhaseIndex,
        currentTurn,
        isSeasonActive,
        currentWeek,
        seasonLength,
        setSeasonLength,
        currentPhase: offseasonPhases[currentPhaseIndex],
        teamName,
        currentGameId,
        roster,
        
        // Team management
        teams,
        currentTeamId,
        setCurrentTeamId,
        
        // Game actions
        advancePhase,
        advanceWeek,
        resetSeason,
        startNewGame,
        
        // Team actions
        updateTeam,
        addTeam,
        removeTeam,
        updatePlayer,
        addPlayer,
        removePlayer,
        importRoster: (teamId, rosterData) => {
            setTeams(prev => prev.map(team => {
                if (team.id === teamId) {
                    return { ...team, players: rosterData };
                }
                return team;
            }));
            saveGame();
        }
    }), [
        currentPhaseIndex,
        currentTurn,
        isSeasonActive,
        currentWeek,
        seasonLength,
        teams,
        currentTeamId,
        teamName,
        currentGameId,
        roster
    ]);

    return (
        <GameContext.Provider value={value}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};

export default GameContext;