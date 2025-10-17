import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame, offseasonPhases } from '@/context/GameContext';
import { 
  Shield, Home, Users, Award, Settings, ChevronsRight, ChevronsLeft,
  HeartHandshake, UserPlus, Trophy, Dumbbell, PlayCircle, BookOpen, Search, DollarSign, Lock, CalendarDays
} from 'lucide-react';

const NavItem = ({ to, icon: Icon, children, isCollapsed, isDisabled = false }) => {
  const linkContent = (
    <>
      <Icon className={`w-5 h-5 flex-shrink-0 ${isDisabled ? 'text-slate-600' : ''}`} />
      <AnimatePresence>
        {!isCollapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className={`whitespace-nowrap overflow-hidden ${isDisabled ? 'text-slate-500' : ''}`}
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
      {isDisabled && !isCollapsed && <Lock className="w-4 h-4 text-slate-600 ml-auto" />}
    </>
  );

  if (isDisabled) {
    return (
      <div className="flex items-center gap-4 px-4 py-2.5 rounded-lg text-slate-600 cursor-not-allowed">
        {linkContent}
      </div>
    );
  }

  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-4 px-4 py-2.5 rounded-lg transition-colors duration-200 ${
          isActive
            ? 'bg-purple-600/20 text-purple-300'
            : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
        }`
      }
    >
      {linkContent}
    </NavLink>
  );
};

const NavSection = ({ title, isCollapsed, children }) => (
  <div className="space-y-1">
    <AnimatePresence>
      {!isCollapsed && (
        <motion.h3
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="px-4 pt-4 pb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider"
        >
          {title}
        </motion.h3>
      )}
    </AnimatePresence>
    {children}
  </div>
);


const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { currentPhaseIndex, isSeasonActive } = useGame();

  const offseasonNavItems = [
    { to: "/offseason/resigning", icon: HeartHandshake, label: "Resigning", phase: 0 },
    { to: "/offseason/free-agency", icon: UserPlus, label: "Free Agency", phase: 1 },
    { to: "/offseason/draft", icon: Trophy, label: "Draft", phase: 2 },
    { to: "/offseason/training-camp", icon: Dumbbell, label: "Training Camp", phase: 3 },
    { to: "/offseason/preseason", icon: PlayCircle, label: "Preseason", phase: 4 },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? '5rem' : '16rem' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="bg-slate-900/70 backdrop-blur-lg border-r border-slate-800 flex flex-col"
    >
      <div className={`flex items-center gap-4 px-4 py-4 border-b border-slate-800 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-2 overflow-hidden">
            <Shield className="w-8 h-8 text-purple-400 flex-shrink-0" />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="font-bold text-lg whitespace-nowrap bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  NFL GM Sim
                </motion.span>
              )}
            </AnimatePresence>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto no-scrollbar p-2 space-y-4">
        <NavSection title="Main" isCollapsed={isCollapsed}>
          <NavItem to="/" icon={Home} isCollapsed={isCollapsed}>Dashboard</NavItem>
        </NavSection>

        <NavSection title="Management" isCollapsed={isCollapsed}>
          <NavItem to="/team" icon={Users} isCollapsed={isCollapsed}>My Team</NavItem>
          <NavItem to="/feature/full-roster" icon={Users} isCollapsed={isCollapsed}>Roster</NavItem>
          <NavItem to="/finances" icon={DollarSign} isCollapsed={isCollapsed}>Finances</NavItem>
        </NavSection>

        {isSeasonActive ? (
          <NavSection title="Season" isCollapsed={isCollapsed}>
            <NavItem to="/season" icon={CalendarDays} isCollapsed={isCollapsed}>Season</NavItem>
            <NavItem to="/game-sim" icon={Award} isCollapsed={isCollapsed}>Game Simulator</NavItem>
          </NavSection>
        ) : (
          <NavSection title="Offseason" isCollapsed={isCollapsed}>
            {offseasonNavItems.map(item => (
              <NavItem 
                key={item.to}
                to={item.to}
                icon={item.icon}
                isCollapsed={isCollapsed}
                isDisabled={item.phase > currentPhaseIndex && currentPhaseIndex < offseasonPhases.length}
              >
                {item.label}
              </NavItem>
            ))}
          </NavSection>
        )}

        <NavSection title="League" isCollapsed={isCollapsed}>
            <NavItem to="/league/overview" icon={BookOpen} isCollapsed={isCollapsed}>League Overview</NavItem>
            <NavItem to="/league/scouting" icon={Search} isCollapsed={isCollapsed}>Team Scouting</NavItem>
        </NavSection>
      </nav>

      <div className="p-2 border-t border-slate-800">
        <NavItem to="/settings" icon={Settings} isCollapsed={isCollapsed}>Settings</NavItem>
        <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center gap-4 w-full px-4 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 transition-colors"
        >
            {isCollapsed ? <ChevronsRight className="w-5 h-5"/> : <ChevronsLeft className="w-5 h-5"/>}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;