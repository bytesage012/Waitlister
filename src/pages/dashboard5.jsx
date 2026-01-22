import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Bell,
  TrendingUp, 
  Share2, 
  Zap, 
  Crown, 
  Star, 
  Gift, 
  Mail, 
  Settings,
  BarChart3,
  UserPlus,
  ArrowUp,
  ArrowDown,
  Check,
  Copy,
  Eye,
  EyeOff,
  Download,
  Filter,
  Search,
  Clock,
  Award,
  Target,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  RefreshCw,
  Sparkles
} from 'lucide-react';

const App = () => {
  // Platform state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: 'Quantum AI Launch',
      status: 'active',
      waitlistSize: 2547,
      referralRate: 42,
      viralityScore: 8.7,
      createdAt: '2024-01-15',
      goal: 10000,
      referralReward: 'Move up 10 spots + early access',
      referralRequirement: 5
    }
  ]);

  const [currentCampaign, setCurrentCampaign] = useState(0);
  const [waitlist, setWaitlist] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalSignups: 2547,
    dailyGrowth: 89,
    referralRate: 42,
    topReferrers: [
      { id: 1, email: 'sarah@example.com', referrals: 47, position: 1 },
      { id: 2, email: 'mike@example.com', referrals: 32, position: 2 },
      { id: 3, email: 'jessica@example.com', referrals: 28, position: 3 }
    ],
    growthData: [65, 78, 90, 81, 56, 55, 40, 75, 88, 92, 110, 125, 140, 156, 89]
  });

  const [referralSettings, setReferralSettings] = useState({
    reward: 'Move up 10 spots + early access',
    requirement: 5,
    customMessage: 'Join me on the waitlist and we both get early access!',
    autoEmails: true,
    leaderboard: true
  });

  // Simulate real-time waitlist growth
  useEffect(() => {
    const interval = setInterval(() => {
      setAnalytics(prev => ({
        ...prev,
        totalSignups: prev.totalSignups + Math.floor(Math.random() * 3),
        dailyGrowth: prev.dailyGrowth + Math.floor(Math.random() * 2)
      }));

      // Simulate new signups
      if (Math.random() > 0.7) {
        const newUser = {
          id: Date.now(),
          email: `user${Date.now()}@example.com`,
          position: analytics.totalSignups + 1,
          referrals: Math.floor(Math.random() * 10),
          referredBy: Math.random() > 0.5 ? 'sarah@example.com' : null,
          joinedAt: new Date().toISOString(),
          rewardEarned: Math.random() > 0.8
        };
        setWaitlist(prev => [newUser, ...prev.slice(0, 49)]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Initialize sample waitlist data
  useEffect(() => {
    const sampleWaitlist = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      email: `earlyadopter${i + 1}@example.com`,
      position: i + 1,
      referrals: Math.floor(Math.random() * 15),
      referredBy: i > 10 && Math.random() > 0.7 ? `user${Math.floor(Math.random() * 10)}@example.com` : null,
      joinedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      rewardEarned: Math.random() > 0.9
    })).sort((a, b) => a.position - b.position);

    setWaitlist(sampleWaitlist);
  }, []);

  // Campaign management
  const createCampaign = () => {
    const newCampaign = {
      id: campaigns.length + 1,
      name: `New Campaign ${campaigns.length + 1}`,
      status: 'draft',
      waitlistSize: 0,
      referralRate: 0,
      viralityScore: 0,
      createdAt: new Date().toISOString(),
      goal: 1000,
      referralReward: 'Move up 10 spots',
      referralRequirement: 5
    };
    setCampaigns(prev => [...prev, newCampaign]);
    setCurrentCampaign(campaigns.length);
  };

  // Referral system functions
  const generateReferralLink = (email) => {
    return `https://waitlister.com/join/${btoa(email)}?ref=waitlister`;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Show success notification
  };

  const calculateNewPosition = (currentPosition, referrals) => {
    const boost = Math.floor(referrals / referralSettings.requirement) * 10;
    return Math.max(1, currentPosition - boost);
  };

  // Analytics components
  const GrowthChart = ({ data }) => {
    const maxValue = Math.max(...data);
    
    return (
      <div className="flex items-end justify-between h-32 gap-1 px-2">
        {data.map((value, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div
              className="w-full bg-gradient-to-t from-green-500 to-emerald-600 rounded-t-lg transition-all duration-500 hover:opacity-80"
              style={{ height: `${(value / maxValue) * 100}%` }}
            />
            <span className="text-xs text-gray-500 mt-1">{index + 1}</span>
          </div>
        ))}
      </div>
    );
  };

  // Dashboard Page
  const DashboardPage = () => (
    <div className="space-y-6">
      {/* Campaign Header */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-cyan-500/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">{campaigns[currentCampaign].name}</h1>
            <p className="text-gray-400">Active Campaign • Launched {new Date(campaigns[currentCampaign].createdAt).toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-cyan-400">{campaigns[currentCampaign].waitlistSize.toLocaleString()}</div>
            <div className="text-gray-400">Waitlist Size</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
          <div 
            className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
            style={{ width: `${(campaigns[currentCampaign].waitlistSize / campaigns[currentCampaign].goal) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-400">
          <span>0</span>
          <span>Goal: {campaigns[currentCampaign].goal.toLocaleString()} signups</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Daily Growth</div>
              <div className="text-white font-semibold">+{analytics.dailyGrowth}</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Share2 className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Referral Rate</div>
              <div className="text-white font-semibold">{analytics.referralRate}%</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Zap className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Virality Score</div>
              <div className="text-white font-semibold">{campaigns[currentCampaign].viralityScore}/10</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Crown className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Top Referrer</div>
              <div className="text-white font-semibold">{analytics.topReferrers[0].referrals} people</div>
            </div>
          </div>
        </div>
      </div>

      {/* Growth Chart & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth Chart */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <h3 className="text-white font-semibold mb-6">Waitlist Growth</h3>
          <GrowthChart data={analytics.growthData} />
        </div>

        {/* Top Referrers */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Top Referrers</h3>
            <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {analytics.topReferrers.map((referrer, index) => (
              <div key={referrer.id} className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                    index === 1 ? 'bg-gray-500/20 text-gray-400' :
                    'bg-orange-500/20 text-orange-400'
                  }`}>
                    <Crown className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-white font-medium">{referrer.email}</div>
                    <div className="text-gray-400 text-sm">Position #{referrer.position}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">{referrer.referrals} referrals</div>
                  <div className="text-green-400 text-sm">+{Math.floor(referrer.referrals / 5) * 10} spots</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Waitlist Management Page
  const WaitlistPage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Waitlist Management</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search waitlist..."
              className="bg-gray-800 border border-gray-700 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
            />
          </div>
          <button className="p-2 bg-gray-800 rounded-xl border border-gray-700 hover:border-cyan-500 transition-colors">
            <Filter className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50">
        <div className="p-6 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-semibold">Waitlist Members</h3>
              <p className="text-gray-400">{waitlist.length} people waiting</p>
            </div>
            <button className="bg-cyan-500 text-white px-4 py-2 rounded-xl hover:bg-cyan-600 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-3">
            {waitlist.slice(0, 10).map(user => (
              <div key={user.id} className="flex items-center justify-between p-4 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <span className="text-cyan-400 font-semibold">#{user.position}</span>
                  </div>
                  <div>
                    <div className="text-white font-medium">{user.email}</div>
                    <div className="text-gray-400 text-sm flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      Joined {new Date(user.joinedAt).toLocaleDateString()}
                      {user.referredBy && (
                        <span className="text-green-400">• Referred by {user.referredBy}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-white font-semibold">{user.referrals} referrals</div>
                    <div className="text-cyan-400 text-sm">
                      Position: #{calculateNewPosition(user.position, user.referrals)}
                    </div>
                  </div>
                  {user.rewardEarned && (
                    <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30">
                      Reward Earned
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Referral System Page
  const ReferralPage = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Referral System</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Referral Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-6">Referral Program Settings</h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-white font-medium mb-2 block">Referral Reward</label>
                <input
                  type="text"
                  value={referralSettings.reward}
                  onChange={(e) => setReferralSettings(prev => ({ ...prev, reward: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                  placeholder="What do users get for referring friends?"
                />
              </div>

              <div>
                <label className="text-white font-medium mb-2 block">Referrals Required</label>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setReferralSettings(prev => ({ ...prev, requirement: Math.max(1, prev.requirement - 1) }))}
                    className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <div className="flex-1 text-center">
                    <div className="text-2xl font-bold text-cyan-400">{referralSettings.requirement}</div>
                    <div className="text-gray-400 text-sm">friends to refer</div>
                  </div>
                  <button 
                    onClick={() => setReferralSettings(prev => ({ ...prev, requirement: prev.requirement + 1 }))}
                    className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-white font-medium mb-2 block">Custom Message</label>
                <textarea
                  value={referralSettings.customMessage}
                  onChange={(e) => setReferralSettings(prev => ({ ...prev, customMessage: e.target.value }))}
                  rows="3"
                  className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 resize-none"
                  placeholder="Custom message for your referrals..."
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Auto-send Email Updates</div>
                  <div className="text-gray-400 text-sm">Notify users about their referral progress</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={referralSettings.autoEmails}
                    onChange={(e) => setReferralSettings(prev => ({ ...prev, autoEmails: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Preview & Share */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20">
            <h3 className="text-white font-semibold mb-4">Share Your Waitlist</h3>
            <div className="space-y-4">
              <div className="bg-gray-700/30 rounded-xl p-4">
                <div className="text-white font-medium mb-2">Your Referral Link</div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={generateReferralLink('you@example.com')}
                    readOnly
                    className="flex-1 bg-gray-600 border border-gray-500 rounded-lg px-3 py-2 text-white text-sm"
                  />
                  <button 
                    onClick={() => copyToClipboard(generateReferralLink('you@example.com'))}
                    className="p-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold py-3 rounded-xl hover:from-purple-600 hover:to-pink-700 transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5" />
                Share on Social Media
              </button>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-4">Program Preview</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Reward</span>
                <span className="text-white">{referralSettings.reward}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Required</span>
                <span className="text-white">{referralSettings.requirement} referrals</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Current Rate</span>
                <span className="text-green-400">{analytics.referralRate}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render active page
  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardPage />;
      case 'waitlist': return <WaitlistPage />;
      case 'referral': return <ReferralPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto p-4">
        
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Waitlister</h1>
              <p className="text-gray-400">Viral Waitlist & Referral Platform</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center cursor-pointer">
              <span className="text-cyan-400 font-semibold">AJ</span>
            </div>
          </div>
        </header>

        {/* Campaign Selector */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/50 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <select 
                value={currentCampaign}
                onChange={(e) => setCurrentCampaign(parseInt(e.target.value))}
                className="bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                {campaigns.map((campaign, index) => (
                  <option key={campaign.id} value={index}>
                    {campaign.name}
                  </option>
                ))}
              </select>
              <div className={`px-3 py-1 rounded-full text-sm border ${
                campaigns[currentCampaign].status === 'active' 
                  ? 'bg-green-500/20 text-green-400 border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
              }`}>
                {campaigns[currentCampaign].status}
              </div>
            </div>
            
            <button 
              onClick={createCampaign}
              className="bg-cyan-500 text-white px-4 py-2 rounded-xl hover:bg-cyan-600 transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              New Campaign
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1 bg-gray-800/50 backdrop-blur-xl rounded-2xl p-2 border border-gray-700/50 mb-6">
          {['dashboard', 'waitlist', 'referral', 'analytics', 'emails', 'settings'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 capitalize ${
                activeTab === tab
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              {tab === 'dashboard' && <BarChart3 className="w-4 h-4" />}
              {tab === 'waitlist' && <Users className="w-4 h-4" />}
              {tab === 'referral' && <Share2 className="w-4 h-4" />}
              {tab === 'analytics' && <TrendingUp className="w-4 h-4" />}
              {tab === 'emails' && <Mail className="w-4 h-4" />}
              {tab === 'settings' && <Settings className="w-4 h-4" />}
              {tab}
            </button>
          ))}
        </nav>

        {/* Main Content */}
        <main>
          {renderPage()}
        </main>

        {/* Footer */}
        <footer className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Waitlister Pro • Viral Referral Systems • Real-time Analytics • Automated Growth
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
