import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  ClipboardList, 
  GripVertical, 
  RefreshCw,
  ChevronUp,
  ChevronDown,
  Loader2,
  Plus,
  Minus,
  Users,
  MoveVertical,
  ArrowUpDown
} from 'lucide-react';
import { POSITION_CONFIG } from '../../lib/players/positionConfig';
import { generateRandomName, generateRandomGrade } from '../../lib/players/nameGenerator';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import { generatePlayer } from '@/lib/players/playerGenerator';

// Generate players for a position
const generatePlayersForPosition = (position, count) => {
  return Array.from({ length: count }, (_, i) => {
    const name = generateRandomName();
    const ovr = generateRandomGrade(60, 99); // Generate OVR between 60-99
    const age = generateRandomGrade(20, 32);  // Generate age between 20-32
    
    return {
      id: `player-${position.toLowerCase()}-${i}-${Date.now()}`,
      name,
      position,
      ovr,
      age,
      college: 'Alma Mater', // Default college
      potential: Math.min(ovr + Math.floor(Math.random() * 10), 99) // Potential is OVR + 0-9, max 99
    };
  }).sort((a, b) => b.ovr - a.ovr);
};

// Initialize position groups with generated players
const generatePositionGroups = () => {
  const groups = { Offense: [], Defense: [], Special: [] };
  
  Object.entries(POSITION_CONFIG).forEach(([category, positions]) => {
    groups[category] = positions.map(({ position, depth }) => ({
      position,
      players: generatePlayersForPosition(position, depth)
    }));
  });
  
  return groups;
};

const PlayerCard = ({ player, isFirst, onMoveUp, onMoveDown, isLast, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div 
      className={`relative flex items-center justify-between p-3 rounded-lg transition-all ${
        isFirst ? 'bg-slate-700/50' : 'bg-slate-800/50'
      } hover:bg-slate-700/70 group`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <GripVertical className="w-5 h-5 text-slate-500 cursor-grab flex-shrink-0" />
        <div className="min-w-0">
          <p className="font-semibold truncate">{player.name}</p>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{player.position}</span>
            <span>&bull;</span>
            <span>{player.age} yrs</span>
            
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 ml-2">
        <span className="font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          {player.ovr}
        </span>
        {isHovered && (
          <div className="flex flex-col space-y-1 ml-2">
            {!isFirst && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onMoveUp?.(index);
                }}
                className="p-1 rounded hover:bg-slate-700/50 text-slate-300 hover:text-white"
                title="Move up"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
            {!isLast && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onMoveDown?.(index);
                }}
                className="p-1 rounded hover:bg-slate-700/50 text-slate-300 hover:text-white"
                title="Move down"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const PositionColumn = ({ group, index, onPlayerMove }) => {
  const handleMovePlayer = (fromIndex, toIndex) => {
    if (onPlayerMove) {
      onPlayerMove(group.position, fromIndex, toIndex);
    }
  };

  return (
    <motion.div 
      className="glass-effect rounded-2xl p-4 space-y-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.1 }}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-purple-300">{group.position}</h3>
        <span className="text-xs bg-slate-700/50 px-2 py-1 rounded-full">
          {group.players.length} players
        </span>
      </div>
      <div className="space-y-2">
        <AnimatePresence>
          {group.players.map((player, idx) => (
            <PlayerCard 
              key={player.id}
              player={player} 
              isFirst={idx === 0}
              isLast={idx === group.players.length - 1}
              index={idx}
              onMoveUp={() => handleMovePlayer(idx, idx - 1)}
              onMoveDown={() => handleMovePlayer(idx, idx + 1)}
            />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const DepthChartPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [positionGroups, setPositionGroups] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Initialize with generated players
  useEffect(() => {
    const loadPlayers = () => {
      setIsLoading(true);
      try {
        const generatedGroups = generatePositionGroups();
        setPositionGroups(generatedGroups);
      } catch (error) {
        console.error('Error generating players:', error);
        toast({
          title: "Error",
          description: "Failed to generate player data. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadPlayers();
  }, [toast]);

  const handleRegenerate = () => {
    const generatedGroups = generatePositionGroups();
    setPositionGroups(generatedGroups);
    toast({
      title: "🔄 Roster Regenerated",
      description: "A new set of players has been generated.",
    });
  };

  const handlePlayerMove = (position, fromIndex, toIndex) => {
    setPositionGroups(prevGroups => {
      const newGroups = JSON.parse(JSON.stringify(prevGroups));
      
      // Find the position group
      for (const category of Object.values(newGroups)) {
        const posGroup = category.find(g => g.position === position);
        if (posGroup && fromIndex >= 0 && fromIndex < posGroup.players.length && 
            toIndex >= 0 && toIndex < posGroup.players.length) {
          // Move player in the array
          const [movedPlayer] = posGroup.players.splice(fromIndex, 1);
          posGroup.players.splice(toIndex, 0, movedPlayer);
          break;
        }
      }
      
      return { ...newGroups };
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
        <span className="ml-2">Generating roster...</span>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Depth Chart - NFL GM Simulator</title>
        <meta name="description" content="Manage your team's depth chart for offense, defense, and special teams." />
      </Helmet>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="space-y-6"
      >
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Team Hub
              </Button>
              <div className="flex items-center gap-4">
                <ClipboardList className="w-10 h-10 text-purple-400" />
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                  Depth Chart
                </h1>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={handleRegenerate}
              className="self-start sm:self-center"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate Roster
            </Button>
          </div>
        </div>
        
        <AnimatePresence>
          {Object.entries(positionGroups).map(([category, groups]) => (
            <motion.div 
              key={category} 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-slate-200 border-b-2 border-purple-500 pb-2">
                {category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                {groups.map((group, index) => (
                  <PositionColumn 
                    key={group.position} 
                    group={group} 
                    index={index}
                    onPlayerMove={handlePlayerMove}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default DepthChartPage;