import React, { useState, useEffect, useRef } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart, 
  Activity, 
  Bell, 
  Settings,
  Search,
  Filter,
  Download,
  Plus,
  Minus,
  Eye,
  EyeOff,
  Clock,
  Calendar,
  Zap,
  Shield,
  Cpu,
  Database,
  Users,
  BarChart3,
  LineChart,
  Wallet,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Play,
  Pause,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  X
} from 'lucide-react';

const App = () => {
  // Core state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [portfolio, setPortfolio] = useState({
    balance: 125000.75,
    cash: 25000.50,
    invested: 100000.25,
    dailyChange: +1250.50,
    totalChange: +15670.25,
    showBalance: true
  });
  
  const [marketData, setMarketData] = useState({
    indices: [
      { symbol: 'SPX', name: 'S&P 500', price: 4785.43, change: +25.67, changePercent: +0.54 },
      { symbol: 'NDX', name: 'NASDAQ', price: 16932.21, change: +132.45, changePercent: +0.79 },
      { symbol: 'DJI', name: 'Dow Jones', price: 37863.80, change: +45.23, changePercent: +0.12 }
    ],
    watchlist: [
      { symbol: 'AAPL', name: 'Apple Inc.', price: 188.32, change: +2.45, changePercent: +1.32, volume: '45.2M' },
      { symbol: 'TSLA', name: 'Tesla Inc.', price: 215.55, change: -3.21, changePercent: -1.47, volume: '32.1M' },
      { symbol: 'MSFT', name: 'Microsoft', price: 389.47, change: +4.32, changePercent: +1.12, volume: '28.7M' },
      { symbol: 'GOOGL', name: 'Alphabet', price: 142.65, change: +1.23, changePercent: +0.87, volume: '22.4M' },
      { symbol: 'AMZN', name: 'Amazon', price: 155.18, change: -0.45, changePercent: -0.29, volume: '38.9M' }
    ],
    positions: [
      { symbol: 'AAPL', quantity: 25, avgPrice: 175.50, currentPrice: 188.32, change: +321.75, changePercent: +7.31 },
      { symbol: 'MSFT', quantity: 15, avgPrice: 345.20, currentPrice: 389.47, change: +664.05, changePercent: +12.83 },
      { symbol: 'TSLA', quantity: 50, avgPrice: 225.80, currentPrice: 215.55, change: -512.50, changePercent: -4.54 }
    ]
  });

  const [trading, setTrading] = useState({
    activeSymbol: 'AAPL',
    orderType: 'market',
    quantity: 10,
    price: 188.32,
    total: 1883.20
  });

  const [isLive, setIsLive] = useState(true);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'success', message: 'Order filled: Bought 10 AAPL @ $188.32', time: '2 min ago' },
    { id: 2, type: 'info', message: 'Price alert: TSLA dropped below $220', time: '15 min ago' },
    { id: 3, type: 'warning', message: 'Margin call warning: 75% utilization', time: '1 hour ago' }
  ]);

  // Simulate live market data updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Simulate price changes
      setMarketData(prev => ({
        ...prev,
        watchlist: prev.watchlist.map(stock => ({
          ...stock,
          price: stock.price * (1 + (Math.random() - 0.5) * 0.02),
          change: stock.change + (Math.random() - 0.5) * 2,
          changePercent: ((stock.price * (1 + (Math.random() - 0.5) * 0.02) - (stock.price - stock.change)) / (stock.price - stock.change)) * 100
        }))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  // Trading functions
  const placeOrder = (side) => {
    const newNotification = {
      id: Date.now(),
      type: 'success',
      message: `Order ${side === 'buy' ? 'Bought' : 'Sold'} ${trading.quantity} ${trading.activeSymbol} @ $${trading.price.toFixed(2)}`,
      time: 'Just now'
    };
    
    setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
    
    // Simulate order execution
    setPortfolio(prev => ({
      ...prev,
      balance: side === 'buy' ? prev.balance - trading.total : prev.balance + trading.total,
      cash: side === 'buy' ? prev.cash - trading.total : prev.cash + trading.total
    }));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatPercent = (value) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  // Chart simulation
  const PriceChart = ({ data, height = 120 }) => {
    const points = Array.from({ length: 50 }, (_, i) => {
      const base = data.currentPrice;
      const volatility = data.volatility || 0.02;
      return base * (1 + (Math.random() - 0.5) * volatility * 2);
    });

    const min = Math.min(...points);
    const max = Math.max(...points);
    
    return (
      <svg width="100%" height={height} className="rounded-lg">
        <path
          d={`M 0,${height - ((points[0] - min) / (max - min)) * height} ${
            points.map((point, i) => 
              `L ${(i / (points.length - 1)) * 100}%,${height - ((point - min) / (max - min)) * height}`
            ).join(' ')
          }`}
          stroke={data.change >= 0 ? "#10B981" : "#EF4444"}
          strokeWidth="2"
          fill="none"
        />
        <defs>
          <linearGradient id={`gradient-${data.symbol}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={data.change >= 0 ? "#10B98120" : "#EF444420"} />
            <stop offset="100%" stopColor={data.change >= 0 ? "#10B98105" : "#EF444405"} />
          </linearGradient>
        </defs>
        <path
          d={`M 0,${height - ((points[0] - min) / (max - min)) * height} ${
            points.map((point, i) => 
              `L ${(i / (points.length - 1)) * 100}%,${height - ((point - min) / (max - min)) * height}`
            ).join(' ')
          } L 100%,${height} L 0,${height} Z`}
          fill={`url(#gradient-${data.symbol})`}
        />
      </svg>
    );
  };

  // Dashboard Page
  const DashboardPage = () => (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-cyan-500/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg">Portfolio Value</h2>
            <button 
              onClick={() => setPortfolio(prev => ({ ...prev, showBalance: !prev.showBalance }))}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {portfolio.showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {portfolio.showBalance ? formatCurrency(portfolio.balance) : '••••••'}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className={`flex items-center gap-1 ${portfolio.dailyChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {portfolio.dailyChange >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {formatCurrency(portfolio.dailyChange)} Today
            </div>
            <div className={`flex items-center gap-1 ${portfolio.totalChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {formatCurrency(portfolio.totalChange)} All Time
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Wallet className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Cash Balance</div>
              <div className="text-white font-semibold">{formatCurrency(portfolio.cash)}</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <PieChart className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Invested</div>
              <div className="text-white font-semibold">{formatCurrency(portfolio.invested)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Indices */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {marketData.indices.map(index => (
          <div key={index.symbol} className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 border border-gray-700/50">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-white font-semibold">{index.symbol}</div>
                <div className="text-gray-400 text-sm">{index.name}</div>
              </div>
              <div className={`text-lg font-bold ${index.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {index.price.toLocaleString()}
              </div>
            </div>
            <div className={`flex items-center gap-1 text-sm ${index.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {index.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {formatCurrency(index.change)} ({formatPercent(index.changePercent)})
            </div>
          </div>
        ))}
      </div>

      {/* Watchlist and Positions */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Watchlist */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50">
          <div className="p-4 border-b border-gray-700/50">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold">Watchlist</h3>
              <div className="flex items-center gap-2">
                <button className="p-1 text-gray-400 hover:text-white transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-white transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="space-y-3">
              {marketData.watchlist.map(stock => (
                <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-cyan-400 font-semibold text-sm">{stock.symbol.slice(0, 2)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-medium">{stock.symbol}</div>
                      <div className="text-gray-400 text-xs">{stock.name}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-16">
                      <PriceChart data={stock} height={30} />
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">{formatCurrency(stock.price)}</div>
                      <div className={`text-xs ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {stock.change >= 0 ? '+' : ''}{formatCurrency(stock.change)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Positions */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50">
          <div className="p-4 border-b border-gray-700/50">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold">Your Positions</h3>
              <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">
                View All
              </button>
            </div>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {marketData.positions.map(position => (
                <div key={position.symbol} className="flex items-center justify-between p-4 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                      <span className="text-cyan-400 font-semibold">{position.symbol.slice(0, 2)}</span>
                    </div>
                    <div>
                      <div className="text-white font-semibold">{position.symbol}</div>
                      <div className="text-gray-400 text-sm">{position.quantity} shares</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-semibold">{formatCurrency(position.currentPrice)}</div>
                    <div className={`text-sm ${position.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatCurrency(position.change)} ({formatPercent(position.changePercent)})
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Trading Page
  const TradingPage = () => (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Trading Panel */}
      <div className="xl:col-span-2 space-y-6">
        {/* Stock Header */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center">
                <span className="text-cyan-400 font-bold text-xl">AAPL</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Apple Inc.</h2>
                <p className="text-gray-400">NASDAQ • Technology</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-white">{formatCurrency(trading.price)}</div>
              <div className="text-green-400 text-lg">+2.45 (+1.32%)</div>
            </div>
          </div>
          <PriceChart data={marketData.watchlist.find(s => s.symbol === 'AAPL')} height={200} />
        </div>

        {/* Order Form */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <h3 className="text-white font-semibold mb-6">Place Order</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Order Type</label>
                <select 
                  value={trading.orderType}
                  onChange={(e) => setTrading(prev => ({ ...prev, orderType: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="market">Market Order</option>
                  <option value="limit">Limit Order</option>
                  <option value="stop">Stop Order</option>
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Quantity</label>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setTrading(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                    className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={trading.quantity}
                    onChange={(e) => setTrading(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                    className="flex-1 bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white text-center focus:outline-none focus:border-cyan-500"
                  />
                  <button 
                    onClick={() => setTrading(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                    className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Price</label>
                <input
                  type="number"
                  value={trading.price}
                  onChange={(e) => setTrading(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Total</label>
                <div className="bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white">
                  {formatCurrency(trading.quantity * trading.price)}
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <button 
              onClick={() => placeOrder('buy')}
              className="flex-1 bg-green-500 text-white py-4 px-6 rounded-xl font-semibold hover:bg-green-600 transition-colors"
            >
              Buy {trading.quantity} Shares
            </button>
            <button 
              onClick={() => placeOrder('sell')}
              className="flex-1 bg-red-500 text-white py-4 px-6 rounded-xl font-semibold hover:bg-red-600 transition-colors"
            >
              Sell {trading.quantity} Shares
            </button>
          </div>
        </div>
      </div>

      {/* Market Data & News */}
      <div className="space-y-6">
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <h3 className="text-white font-semibold mb-4">Market Overview</h3>
          <div className="space-y-3">
            {marketData.watchlist.slice(0, 5).map(stock => (
              <div key={stock.symbol} className="flex items-center justify-between p-3 rounded-lg bg-gray-700/30">
                <div className="text-white font-medium">{stock.symbol}</div>
                <div className="text-right">
                  <div className="text-white">{formatCurrency(stock.price)}</div>
                  <div className={`text-xs ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {stock.change >= 0 ? '+' : ''}{formatPercent(stock.changePercent)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <h3 className="text-white font-semibold mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {notifications.slice(0, 3).map(notification => (
              <div key={notification.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-700/30">
                <div className={`w-2 h-2 rounded-full ${
                  notification.type === 'success' ? 'bg-green-500' : 
                  notification.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <div className="text-white text-sm">{notification.message}</div>
                  <div className="text-gray-400 text-xs">{notification.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Render active page
  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardPage />;
      case 'trading': return <TradingPage />;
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
              <h1 className="text-3xl font-bold text-white">QuantumTrade</h1>
              <p className="text-gray-400">Professional Trading Platform</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isLive 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-gray-700 text-gray-400 border border-gray-600'
              }`}
            >
              {isLive ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              {isLive ? 'Live' : 'Paused'}
            </button>
            
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-gray-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex items-center gap-1 bg-gray-800/50 backdrop-blur-xl rounded-2xl p-2 border border-gray-700/50 mb-6">
          {['dashboard', 'trading', 'analytics', 'portfolio', 'history'].map(tab => (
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
              {tab === 'trading' && <Activity className="w-4 h-4" />}
              {tab === 'analytics' && <LineChart className="w-4 h-4" />}
              {tab === 'portfolio' && <PieChart className="w-4 h-4" />}
              {tab === 'history' && <Clock className="w-4 h-4" />}
              {tab}
            </button>
          ))}
        </nav>

        {/* Main Content */}
        <main>
          {renderPage()}
        </main>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            QuantumTrade Pro • Real-time Market Data • Advanced Charting • Professional Tools
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
