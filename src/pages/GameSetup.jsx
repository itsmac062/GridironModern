import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  CheckCircle, 
  Settings, 
  Users, 
  Gamepad2, 
  Palette, 
  Sliders, 
  Play, 
  ArrowLeft, 
  ArrowRight, 
  Calendar,
  BookOpen,
  User,
  MapPin,
  Eye,
  Plus,
  HelpCircle
} from 'lucide-react';

const SettingsTooltip = ({ content }) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" className="h-4 w-4 p-0 ml-2">
            <HelpCircle className="h-3.5 w-3.5 text-slate-400 hover:text-slate-300" />
            <span className="sr-only">Info</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs bg-slate-800 border-slate-700 text-slate-200">
          <p className="text-sm">{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
import { useGame } from '@/context/GameContext';
import WidgetCard from '@/components/WidgetCard';
import { useToast } from '@/components/ui/use-toast';

// Constants
const GAME_DIFFICULTY = [
  { 
    id: 'beginner', 
    label: 'Beginner',
    description: 'Easier gameplay, more forgiving AI',
    capMultiplier: 1.2,
    tradeEase: 1.5,
    injuryRate: 0.7,
    progressionRate: 1.3
  },
  { 
    id: 'intermediate', 
    label: 'Intermediate',
    description: 'Balanced challenge for most players',
    capMultiplier: 1.0,
    tradeEase: 1.0,
    injuryRate: 1.0,
    progressionRate: 1.0
  },
  { 
    id: 'advanced', 
    label: 'Advanced',
    description: 'Challenging for experienced players',
    capMultiplier: 0.9,
    tradeEase: 0.8,
    injuryRate: 1.2,
    progressionRate: 0.9
  }
];

const LEAGUE_SIZES = [
  { id: 'small', label: 'Small (16 teams)' },
  { id: 'medium', label: 'Medium (24 teams)' },
  { id: 'large', label: 'Large (32 teams)' }
];

const CITIES = [
  'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 
  'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 
  'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 
  'Seattle', 'Denver', 'Washington', 'Boston', 'El Paso', 'Nashville', 'Detroit'
];

const TEAM_NAMES = [
  'Hawks', 'Eagles', 'Ravens', 'Falcons', 'Panthers', 'Bears', 'Bengals', 
  'Browns', 'Cowboys', 'Broncos', 'Lions', 'Packers', 'Texans', 'Colts', 
  'Jaguars', 'Chiefs', 'Raiders', 'Chargers', 'Rams', 'Dolphins', 'Vikings', 
  'Patriots', 'Saints', 'Giants', 'Jets', 'Steelers', '49ers', 'Seahawks'
];

const GameSetup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { startNewGame } = useGame();
  const [showTeamManagement, setShowTeamManagement] = useState(false);

  const [teams, setTeams] = useState([]);
  const [currentTeam, setCurrentTeam] = useState(null);
  const [isEditingTeam, setIsEditingTeam] = useState(false);
  const [teamForm, setTeamForm] = useState({ name: '', city: '', abbreviation: '' });

  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [gameConfig, setGameConfig] = useState({
    // Basic Info
    teamName: 'My Team',
    coachName: '',
    city: '',
    startYear: new Date().getFullYear(),
    
    // League Settings
    leagueName: 'Professional Football League',
    leagueSize: 'medium',
    difficulty: 'intermediate',
    
    // Playbook Editor
    enablePlaybookEditor: true,
    
    // League Rules
    rules: {
      salaryCap: 208200000,
      rosterSize: 53,
      practiceSquadSize: 14,
      playoffTeams: 14,
      superBowlLocation: 'Neutral Site',
    },
    
    // Realism Settings
    realism: {
      holdouts: true,
      lockerRoomChemistry: true,
      mediaPressure: true,
      progressiveFatigue: true,
      realisticInjuries: true,
      dynamicPlayerProgression: true,
      tradeAI: {
        difficulty: 'medium',
        tradeFrequency: 'normal',
        valuePlayers: true,
        valueDraftPicks: true
      }
    },
    
    // Visual Settings
    display: {
      enableWidgets: true,
      showPlayerRatings: true,
      showInjuryRisk: true,
      showTradeBlock: true,
      colorScheme: 'dark',
      teamColors: {},
      logo: null
    },
    
    // Advanced Settings
    advanced: {
      enableDebugMode: false,
      enableExperimentalFeatures: false,
      autoSaveFrequency: 5,
      maxSaveFiles: 10
    }
  });

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleYearChange = (value) => {
    const year = parseInt(value, 10);
    if (!isNaN(year) && year >= 1950 && year <= 2025) {
      setGameConfig({...gameConfig, startYear: year});
    }
  };

  const toggleSetting = (setting) => {
    setGameConfig({
      ...gameConfig,
      [setting]: !gameConfig[setting]
    });
  };

  const toggleRealismSetting = (setting) => {
    setGameConfig({
      ...gameConfig,
      realism: {
        ...gameConfig.realism,
        [setting]: !gameConfig.realism[setting]
      }
    });
  };

  const handleStartGame = async () => {
    setIsSubmitting(true);
    try {
      await startNewGame(gameConfig);
      navigate('/dashboard');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error starting game:', error);
      toast({
        title: 'Error',
        description: 'Failed to start the game. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };
 const handleLeagueSizeChange = (size) => {
  const teamCount = size === 'small' ? 16 : size === 'medium' ? 24 : 32;
  const shuffledCities = [...CITIES].sort(() => 0.5 - Math.random());
  
  const generatedTeams = Array.from({ length: teamCount }, (_, i) => {
    const city = shuffledCities[i % shuffledCities.length];
    const teamName = `${city} ${TEAM_NAMES[i % TEAM_NAMES.length]}`;
    return {
      id: `team-${i}`,
      city: city,
      name: teamName,
      abbreviation: city.split(' ').map(word => word[0]).join('').toUpperCase().substring(0, 3)
    };
  });

  setTeams(generatedTeams);
  setGameConfig(prev => ({
    ...prev,
    leagueSize: size,
    leagueSettings: {
      ...prev.leagueSettings,
      numberOfTeams: teamCount
    }
  }));
  setShowTeamManagement(true);
};
  const renderStepWidgets = () => {
    switch(currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <WidgetCard
                  title="Start Year"
                  icon={Calendar}
                  color="from-blue-500 to-cyan-500"
                  description="Choose the starting year for your franchise"
                  stats={gameConfig.startYear}
                  onSettingsChange={() => {
                    // Save changes if needed
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-slate-300">Start Year:</span>
                      <Input
                        type="number"
                        min="1950"
                        max="2025"
                        value={gameConfig.startYear}
                        onChange={(e) => handleYearChange(e.target.value)}
                        className="bg-slate-800/50 border-slate-700 text-white w-24"
                      />
                      <span className="text-sm text-slate-400">(1950-2025)</span>
                    </div>
                    <p className="text-sm text-slate-400">
                      The starting year affects player ages, league history, and other time-based elements in your franchise.
                    </p>
                  </div>
                </WidgetCard>

                <div className="relative">
                  <WidgetCard
                    title={
                      <div className="flex items-center">
                        <span>Team Name</span>
                        <SettingsTooltip content="The name of your team. This will be displayed throughout the game in standings, schedules, and other areas." />
                      </div>
                    }
                    icon={Users}
                    color="from-blue-500 to-cyan-500"
                    description="Choose a name for your team"
                    stats={gameConfig.teamName || 'Not set'}
                  >
                    <Input
                      value={gameConfig.teamName}
                      onChange={(e) => setGameConfig({...gameConfig, teamName: e.target.value})}
                      className="bg-slate-800/50 border-slate-700 text-white"
                      placeholder="Enter team name"
                    />
                  </WidgetCard>
                </div>

                <div className="relative">
                  <WidgetCard
                    title={
                      <div className="flex items-center">
                        <span>Coach Name</span>
                        <SettingsTooltip content="Your coach's name. This is used in news stories, messages, and other game elements." />
                      </div>
                    }
                    icon={User}
                    color="from-blue-500 to-cyan-500"
                    description="Enter your coach's name"
                    stats={gameConfig.coachName || 'Not set'}
                  >
                    <Input
                      value={gameConfig.coachName}
                      onChange={(e) => setGameConfig({...gameConfig, coachName: e.target.value})}
                      className="bg-slate-800/50 border-slate-700 text-white"
                      placeholder="Enter coach name"
                    />
                  </WidgetCard>
                </div>

                <div className="relative">
                  <WidgetCard
                    title={
                      <div className="flex items-center">
                        <span>City</span>
                        <SettingsTooltip content="Your team's home city. This affects home field advantage, fan base, and regional rivalries." />
                      </div>
                    }
                    icon={MapPin}
                    color="from-blue-500 to-cyan-500"
                    description="Choose your team's home city"
                    stats={gameConfig.city || 'Not set'}
                  >
                    <Input
                      value={gameConfig.city}
                      onChange={(e) => setGameConfig({...gameConfig, city: e.target.value})}
                      className="bg-slate-800/50 border-slate-700 text-white"
                      placeholder="Enter city name"
                    />
                  </WidgetCard>
                </div>
              </div>

              <div className="space-y-4">
                <WidgetCard 
                  title={
                    <div className="flex items-center">
                      <span>Team Preview</span>
                      <SettingsTooltip content="A preview of your team's basic information. This will be shown on your team's home screen." />
                    </div>
                  }
                  icon={Eye}
                  color="from-green-500 to-emerald-500"
                  description="Your team details"
                  stats="Preview"
                >
                  <div className="space-y-4 p-4">
                    <div className="text-center">
                      <h3 className="text-xl font-bold">{gameConfig.teamName || 'Your Team'}</h3>
                      <p className="text-slate-400">{gameConfig.city || 'City'}</p>
                    </div>
                    <div className="mt-4 space-y-2">
                      <p><span className="text-slate-400">Coach:</span> {gameConfig.coachName || 'Not set'}</p>
                      <p><span className="text-slate-400">Season:</span> {gameConfig.startYear}</p>
                      <p><span className="text-slate-400">Difficulty:</span> {GAME_DIFFICULTY.find(d => d.id === gameConfig.difficulty)?.label || 'Intermediate'}</p>
                    </div>
                  </div>
                </WidgetCard>

                <div className="relative">
                  <WidgetCard
                    title={
                      <div className="flex items-center">
                        <span>Playbook Editor</span>
                        <SettingsTooltip content="When enabled, allows you to customize your team's offensive and defensive playbooks. Disable for a more streamlined experience." />
                      </div>
                    }
                    icon={BookOpen}
                    color="from-purple-500 to-pink-500"
                    description="Customize your team's playbook"
                    stats={gameConfig.enablePlaybookEditor ? 'Enabled' : 'Disabled'}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Enable Playbook Editor</span>
                      <Switch
                        checked={gameConfig.enablePlaybookEditor}
                        onCheckedChange={(checked) =>
                          setGameConfig({...gameConfig, enablePlaybookEditor: checked})
                        }
                      />
                    </div>
                  </WidgetCard>
                </div>

                <WidgetCard
                  title="Realism Settings"
                  icon={Sliders}
                  color="from-orange-500 to-red-500"
                  description="Customize game realism options"
                  stats={`${Object.values(gameConfig.realism).filter(Boolean).length}/6 enabled`}
                  onSettingsChange={() => {
                    // Save changes if needed
                  }}
                >
                  <div className="space-y-4">
                    <p className="text-sm text-slate-400 mb-4">
                      Adjust these settings to fine-tune the simulation realism. More realism means more challenge and complexity.
                    </p>
                    <div className="space-y-3">
                      {[
                        {
                          label: 'Holdouts',
                          key: 'holdouts',
                          tooltip: 'Players may hold out for new contracts if they outperform their current deal.'
                        },
                        {
                          label: 'Locker Room Chemistry',
                          key: 'lockerRoomChemistry',
                          tooltip: 'Team chemistry affects performance based on player relationships and team success.'
                        },
                        {
                          label: 'Media Pressure',
                          key: 'mediaPressure',
                          tooltip: 'Media criticism affects player morale and team dynamics.'
                        },
                        {
                          label: 'Progressive Fatigue',
                          key: 'progressiveFatigue',
                          tooltip: 'Players get tired over the course of a season, affecting performance and injury risk.'
                        },
                        {
                          label: 'Realistic Injuries',
                          key: 'realisticInjuries',
                          tooltip: 'Injuries occur based on real-world probabilities and player injury history.'
                        },
                        {
                          label: 'Dynamic Player Progression',
                          key: 'dynamicPlayerProgression',
                          tooltip: 'Player development is influenced by playing time, performance, and age.'
                        }
                      ].map(({label, key, tooltip}) => (
                        <div key={key} className="flex items-center justify-between group">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id={`realism-${key}`}
                              checked={gameConfig.realism[key]}
                              onChange={() => {
                                setGameConfig({
                                  ...gameConfig,
                                  realism: {
                                    ...gameConfig.realism,
                                    [key]: !gameConfig.realism[key]
                                  }
                                });
                              }}
                              className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-orange-500 focus:ring-orange-500 focus:ring-offset-slate-900 focus:ring-offset-2 cursor-pointer"
                            />
                            <label 
                              htmlFor={`realism-${key}`}
                              className="ml-3 text-sm text-slate-200 cursor-pointer hover:text-white transition-colors"
                            >
                              {label}
                            </label>
                            <SettingsTooltip content={tooltip} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </WidgetCard>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <WidgetCard
                  title="League Name"
                  icon={Users}
                  color="from-blue-500 to-cyan-500"
                  description="Name of your football league"
                  stats={gameConfig.leagueName}
                >
                  <Input
                    value={gameConfig.leagueName}
                    onChange={(e) => setGameConfig({...gameConfig, leagueName: e.target.value})}
                    className="bg-slate-800/50 border-slate-700 text-white"
                    placeholder="Enter league name"
                  />
                </WidgetCard>

                <WidgetCard
                  title="League Size"
                  icon={Users}
                  color="from-blue-500 to-cyan-500"
                  description="Number of teams in your league"
                  stats={LEAGUE_SIZES.find(s => s.id === gameConfig.leagueSize)?.label || 'Medium'}
                >
                  <Select
  value={gameConfig.leagueSize}
  onValueChange={handleLeagueSizeChange}
>
  <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
    <SelectValue placeholder="Select league size" />
  </SelectTrigger>
  <SelectContent className="bg-slate-800 border-slate-700">
    {LEAGUE_SIZES.map((size) => (
      <SelectItem key={size.id} value={size.id}>
        {size.label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
                </WidgetCard>
              </div>

              <div className="space-y-4">
                <WidgetCard
                  title="Game Difficulty"
                  icon={Gamepad2}
                  color="from-purple-500 to-pink-500"
                  description="Set the difficulty level"
                  stats={GAME_DIFFICULTY.find(d => d.id === gameConfig.difficulty)?.label || 'Intermediate'}
                >
                  <Select
                    value={gameConfig.difficulty}
                    onValueChange={(value) => setGameConfig({...gameConfig, difficulty: value})}
                  >
                    <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      {GAME_DIFFICULTY.map((difficulty) => (
                        <SelectItem key={difficulty.id} value={difficulty.id}>
                          <div>
                            <div className="font-medium">{difficulty.label}</div>
                            <div className="text-xs text-slate-400">{difficulty.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </WidgetCard>
              </div>
            </div>
          </div>
        );
{showTeamManagement && (
  <WidgetCard
    title="League Teams"
    icon={Users}
    color="from-green-500 to-emerald-500"
    description={`${teams.length} teams in your league`}
  >
    <div className="space-y-2 max-h-60 overflow-y-auto">
      {teams.map((team) => (
        <div 
          key={team.id} 
          className="p-2 bg-slate-800/50 rounded flex justify-between items-center"
        >
          <div>
            <div className="font-medium">{team.name}</div>
            <div className="text-xs text-slate-400">
              {team.city} • {team.abbreviation}
            </div>
          </div>
        </div>
      ))}
    </div>
  </WidgetCard>
)}

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <WidgetCard 
                title="Theme"
                icon={Palette}
                color="from-purple-500 to-pink-500"
                description="Customize the look and feel"
                stats={gameConfig.display.colorScheme === 'system' ? 'System' : gameConfig.display.colorScheme === 'dark' ? 'Dark' : 'Light'}
                onSettingsChange={() => {
                  // Save changes if needed
                }}
              >
                <div className="space-y-6">
                  {/* Color Scheme */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-200 mb-3">Color Scheme</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'light', label: 'Light', icon: '☀️' },
                        { id: 'dark', label: 'Dark', icon: '🌙' },
                        { id: 'system', label: 'System', icon: '🖥️' }
                      ].map((scheme) => (
                        <button
                          key={scheme.id}
                          onClick={() => {
                            setGameConfig({
                              ...gameConfig,
                              display: {
                                ...gameConfig.display,
                                colorScheme: scheme.id
                              }
                            });
                          }}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            gameConfig.display.colorScheme === scheme.id
                              ? 'border-purple-500 bg-purple-500/10'
                              : 'border-slate-700 hover:border-slate-600'
                          }`}
                        >
                          <span className="text-2xl mb-1 block">{scheme.icon}</span>
                          <span className="text-sm">{scheme.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accent Color */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-200 mb-3">Accent Color</h4>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { id: 'purple', color: 'bg-gradient-to-br from-purple-500 to-pink-500' },
                        { id: 'blue', color: 'bg-gradient-to-br from-blue-500 to-cyan-500' },
                        { id: 'green', color: 'bg-gradient-to-br from-green-500 to-emerald-500' },
                        { id: 'orange', color: 'bg-gradient-to-br from-orange-500 to-red-500' },
                        { id: 'indigo', color: 'bg-gradient-to-br from-indigo-500 to-purple-600' }
                      ].map((color) => (
                        <button
                          key={color.id}
                          onClick={() => {
                            setGameConfig({
                              ...gameConfig,
                              display: {
                                ...gameConfig.display,
                                accentColor: color.id
                              }
                            });
                          }}
                          className={`h-10 rounded-lg ${color.color} ${
                            gameConfig.display.accentColor === color.id ? 'ring-2 ring-offset-2 ring-offset-slate-900 ring-white' : ''
                          }`}
                          aria-label={`${color.id} theme`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Font Family */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-200 mb-3">Font Family</h4>
                    <Select
                      value={gameConfig.display.fontFamily || 'inter'}
                      onValueChange={(value) => {
                        setGameConfig({
                          ...gameConfig,
                          display: {
                            ...gameConfig.display,
                            fontFamily: value
                          }
                        });
                      }}
                    >
                      <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                        <SelectValue placeholder="Select font" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        <SelectItem value="inter" className="font-sans">Inter (Default)</SelectItem>
                        <SelectItem value="sans" className="font-sans">System UI</SelectItem>
                        <SelectItem value="serif" className="font-serif">Serif</SelectItem>
                        <SelectItem value="mono" className="font-mono">Monospace</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* UI Density */}
                  <div>
                    <h4 className="text-sm font-medium text-slate-200 mb-3">UI Density</h4>
                    <div className="flex space-x-2">
                      {[
                        { id: 'compact', label: 'Compact' },
                        { id: 'normal', label: 'Normal' },
                        { id: 'comfortable', label: 'Comfortable' }
                      ].map((density) => (
                        <button
                          key={density.id}
                          onClick={() => {
                            setGameConfig({
                              ...gameConfig,
                              display: {
                                ...gameConfig.display,
                                density: density.id
                              }
                            });
                          }}
                          className={`px-3 py-1.5 text-sm rounded-md ${
                            gameConfig.display.density === density.id
                              ? 'bg-purple-500 text-white'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {density.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Display Options */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-slate-200">Show Player Ratings</h4>
                        <p className="text-xs text-slate-400">Display player ratings on cards and rosters</p>
                      </div>
                      <Switch
                        checked={gameConfig.display.showPlayerRatings}
                        onCheckedChange={(checked) =>
                          setGameConfig({
                            ...gameConfig,
                            display: {
                              ...gameConfig.display,
                              showPlayerRatings: checked
                            }
                          })
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <h4 className="text-sm font-medium text-slate-200">Animations</h4>
                        <p className="text-xs text-slate-400">Enable/disable UI animations</p>
                      </div>
                      <Switch
                        checked={gameConfig.display.animationsEnabled !== false}
                        onCheckedChange={(checked) =>
                          setGameConfig({
                            ...gameConfig,
                            display: {
                              ...gameConfig.display,
                              animationsEnabled: checked
                            }
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </WidgetCard>
            </div>

            <WidgetCard
              title="Edit Teams"
              icon={Users}
              color="from-indigo-500 to-purple-500"
              description="Manage teams in your league"
              stats={`${teams.length} teams`}
            >
              <div className="space-y-4">
                {isEditingTeam ? (
                  <div className="space-y-3 p-3 bg-slate-800/30 rounded-lg">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">{currentTeam ? 'Edit Team' : 'Add New Team'}</h4>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setIsEditingTeam(false);
                          setCurrentTeam(null);
                          setTeamForm({ name: '', city: '', abbreviation: '' });
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <Input
                        placeholder="Team Name"
                        value={teamForm.name}
                        onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
                        className="bg-slate-800/50 border-slate-700 text-white"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="City"
                          value={teamForm.city}
                          onChange={(e) => setTeamForm({...teamForm, city: e.target.value})}
                          className="bg-slate-800/50 border-slate-700 text-white"
                        />
                        <Input
                          placeholder="ABR"
                          value={teamForm.abbreviation}
                          onChange={(e) => setTeamForm({...teamForm, abbreviation: e.target.value.toUpperCase()})}
                          maxLength={3}
                          className="bg-slate-800/50 border-slate-700 text-white"
                        />
                      </div>
                      <Button
                        onClick={() => {
                          if (currentTeam) {
                            // Update existing team
                            setTeams(teams.map(t => 
                              t.id === currentTeam.id ? { ...teamForm, id: currentTeam.id } : t
                            ));
                          } else {
                            // Add new team
                            setTeams([...teams, { ...teamForm, id: `team-${teams.length}` }]);
                          }
                          setIsEditingTeam(false);
                          setCurrentTeam(null);
                          setTeamForm({ name: '', city: '', abbreviation: '' });
                        }}
                        className="w-full"
                        disabled={!teamForm.name || !teamForm.city || !teamForm.abbreviation}
                      >
                        {currentTeam ? 'Update Team' : 'Add Team'}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">League Teams</h4>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setCurrentTeam(null);
                          setTeamForm({ name: '', city: '', abbreviation: '' });
                          setIsEditingTeam(true);
                        }}
                      >
                        <Plus className="h-4 w-4 mr-1" /> Add Team
                      </Button>
                    </div>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {teams.map((team) => (
                        <div 
                          key={team.id} 
                          className="p-2 bg-slate-800/30 rounded flex justify-between items-center group"
                        >
                          <div>
                            <div className="font-medium">{team.name}</div>
                            <div className="text-xs text-slate-400">
                              {team.city} • {team.abbreviation}
                            </div>
                          </div>
                          <div className="flex space-x-1 opacity-0 group-hover:opacity-100">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-7 w-7"
                              onClick={() => {
                                setCurrentTeam(team);
                                setTeamForm({
                                  name: team.name,
                                  city: team.city,
                                  abbreviation: team.abbreviation
                                });
                                setIsEditingTeam(true);
                              }}
                            >
                              <Settings className="h-3.5 w-3.5" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-7 w-7 text-red-500 hover:text-red-400"
                              onClick={() => {
                                setTeams(teams.filter(t => t.id !== team.id));
                              }}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 6h18"></path>
                                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                              </svg>
                            </Button>
                          </div>
                        </div>
                      ))}
                      {teams.length === 0 && (
                        <div className="text-center py-4 text-slate-500">
                          No teams added yet. Click 'Add Team' to get started.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </WidgetCard>
          </div>
        );

      default:
        return null;
    }
  };

  // Move TeamEditModal component definition before the return statement
  const TeamEditModal = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-slate-800 p-6 rounded-lg w-full max-w-md">
        <h3 className="text-xl font-bold mb-4">
          {currentTeam ? 'Edit Team' : 'Add New Team'}
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <Input
              value={teamForm.city}
              onChange={(e) => setTeamForm({...teamForm, city: e.target.value})}
              placeholder="City name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Team Name</label>
            <Input
              value={teamForm.name}
              onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
              placeholder="Team name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Abbreviation</label>
            <Input
              value={teamForm.abbreviation}
              onChange={(e) => setTeamForm({...teamForm, abbreviation: e.target.value.toUpperCase()})}
              placeholder="ABC"
              maxLength={3}
              className="w-20"
            />
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              variant="outline"
              onClick={() => {
                setIsEditingTeam(false);
                setCurrentTeam(null);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (currentTeam) {
                  setTeams(teams.map(t => 
                    t.id === currentTeam.id ? { ...teamForm, id: currentTeam.id } : t
                  ));
                } else {
                  setTeams([...teams, { ...teamForm, id: `team-${Date.now()}` }]);
                }
                setIsEditingTeam(false);
                setCurrentTeam(null);
                setTeamForm({ name: '', city: '', abbreviation: '' });
              }}
            >
              {currentTeam ? 'Update' : 'Add'} Team
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center mb-8">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate(-1)}
            className="mr-4"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold">New Game Setup</h1>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex flex-col items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= step 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {step}
              </div>
              <span className="mt-2 text-sm text-slate-400">
                {step === 1 ? 'Team' : step === 2 ? 'League' : 'Settings'}
              </span>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-slate-800/50 rounded-xl p-6 mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderStepWidgets()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevStep}
            disabled={currentStep === 1}
            className="flex items-center"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          
          {currentStep < 3 ? (
            <Button 
              onClick={handleNextStep}
              className="flex items-center"
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button 
              onClick={handleStartGame}
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700 flex items-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Starting...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Start Game
                </>
              )}
            </Button>
          )}
        </div>

        {/* Team Edit Modal */}
        {isEditingTeam && <TeamEditModal />}
      </div>
    </div>
  );
};

export default GameSetup;
