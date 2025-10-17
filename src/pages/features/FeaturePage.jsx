
import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Construction } from 'lucide-react';
import {
    Users, ClipboardList, BarChart2, Heart, Crosshair, Siren as Whistle,
    DollarSign, FileText, TrendingUp, AlertTriangle, HeartHandshake, Smile, Users2,
    Briefcase, GitBranch, RefreshCw, UserCheck, Trophy, Search, Gamepad2, TrendingDown,
    Activity, Target, SlidersHorizontal, PlayCircle, Scissors, Grab, Calendar
} from 'lucide-react';

const featureDetails = {
    'full-roster': { title: 'Full Roster', icon: Users, description: "Here you can view all players on your current roster, manage their contracts, and see their key attributes." },
    'depth-chart': { title: 'Depth Chart', icon: ClipboardList, description: "Set and manage your team's depth chart for offense, defense, and special teams." },
    'player-stats': { title: 'Player Stats', icon: BarChart2, description: "Dive deep into detailed statistics for every player on your team, for the current season and their entire career." },
    'coaching-staff': { title: 'Coaching Staff', icon: Whistle, description: "Hire and fire coaches, manage your coaching tree, and develop your staff to improve player performance." },
    'injury-report': { title: 'Injury Report', icon: Heart, description: "Track player injuries, view recovery timelines, and manage your injured reserve list." },
    'scheme-fit': { title: 'Scheme Fit', icon: Crosshair, description: "Analyze how well your players fit your offensive and defensive schemes to maximize team performance." },
    'salary-cap-central': { title: 'Salary Cap Central', icon: DollarSign, description: "A complete overview of your team's salary cap situation, including current space, future commitments, and dead money." },
    'player-contracts': { title: 'Player Contracts', icon: FileText, description: "View all active player contracts, including salary, bonus details, and contract length." },
    'cap-projections': { title: 'Cap Projections', icon: TrendingUp, description: "Forecast your future cap health and financial flexibility over the next several seasons." },
    'financial-risk': { title: 'Financial Risk', icon: AlertTriangle, description: "Model the long-term impact of contracts, analyze potential cap penalties, and assess overall financial risk." },
    'expiring-contracts': { title: 'Expiring Contracts', icon: Users, description: "Review all players with contracts expiring at the end of the season." },
    'contract-negotiations': { title: 'Contract Negotiations', icon: HeartHandshake, description: "Engage in detailed negotiations to re-sign your key players before they hit free agency." },
    'player-morale': { title: 'Player Morale', icon: Smile, description: "Track player happiness, which can affect performance and contract demands. Manage the locker room chemistry." },
    'staff-chemistry': { title: 'Staff Chemistry', icon: Users2, description: "Monitor the cohesion of your coaching staff. High chemistry can boost player development and in-game performance." },
    'available-free-agents': { title: 'Available Free Agents', icon: Users, description: "Scout and sign players from the open market. Filter by position, age, and overall rating." },
    'negotiation-tree': { title: 'Negotiation Tree', icon: GitBranch, description: "Experience branching dialogue options when negotiating with free agents and their agents." },
    'trade-block': { title: 'Trade Block', icon: RefreshCw, description: "Explore trade opportunities with other teams, put players on the block, and field offers." },
    'market-trends': { title: 'Market Trends', icon: TrendingUp, description: "Analyze average salaries by position to understand the free agent market and make competitive offers." },
    'agent-dynamics': { title: 'Agent Dynamics', icon: UserCheck, description: "Build relationships with player agents. Different agents have different negotiation styles and demands." },
    'live-nfl-draft': { title: 'Live NFL Draft', icon: Trophy, description: "Participate in the annual 7-round player draft. Make your selections when you're on the clock." },
    'prospect-scouting': { title: 'Prospect Scouting', icon: Search, description: "Review your final scouting reports on hundreds of draft prospects, including grades, combine results, and pro-day data." },
    'my-draft-board': { title: 'My Draft Board', icon: FileText, description: "Create and manage your ranked list of prospects. Drag and drop players to create your perfect draft board." },
    'combine-simulator': { title: 'Combine Simulator', icon: Gamepad2, description: "Run drills and interviews for prospects before the draft to uncover hidden gems and red flags." },
    'post-draft-roster': { title: 'Post-Draft Roster', icon: Users, description: "See how your new rookie class fits into your depth chart and impacts your team's overall rating." },
    'rookie-salary-pool': { title: 'Rookie Salary Pool', icon: Briefcase, description: "Project the salary cap impact of your draft class after signing them to their rookie contracts." },
    'practice-management': { title: 'Practice Management', icon: Activity, description: "Run drills and focus training to improve specific player skills and attributes during training camp." },
    'mentorship-system': { title: 'Mentorship System', icon: Users, description: "Pair veteran players with rookies to accelerate development and pass on valuable traits." },
    'player-development': { title: 'Player Development', icon: Target, description: "Focus training resources on specific players and skill areas to guide their growth." },
    'position-battles': { title: 'Position Battles', icon: ClipboardList, description: "Track key competitions on the depth chart during training camp and preseason to determine your starters." },
    'training-intensity': { title: 'Training Intensity', icon: SlidersHorizontal, description: "Balance player development with injury risk by setting the overall intensity of your training camp." },
    'training-mini-games': { title: 'Training Mini-Games', icon: Gamepad2, description: "Play interactive drills to get a hands-on boost for player stats and development." },
    'preseason-games': { title: 'Preseason Games', icon: PlayCircle, description: "Play or simulate your four preseason games to evaluate bubble players and test your schemes." },
    'live-game-simulator': { title: 'Live Game Simulator', icon: Gamepad2, description: "Watch your games play out with a detailed play-by-play feed and make tactical adjustments in real-time." },
    'final-roster-cuts': { title: 'Final Roster Cuts', icon: Scissors, description: "Make the tough decisions and trim your roster from 90 players down to the final 53-man roster." },
    'retirement-watchlist': { title: 'Retirement Watchlist', icon: TrendingDown, description: "Predict and prepare for potential veteran retirements at the end of the season." },
    'practice-squad': { title: 'Practice Squad', icon: Users, description: "Assemble your 16-player practice squad from players who didn't make the final 53-man roster." },
    'practice': { title: 'Weekly Practice', icon: Activity, description: "Run weekly drills during the regular season to develop players and prepare for your next opponent." },
    'waiver-wire': { title: 'Waiver Wire', icon: Grab, description: "Claim players who have been released by other teams to improve your roster mid-season." },
    'view-standings': { title: 'League Standings', icon: Calendar, description: "Check division, conference, and overall league standings, updated weekly." },
    'team-profiles': { title: 'Team Profiles', icon: Users, description: "View the roster strength, schemes, and salary cap situation for all 31 other teams in the league." },
    'league-leaders': { title: 'League Leaders', icon: BarChart2, description: "Track the top performers across the league by various statistical categories, sortable by week or season." },
    'power-rankings': { title: 'Power Rankings', icon: TrendingUp, description: "AI-generated weekly team rankings based on performance, strength of schedule, and other factors." },
    'opponent-tendencies': { title: 'Opponent Tendencies', icon: Crosshair, description: "Analyze the run/pass ratios, blitz frequency, formation usage, and other tendencies of your upcoming opponents." },
    'rivalry-tracker': { title: 'Rivalry Tracker', icon: Trophy, description: "Highlight historic matchups, track all-time win/loss records, and view memorable moments against your biggest rivals." },
};


const FeaturePage = () => {
    const { featureId } = useParams();
    const navigate = useNavigate();
    const feature = featureDetails[featureId] || { title: 'Feature Not Found', icon: Construction, description: 'The requested feature does not exist.' };
    const Icon = feature.icon;

    return (
        <>
            <Helmet>
                <title>{feature.title} - NFL GM Simulator</title>
                <meta name="description" content={feature.description} />
            </Helmet>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                <div>
                    <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                    </Button>
                    <div className="flex items-center gap-4">
                        <Icon className="w-10 h-10 text-purple-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                            {feature.title}
                        </h1>
                    </div>
                </div>

                <div className="glass-effect rounded-2xl p-8 min-h-[60vh] flex flex-col items-center justify-center text-center">
                    <Construction className="w-24 h-24 text-yellow-400 mb-6" />
                    <h2 className="text-3xl font-bold mb-2">Page Under Construction</h2>
                    <p className="text-slate-400 max-w-lg mb-4">{feature.description}</p>
                    <p className="text-slate-300 max-w-lg">
                        This dedicated page is coming soon! You can request to have this page built out in your next prompt. 🚀
                    </p>
                </div>
            </motion.div>
        </>
    );
};

export default FeaturePage;
  