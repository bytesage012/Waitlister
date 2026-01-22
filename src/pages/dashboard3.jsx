import React, { useState, useEffect, useRef } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  PiggyBank,
  Target,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Zap,
  Brain,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Plus,
  Minus,
  Download,
  Upload,
  Settings,
  Bell,
  Search,
  Filter,
  PieChart,
  BarChart3,
  LineChart,
  Wallet,
  Users,
  MessageCircle,
  Calculator,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Play,
  Pause,
  RefreshCw,
  X,
  Crown
} from 'lucide-react';

const App = () => {
  // Core financial state
  const [financialData, setFinancialData] = useState({
    // User profile
    user: {
      name: 'Alex Johnson',
      creditScore: 720,
      financialHealth: 85,
      debtFreeDate: '2025-08-15'
    },
    
    // Accounts
    accounts: {
      checking: 12500.75,
      savings: 32500.50,
      investments: 87500.25,
      retirement: 152000.00
    },
    
    // Debt management
    debts: [
      { id: 1, name: 'Credit Card', balance: 12500, interestRate: 18.99, minPayment: 350, type: 'high-interest' },
      { id: 2, name: 'Student Loan', balance: 28500, interestRate: 5.25, minPayment: 320, type: 'medium-interest' },
      { id: 3, name: 'Car Loan', balance: 15200, interestRate: 4.75, minPayment: 285, type: 'low-interest' },
      { id: 4, name: 'Personal Loan', balance: 8000, interestRate: 12.50, minPayment: 180, type: 'high-interest' }
    ],
    
    // Budget and expenses
    budget: {
      monthlyIncome: 7500,
      expenses: 5200,
      savingsRate: 30.7,
      categories: [
        { name: 'Housing', amount: 1800, limit: 2000, color: '#3B82F6' },
        { name: 'Food', amount: 600, limit: 700, color: '#10B981' },
        { name: 'Transport', amount: 450, limit: 500, color: '#F59E0B' },
        { name: 'Entertainment', amount: 300, limit: 400, color: '#8B5CF6' },
        { name: 'Utilities', amount: 350, limit: 400, color: '#EF4444' },
        { name: 'Other', amount: 1700, limit: 2000, color: '#6B7280' }
      ]
    },
    
    // Financial goals
    goals: [
      { id: 1, name: 'Emergency Fund', target: 25000, current: 18500, deadline: '2024-12-31', priority: 'high' },
      { id: 2, name: 'Debt Free', target: 0, current: 64200, deadline: '2025-08-15', priority: 'critical' },
      { id: 3, name: 'Down Payment', target: 80000, current: 32500, deadline: '2026-06-30', priority: 'medium' }
    ]
  });

  const [aiInsights, setAiInsights] = useState([
    {
      id: 1,
      type: 'savings',
      title: 'High-Interest Debt Alert',
      message: 'Paying off your credit card could save $2,375 in interest over 12 months',
      action: 'View payoff plan',
      urgency: 'high',
      impact: 2375
    },
    {
      id: 2,
      type: 'optimization',
      title: 'Budget Optimization Found',
      message: 'Reducing dining out by $100/month could accelerate debt freedom by 3 months',
      action: 'Adjust budget',
      urgency: 'medium',
      impact: 300
    },
    {
      id: 3,
      type: 'opportunity',
      title: 'Savings Opportunity',
      message: 'Refinancing student loans could save $4,200 in total interest',
      action: 'Explore options',
      urgency: 'medium',
      impact: 4200
    }
  ]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [showBalance, setShowBalance] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState(null);

  // Calculate financial metrics
  const calculateMetrics = () => {
    const totalDebt = financialData.debts.reduce((sum, debt) => sum + debt.balance, 0);
    const totalAssets = Object.values(financialData.accounts).reduce((sum, amount) => sum + amount, 0);
    const netWorth = totalAssets - totalDebt;
    const debtToIncome = (totalDebt / financialData.budget.monthlyIncome) * 100;
    const monthlyDebtPayments = financialData.debts.reduce((sum, debt) => sum + debt.minPayment, 0);
    
    return {
      totalDebt,
      totalAssets,
      netWorth,
      debtToIncome: debtToIncome.toFixed(1),
      monthlyDebtPayments,
      debtFreeProgress: ((totalDebt - financialData.debts.reduce((sum, debt) => sum + debt.balance, 0)) / totalDebt) * 100
    };
  };

  const metrics = calculateMetrics();

  // AI-powered debt payoff simulation
  const simulateDebtPayoff = (strategy = 'avalanche') => {
    const debts = [...financialData.debts].sort((a, b) => {
      if (strategy === 'avalanche') return b.interestRate - a.interestRate;
      return a.balance - b.balance; // snowball
    });

    let months = 0;
    let totalInterest = 0;
    let monthlyPayment = financialData.budget.monthlyIncome - financialData.budget.expenses;
    let remainingDebts = debts.map(debt => ({ ...debt, remaining: debt.balance }));

    while (remainingDebts.length > 0 && months < 120) { // Max 10 years
      let available = monthlyPayment;
      
      // Pay minimums first
      remainingDebts.forEach(debt => {
        const payment = Math.min(debt.minPayment, debt.remaining);
        const interest = (debt.remaining * debt.interestRate) / 1200;
        debt.remaining = debt.remaining - payment + interest;
        totalInterest += interest;
        available -= payment;
      });

      // Apply extra to highest priority debt
      if (available > 0 && remainingDebts.length > 0) {
        const priorityDebt = remainingDebts[0];
        const extraPayment = Math.min(available, priorityDebt.remaining);
        priorityDebt.remaining -= extraPayment;
        available -= extraPayment;
      }

      // Remove paid off debts
      remainingDebts = remainingDebts.filter(debt => debt.remaining > 0.01);
      months++;
    }

    return { months, totalInterest: Math.round(totalInterest), strategy };
  };

  const avalanchePlan = simulateDebtPayoff('avalanche');
  const snowballPlan = simulateDebtPayoff('snowball');

  // Generate AI recommendation
  const generateAIRecommendation = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const bestPlan = avalanchePlan.totalInterest < snowballPlan.totalInterest ? avalanchePlan : snowballPlan;
      const savings = Math.abs(avalanchePlan.totalInterest - snowballPlan.totalInterest);
      
      setAiRecommendation({
        plan: bestPlan.strategy,
        months: bestPlan.months,
        interest: bestPlan.totalInterest,
        savings,
        message: `Using the ${bestPlan.strategy} method will save you $${savings.toLocaleString()} in interest`
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  // Budget progress component
  const BudgetProgress = ({ category }) => {
    const percentage = (category.amount / category.limit) * 100;
    const isOver = percentage > 100;
    
    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-300">{category.name}</span>
          <span className={isOver ? 'text-red-400' : 'text-gray-400'}>
            ${category.amount} / ${category.limit}
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="h-2 rounded-full transition-all duration-500"
            style={{ 
              width: `${Math.min(percentage, 100)}%`,
              background: isOver ? '#EF4444' : category.color
            }}
          />
        </div>
      </div>
    );
  };

  // Debt payoff chart
  const DebtPayoffChart = () => {
    const months = Array.from({ length: Math.max(avalanchePlan.months, snowballPlan.months) }, (_, i) => i + 1);
    
    return (
      <div className="relative h-48">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Avalanche method line */}
          <path
            d={`M 0,200 ${months.map((month, i) => {
              const progress = Math.max(0, 200 - (month / avalanchePlan.months) * 200);
              return `L ${(i / (months.length - 1)) * 400},${progress}`;
            }).join(' ')}`}
            stroke="#10B981"
            strokeWidth="3"
            fill="none"
          />
          
          {/* Snowball method line */}
          <path
            d={`M 0,200 ${months.map((month, i) => {
              const progress = Math.max(0, 200 - (month / snowballPlan.months) * 200);
              return `L ${(i / (months.length - 1)) * 400},${progress}`;
            }).join(' ')}`}
            stroke="#3B82F6"
            strokeWidth="3"
            fill="none"
            strokeDasharray="5,5"
          />
        </svg>
        
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400">
          <span>Now</span>
          <span>{Math.max(avalanchePlan.months, snowballPlan.months)} months</span>
        </div>
        
        <div className="absolute top-0 left-0 flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-green-500"></div>
            <span className="text-green-400">Avalanche</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-blue-500 border-dashed border"></div>
            <span className="text-blue-400">Snowball</span>
          </div>
        </div>
      </div>
    );
  };

  // Dashboard Page
  const DashboardPage = () => (
    <div className="space-y-6">
      {/* Financial Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-cyan-500/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg">Net Worth</h2>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {showBalance ? `$${metrics.netWorth.toLocaleString()}` : '••••••'}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-green-400 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              Assets: ${metrics.totalAssets.toLocaleString()}
            </div>
            <div className="text-red-400 flex items-center gap-1">
              <TrendingDown className="w-4 h-4" />
              Debt: ${metrics.totalDebt.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Shield className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Credit Score</div>
              <div className="text-white font-semibold">{financialData.user.creditScore}</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Target className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <div className="text-gray-400 text-sm">Financial Health</div>
              <div className="text-white font-semibold">{financialData.user.financialHealth}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-semibold text-lg flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-400" />
            AI Financial Insights
          </h3>
          <button 
            onClick={generateAIRecommendation}
            disabled={isAnalyzing}
            className="bg-purple-500 text-white px-4 py-2 rounded-xl hover:bg-purple-600 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {isAnalyzing ? 'Analyzing...' : 'Get Recommendations'}
          </button>
        </div>

        {aiRecommendation && (
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <Crown className="w-6 h-6 text-yellow-400" />
              <h4 className="text-white font-semibold">Recommended Strategy: {aiRecommendation.plan}</h4>
            </div>
            <p className="text-gray-200 mb-3">{aiRecommendation.message}</p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-400">Time to Freedom</div>
                <div className="text-white font-semibold">{aiRecommendation.months} months</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Total Interest</div>
                <div className="text-white font-semibold">${aiRecommendation.interest.toLocaleString()}</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">Savings</div>
                <div className="text-green-400 font-semibold">${aiRecommendation.savings.toLocaleString()}</div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiInsights.map(insight => (
            <div key={insight.id} className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-cyan-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg ${
                  insight.urgency === 'high' ? 'bg-red-500/20' : 'bg-blue-500/20'
                }`}>
                  {insight.urgency === 'high' ? 
                    <AlertTriangle className="w-4 h-4 text-red-400" /> : 
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                  }
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-semibold text-sm">{insight.title}</h4>
                  <p className="text-gray-400 text-xs">Save ${insight.impact.toLocaleString()}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm mb-3">{insight.message}</p>
              <button className="w-full bg-cyan-500/20 text-cyan-400 py-2 rounded-lg text-sm hover:bg-cyan-500/30 transition-colors">
                {insight.action}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Debt Management & Budget */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Debt Payoff Plan */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50">
          <div className="p-6 border-b border-gray-700/50">
            <h3 className="text-white font-semibold">Debt Payoff Strategy</h3>
          </div>
          <div className="p-6">
            <DebtPayoffChart />
            <div className="grid grid-cols-2 gap-4 mt-4 text-center">
              <div className="bg-gray-700/30 rounded-lg p-3">
                <div className="text-green-400 text-sm">Avalanche Method</div>
                <div className="text-white font-semibold">{avalanchePlan.months} months</div>
                <div className="text-gray-400 text-xs">${avalanchePlan.totalInterest.toLocaleString()} interest</div>
              </div>
              <div className="bg-gray-700/30 rounded-lg p-3">
                <div className="text-blue-400 text-sm">Snowball Method</div>
                <div className="text-white font-semibold">{snowballPlan.months} months</div>
                <div className="text-gray-400 text-xs">${snowballPlan.totalInterest.toLocaleString()} interest</div>
              </div>
            </div>
          </div>
        </div>

        {/* Budget Tracking */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700/50">
          <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold">Monthly Budget</h3>
              <div className="text-right">
                <div className="text-white font-semibold">${financialData.budget.expenses} / ${financialData.budget.monthlyIncome}</div>
                <div className="text-green-400 text-sm">{financialData.budget.savingsRate}% savings rate</div>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {financialData.budget.categories.map(category => (
                <BudgetProgress key={category.name} category={category} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Debt Management Page
  const DebtManagementPage = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Debt Management</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {financialData.debts.map(debt => (
            <div key={debt.id} className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    debt.type === 'high-interest' ? 'bg-red-500/20' : 
                    debt.type === 'medium-interest' ? 'bg-yellow-500/20' : 'bg-green-500/20'
                  }`}>
                    <CreditCard className={`w-6 h-6 ${
                      debt.type === 'high-interest' ? 'text-red-400' : 
                      debt.type === 'medium-interest' ? 'text-yellow-400' : 'text-green-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{debt.name}</h3>
                    <p className="text-gray-400">Balance: ${debt.balance.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">{debt.interestRate}% APR</div>
                  <div className="text-gray-400">Min: ${debt.minPayment}/mo</div>
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <div 
                  className="h-2 rounded-full bg-cyan-500 transition-all duration-500"
                  style={{ width: `${(debt.balance / 30000) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-4">Debt Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Debt</span>
                <span className="text-white">${metrics.totalDebt.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Monthly Payments</span>
                <span className="text-white">${metrics.monthlyDebtPayments.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Debt-to-Income</span>
                <span className="text-white">{metrics.debtToIncome}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Projected Freedom</span>
                <span className="text-green-400">{financialData.user.debtFreeDate}</span>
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
      case 'debt': return <DebtManagementPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      <div className="container mx-auto p-4">
        
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-cyan-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">WealthGuard AI</h1>
              <p className="text-gray-400">Your AI-Powered Financial Freedom Platform</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center cursor-pointer">
              <span className="text-cyan-400 font-semibold">{financialData.user.name.split(' ').map(n => n[0]).join('')}</span>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex items-center gap-1 bg-gray-800/50 backdrop-blur-xl rounded-2xl p-2 border border-gray-700/50 mb-6">
          {['dashboard', 'debt', 'budget', 'goals', 'invest', 'reports'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 capitalize ${
                activeTab === tab
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              {tab === 'dashboard' && <PieChart className="w-4 h-4" />}
              {tab === 'debt' && <CreditCard className="w-4 h-4" />}
              {tab === 'budget' && <Wallet className="w-4 h-4" />}
              {tab === 'goals' && <Target className="w-4 h-4" />}
              {tab === 'invest' && <TrendingUp className="w-4 h-4" />}
              {tab === 'reports' && <BarChart3 className="w-4 h-4" />}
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
            WealthGuard AI • Debt Freedom Planning • AI Financial Insights • Secure & Private
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
