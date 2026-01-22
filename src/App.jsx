import React, { useState } from 'react';
import { Users, TrendingUp, Mail, Share2, Target } from 'lucide-react';

const App = () => {
  const [campaigns] = useState([
    { id: 1, name: 'Product Launch 2024', waitlist: 1234, growth: '+12%', status: 'active' },
    { id: 2, name: 'Beta Access Program', waitlist: 567, growth: '+8%', status: 'active' },
    { id: 3, name: 'Early Bird Special', waitlist: 892, growth: '+15%', status: 'paused' }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Waitlister</h1>
                <p className="text-blue-400 text-sm">Waitlist & Referral Platform</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all">
              + New Campaign
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Users, label: 'Total Signups', value: '2,693', color: 'blue' },
            { icon: TrendingUp, label: 'Growth Rate', value: '+12%', color: 'green' },
            { icon: Share2, label: 'Referrals', value: '456', color: 'purple' },
            { icon: Target, label: 'Conversion', value: '24%', color: 'cyan' }
          ].map((stat, i) => (
            <div key={i} className={`bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-${stat.color}-500/30`}>
              <div className="flex items-center gap-3 mb-3">
                <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden">
          <div className="p-6 border-b border-gray-700/50">
            <h2 className="text-xl font-bold text-white">Active Campaigns</h2>
          </div>
          <div className="p-6 space-y-4">
            {campaigns.map(campaign => (
              <div key={campaign.id} className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-700/30 to-gray-800/30 rounded-xl hover:from-gray-700/50 hover:to-gray-800/50 transition-all">
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">{campaign.name}</h3>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-gray-400">{campaign.waitlist.toLocaleString()} signups</span>
                    <span className="text-green-400 font-semibold">{campaign.growth} growth</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-lg font-medium ${campaign.status === 'active'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                    {campaign.status}
                  </span>
                  <button className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all font-semibold">
                    Manage
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
