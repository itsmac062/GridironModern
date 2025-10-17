import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import MainLayout from '@/components/layout/MainLayout';
import { GameProvider } from '@/context/GameContext';
import ProtectedRoute from '@/components/ProtectedRoute';

// Pages
import MainScreen from '@/pages/MainScreen';
import DashboardPage from '@/pages/DashboardPage';
import TeamManager from '@/components/TeamManager';
import FinancesPage from '@/pages/FinancesPage';
import LeagueOverviewPage from '@/pages/LeagueOverviewPage';
import TeamScoutingPage from '@/pages/TeamScoutingPage';
import GameSimulatorPage from '@/pages/GameSimulatorPage';
import SettingsPage from '@/pages/SettingsPage';
import SeasonPage from '@/pages/SeasonPage';
import LeagueNewsPage from '@/pages/LeagueNewsPage';
import FeaturePage from '@/pages/features/FeaturePage';
import GameSetup from '@/pages/GameSetup';

// Offseason Pages
import ResigningPage from '@/pages/offseason/ResigningPage';
import FreeAgencyPage from '@/pages/offseason/FreeAgencyPage';
import DraftPage from '@/pages/offseason/DraftPage';
import TrainingCampPage from '@/pages/offseason/TrainingCampPage';
import PreseasonPage from '@/pages/offseason/PreseasonPage';
import SeasonCompletePage from '@/pages/offseason/SeasonCompletePage';

// Feature Pages
import FullRosterPage from '@/pages/features/FullRosterPage';
import DepthChartPage from '@/pages/features/DepthChartPage';
import PlayerStatsPage from '@/pages/features/PlayerStatsPage';
import CoachingStaffPage from '@/pages/features/CoachingStaffPage';
import InjuryReportPage from '@/pages/features/InjuryReportPage';
import SchemeFitPage from '@/pages/features/SchemeFitPage';
import SalaryCapCentralPage from '@/pages/features/SalaryCapCentralPage';
import PlayerContractsPage from '@/pages/features/PlayerContractsPage';
import CapProjectionsPage from '@/pages/features/CapProjectionsPage';
import FinancialRiskPage from '@/pages/features/FinancialRiskPage';
import SeasonArchivesPage from '@/pages/features/SeasonArchivesPage';
import ChampionshipTimelinePage from '@/pages/features/ChampionshipTimelinePage';
import FranchiseLegacyPage from '@/pages/features/FranchiseLegacyPage';
import HallOfFamePage from '@/pages/features/HallOfFamePage';
import TeamProfilesPage from '@/pages/features/TeamProfilesPage';
import LeagueLeadersPage from '@/pages/features/LeagueLeadersPage';
import PowerRankingsPage from '@/pages/features/PowerRankingsPage';
import OpponentTendenciesPage from '@/pages/features/OpponentTendenciesPage';
import ScoutingProspectsPage from '@/pages/features/ScoutingProspectsPage';
import MyDraftBoardPage from '@/pages/features/MyDraftBoardPage';
import RivalryTrackerPage from '@/pages/features/RivalryTrackerPage';
import ExpiringContractsPage from '@/pages/features/ExpiringContractsPage';
import ContractNegotiationsPage from '@/pages/features/ContractNegotiationsPage';
import PlayerMoralePage from '@/pages/features/PlayerMoralePage';
import StaffChemistryPage from '@/pages/features/StaffChemistryPage';
import AvailableFreeAgentsPage from '@/pages/features/AvailableFreeAgentsPage';
import TradeBlockPage from '@/pages/features/TradeBlockPage';
import MarketTrendsPage from '@/pages/features/MarketTrendsPage';
import AgentDynamicsPage from '@/pages/features/AgentDynamicsPage';
import FanSentimentPage from '@/pages/features/FanSentimentPage';
import NegotiationTreePage from '@/pages/features/NegotiationTreePage';
import LiveDraftPage from '@/pages/features/LiveDraftPage';
import PostDraftRosterPage from '@/pages/features/PostDraftRosterPage';
import RookieSalaryPoolPage from '@/pages/features/RookieSalaryPoolPage';
import CombineResultsPage from '@/pages/features/CombineResultsPage';
import CombineSimulatorPage from '@/pages/features/CombineSimulatorPage';
import PracticeManagementPage from '@/pages/features/PracticeManagementPage';
import MentorshipSystemPage from '@/pages/features/MentorshipSystemPage';
import PlayerDevelopmentPage from '@/pages/features/PlayerDevelopmentPage';
import PositionBattlesPage from '@/pages/features/PositionBattlesPage';
import TrainingIntensityPage from '@/pages/features/TrainingIntensityPage';
import TrainingMiniGamesPage from '@/pages/features/TrainingMiniGamesPage';
import PreseasonGamesPage from '@/pages/features/PreseasonGamesPage';
import FinalRosterCutsPage from '@/pages/features/FinalRosterCutsPage';
import RetirementWatchlistPage from '@/pages/features/RetirementWatchlistPage';
import PracticeSquadPage from '@/pages/features/PracticeSquadPage';
import WaiverWirePage from '@/pages/features/WaiverWirePage';
import PracticePage from '@/pages/features/PracticePage';
import ViewStandingsPage from '@/pages/features/ViewStandingsPage'; 

// Feature routes configuration
const featureRoutes = [
  { path: 'full-roster', element: <FullRosterPage /> },
  { path: 'depth-chart', element: <DepthChartPage /> },
  { path: 'player-stats', element: <PlayerStatsPage /> },
  { path: 'coaching-staff', element: <CoachingStaffPage /> },
  { path: 'injury-report', element: <InjuryReportPage /> },
  { path: 'scheme-fit', element: <SchemeFitPage /> },
  { path: 'salary-cap-central', element: <SalaryCapCentralPage /> },
  { path: 'player-contracts', element: <PlayerContractsPage /> },
  { path: 'cap-projections', element: <CapProjectionsPage /> },
  { path: 'financial-risk', element: <FinancialRiskPage /> },
  { path: 'season-archives', element: <SeasonArchivesPage /> },
  { path: 'championship-timeline', element: <ChampionshipTimelinePage /> },
  { path: 'franchise-legacy', element: <FranchiseLegacyPage /> },
  { path: 'hall-of-fame', element: <HallOfFamePage /> },
  { path: 'team-profiles', element: <TeamProfilesPage /> },
  { path: 'league-leaders', element: <LeagueLeadersPage /> },
  { path: 'power-rankings', element: <PowerRankingsPage /> },
  { path: 'opponent-tendencies', element: <OpponentTendenciesPage /> },
  { path: 'prospect-scouting', element: <ScoutingProspectsPage /> },
  { path: 'my-draft-board', element: <MyDraftBoardPage /> },
  { path: 'combine-simulator', element: <CombineSimulatorPage /> },
  { path: 'rivalry-tracker', element: <RivalryTrackerPage /> },
  { path: 'expiring-contracts', element: <ExpiringContractsPage /> },
  { path: 'contract-negotiations', element: <ContractNegotiationsPage /> },
  { path: 'player-morale', element: <PlayerMoralePage /> },
  { path: 'staff-chemistry', element: <StaffChemistryPage /> },
  { path: 'available-free-agents', element: <AvailableFreeAgentsPage /> },
  { path: 'trade-block', element: <TradeBlockPage /> },
  { path: 'market-trends', element: <MarketTrendsPage /> },
  { path: 'agent-dynamics', element: <AgentDynamicsPage /> },
  { path: 'fan-sentiment', element: <FanSentimentPage /> },
  { path: 'negotiation-tree', element: <NegotiationTreePage /> },
  { path: 'live-draft', element: <LiveDraftPage /> },
  { path: 'post-draft-roster', element: <PostDraftRosterPage /> },
  { path: 'rookie-salary-pool', element: <RookieSalaryPoolPage /> },
  { path: 'combine-results', element: <CombineResultsPage /> },
  { path: 'practice-management', element: <PracticeManagementPage /> },
  { path: 'mentorship-system', element: <MentorshipSystemPage /> },
  { path: 'player-development', element: <PlayerDevelopmentPage /> },
  { path: 'position-battles', element: <PositionBattlesPage /> },
  { path: 'training-intensity', element: <TrainingIntensityPage /> },
  { path: 'training-mini-games', element: <TrainingMiniGamesPage /> },
  { path: 'preseason-games', element: <PreseasonGamesPage /> },
  { path: 'final-roster-cuts', element: <FinalRosterCutsPage /> },
  { path: 'retirement-watchlist', element: <RetirementWatchlistPage /> },
  { path: 'practice-squad', element: <PracticeSquadPage /> },
  { path: 'waiver-wire', element: <WaiverWirePage /> },
  { path: 'practice', element: <PracticePage /> },
  { path: 'view-standings', element: <ViewStandingsPage /> },
  { path: 'live-game-simulator', element: <GameSimulatorPage /> }
];

// ... (keep all your imports the same) ...

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>NFL GM Simulator</title>
        <meta name="description" content="The ultimate NFL General Manager experience. Build a dynasty through smart decisions in every phase of team management." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap" rel="stylesheet" />
      </Helmet>
      
      <GameProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Navigate to="/main" replace />} />
          <Route path="/main" element={<MainScreen />} />
          
          {/* Game Setup route */}
          <Route path="/game-setup" element={<GameSetup />} />
        
          {/* Protected routes with MainLayout */}
          <Route path="/team-hub/:gameId" element={
            <ProtectedRoute>
              <MainLayout>
                <DashboardPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/roster" element={
            <ProtectedRoute>
              <MainLayout>
                <FullRosterPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/depth-chart" element={
            <ProtectedRoute>
              <MainLayout>
                <DepthChartPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/season" element={
            <ProtectedRoute isSeasonRequired={true}>
              <MainLayout>
                <SeasonPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/team" element={
            <ProtectedRoute>
              <MainLayout>
                <TeamManager />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          {/* Other protected routes with the same pattern */}
          <Route path="/team-hub/:gameId/finances" element={
            <ProtectedRoute>
              <MainLayout>
                <FinancesPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/league/overview" element={
            <ProtectedRoute>
              <MainLayout>
                <LeagueOverviewPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/league/scouting" element={
            <ProtectedRoute>
              <MainLayout>
                <TeamScoutingPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/league/news" element={
            <ProtectedRoute>
              <MainLayout>
                <LeagueNewsPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/game-sim" element={
            <ProtectedRoute isSeasonRequired={true}>
              <MainLayout>
                <GameSimulatorPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/settings" element={
            <ProtectedRoute>
              <MainLayout>
                <SettingsPage />
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Feature routes */}
          {featureRoutes.map(({ path, element }) => (
            <Route 
              key={path} 
              path={`/team-hub/:gameId/feature/${path}`} 
              element={
                <ProtectedRoute>
                  <MainLayout>
                    {React.cloneElement(element, { key: path })}
                  </MainLayout>
                </ProtectedRoute>
              } 
            />
          ))}

          {/* Offseason routes */}
          <Route path="/team-hub/:gameId/offseason/resigning" element={
            <ProtectedRoute>
              <MainLayout>
                <ResigningPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/offseason/free-agency" element={
            <ProtectedRoute>
              <MainLayout>
                <FreeAgencyPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/offseason/draft" element={
            <ProtectedRoute>
              <MainLayout>
                <DraftPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/offseason/training-camp" element={
            <ProtectedRoute>
              <MainLayout>
                <TrainingCampPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/offseason/preseason" element={
            <ProtectedRoute>
              <MainLayout>
                <PreseasonPage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/team-hub/:gameId/offseason/season-complete" element={
            <ProtectedRoute>
              <MainLayout>
                <SeasonCompletePage />
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/main" replace />} />
        </Routes>
        <Toaster />
      </GameProvider>
    </HelmetProvider>
  );
}

export default App;