import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  LineChart, 
  PieChart, 
  Users, 
  DollarSign, 
  ShoppingCart, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Settings,
  Bell,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Target,
  Shield,
  Database,
  Cpu,
  Activity,
  Zap,
  Eye,
  Edit,
  Trash2,
  Plus,
  ChevronRight,
  ChevronLeft,
  Home,
  BarChart,
  User,
  Mail,
  MessageSquare,
  FileText,
  CreditCard,
  HelpCircle
} from 'lucide-react';

const App = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState({
    name: 'Alex Johnson',
    role: 'Admin',
    avatar: 'AJ',
    email: 'alex.johnson@company.com'
  });

  // Mock data for charts and metrics
  const [dashboardData, setDashboardData] = useState({
    overview: {
      revenue: 124563,
      users: 8924,
      orders: 1567,
      conversion: 4.2
    },
    charts: {
      revenue: [65, 78, 90, 81, 56, 55, 40, 75, 88, 92, 110, 125],
      users: [45, 52, 38, 24, 33, 46, 28, 51, 46, 55, 62, 68],
      sales: [120, 190, 300, 500, 200, 300, 450, 320, 480, 520, 600, 750]
    },
    recentActivities: [
      { id: 1, user: 'Sarah Chen', action: 'placed an order', time: '2 min ago', type: 'order' },
      { id: 2, user: 'Mike Ross', action: 'updated profile', time: '5 min ago', type: 'user' },
      { id: 3, user: 'System', action: 'completed backup', time: '10 min ago', type: 'system' },
      { id: 4, user: 'Lisa Wang', action: 'made a payment', time: '15 min ago', type: 'payment' }
    ],
    topProducts: [
      { id: 1, name: 'Premium Widget', sales: 234, revenue: 12560 },
      { id: 2, name: 'Enterprise Suite', sales: 189, revenue: 45600 },
      { id: 3, name: 'Starter Package', sales: 456, revenue: 22800 },
      { id: 4, name: 'Add-on Module', sales: 321, revenue: 16050 }
    ]
  });

  // Simulate data loading
  useEffect(() => {
    // Simulate API calls
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Data would be set from API response
    };
    loadData();
  }, []);

  // Navigation items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'sales', label: 'Sales', icon: DollarSign },
    { id: 'products', label: 'Products', icon: ShoppingCart },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  // Metric Cards Component
  const MetricCard = ({ title, value, change, icon: Icon, trend }) => {
    return (
      <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-cyan-500/20 rounded-xl">
            <Icon className="w-6 h-6 text-cyan-400" />
          </div>
          <div className={`flex items-center gap-1 text-sm ${
            trend === 'up' ? 'text-green-400' : 'text-red-400'
          }`}>
            {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            {change}%
          </div>
        </div>
        <h3 className="text-2xl font-bold text-white mb-1">${value.toLocaleString()}</h3>
        <p className="text-gray-400 text-sm">{title}</p>
      </div>
    );
  };

  // Chart Components
  const SimpleBarChart = ({ data, color = 'cyan' }) => {
    const maxValue = Math.max(...data);
    
    return (
      <div className="flex items-end justify-between h-32 gap-1">
        {data.map((value, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div
              className={`w-full bg-gradient-to-t from-${color}-500 to-${color}-600 rounded-t-lg transition-all duration-500 hover:opacity-80`}
              style={{ height: `${(value / maxValue) * 100}%` }}
            />
            <span className="text-xs text-gray-500 mt-1">{index + 1}</span>
          </div>
        ))}
      </div>
    );
  };

  const SimpleLineChart = ({ data, color = 'purple' }) => {
    const maxValue = Math.max(...data);
    
    return (
      <div className="relative h-32">
        <svg viewBox={`0 0 ${data.length * 20} 100`} className="w-full h-full">
          <path
            d={`M 0,${100 - (data[0] / maxValue) * 100} ${data.map((value, index) => 
              `L ${index * 20},${100 - (value / maxValue) * 100}`
            ).join(' ')}`}
            stroke={`url(#gradient-${color})`}
            strokeWidth="2"
            fill="none"
            className="transition-all duration-500"
          />
          <defs>
            <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={`rgb(139, 92, 246)`} />
              <stop offset="100%" stopColor={`rgb(168, 85, 247)`} />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  };

  // Main Dashboard Page
  const DashboardPage = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-gray-400">Welcome back, {user.name}. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-gray-800 border border-gray-700 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
            />
          </div>
          <button className="p-2 bg-gray-800 rounded-xl border border-gray-700 hover:border-cyan-500 transition-colors">
            <Filter className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue"
          value={dashboardData.overview.revenue}
          change={12.5}
          icon={DollarSign}
          trend="up"
        />
        <MetricCard
          title="Active Users"
          value={dashboardData.overview.users}
          change={8.2}
          icon={Users}
          trend="up"
        />
        <MetricCard
          title="Orders"
          value={dashboardData.overview.orders}
          change={-3.1}
          icon={ShoppingCart}
          trend="down"
        />
        <MetricCard
          title="Conversion Rate"
          value={dashboardData.overview.conversion * 1000}
          change={5.7}
          icon={TrendingUp}
          trend="up"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Revenue Overview</h3>
            <button className="text-gray-400 hover:text-white transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <SimpleBarChart data={dashboardData.charts.revenue} color="cyan" />
        </div>

        {/* User Growth Chart */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">User Growth</h3>
            <button className="text-gray-400 hover:text-white transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <SimpleLineChart data={dashboardData.charts.users} color="purple" />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
            <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {dashboardData.recentActivities.map(activity => (
              <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <Activity className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-gray-400 text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Top Products</h3>
            <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {dashboardData.topProducts.map(product => (
              <div key={product.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors">
                <div>
                  <p className="text-white text-sm font-medium">{product.name}</p>
                  <p className="text-gray-400 text-xs">{product.sales} sales</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm font-semibold">${product.revenue.toLocaleString()}</p>
                  <p className="text-green-400 text-xs">+12%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Analytics Page
  const AnalyticsPage = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Advanced Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            {['CPU Usage', 'Memory', 'Storage', 'Network'].map((metric, index) => (
              <div key={metric} className="flex items-center justify-between">
                <span className="text-gray-400">{metric}</span>
                <div className="w-32 bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${65 + index * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">User Demographics</h3>
          <div className="text-center py-8 text-gray-400">
            <PieChart className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Demographic charts would appear here</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Users Page
  const UsersPage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">User Management</h1>
        <button className="bg-cyan-500 text-white px-4 py-2 rounded-xl hover:bg-cyan-600 transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add User
        </button>
      </div>
      <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50">
        <div className="p-6 border-b border-gray-700/50">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search users..."
                className="w-full bg-gray-700 border border-gray-600 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <select className="bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-cyan-500">
              <option>All Roles</option>
              <option>Admin</option>
              <option>User</option>
              <option>Viewer</option>
            </select>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <User className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">User {i}</p>
                    <p className="text-gray-400 text-sm">user{i}@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                    Active
                  </span>
                  <div className="flex gap-2">
                    <button className="p-2 text-gray-400 hover:text-cyan-400 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-yellow-400 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Settings Page
  const SettingsPage = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Settings</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {['Profile', 'Security', 'Notifications', 'Billing', 'Preferences'].map((section) => (
            <div key={section} className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-4">{section} Settings</h3>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="text-white">Setting {i}</p>
                      <p className="text-gray-400 text-sm">Description of setting {i}</p>
                    </div>
                    <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors">
                      Configure
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-6">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {['Export Data', 'Generate Report', 'System Check', 'Backup Now'].map((action) => (
                <button key={action} className="w-full text-left p-3 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors text-white">
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render active page
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <DashboardPage />;
      case 'analytics': return <AnalyticsPage />;
      case 'users': return <UsersPage />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} transition-colors duration-300`}>
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-800/80 backdrop-blur-xl border-r border-gray-700/50 transition-all duration-300 flex flex-col`}>
          
          {/* Logo */}
          <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              {sidebarOpen && (
                <div>
                  <h1 className="text-white font-bold text-lg">QuantumDash</h1>
                  <p className="text-gray-400 text-xs">Enterprise</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {navItems.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                      activePage === item.id
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {sidebarOpen && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-gray-700/50">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-700/30">
              <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                <span className="text-cyan-400 font-semibold">{user.avatar}</span>
              </div>
              {sidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">{user.name}</p>
                  <p className="text-gray-400 text-xs truncate">{user.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          
          {/* Top Bar */}
          <header className="bg-gray-800/50 backdrop-blur-xl border-b border-gray-700/50 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
                <div>
                  <h2 className="text-white font-semibold">
                    {navItems.find(item => item.id === activePage)?.label}
                  </h2>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </button>
                <button 
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  {darkMode ? '🌙' : '☀️'}
                </button>
                <div className="w-8 h-8 bg-cyan-500/20 rounded-xl flex items-center justify-center cursor-pointer">
                  <span className="text-cyan-400 font-semibold text-sm">{user.avatar}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-auto p-6">
            {renderPage()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
