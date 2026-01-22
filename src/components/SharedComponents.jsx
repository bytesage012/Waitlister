import React from 'react';
import { ArrowUpRight, ArrowDownRight, ChevronLeft, ChevronRight } from 'lucide-react';

// Reusable MetricCard
export const MetricCard = ({ title, value, change, icon: Icon, trend, prefix = '$' }) => (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 group">
        <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-cyan-400" />
            </div>
            {change && (
                <div className={`flex items-center gap-1 text-sm font-semibold ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                    {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    {change}%
                </div>
            )}
        </div>
        <h3 className="text-3xl font-bold text-white mb-1">{prefix}{typeof value === 'number' ? value.toLocaleString() : value}</h3>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
    </div>
);

// Reusable Sidebar
export const Sidebar = ({ sidebarOpen, setSidebarOpen, activePage, setActivePage, navItems, user, brandName, brandIcon: BrandIcon }) => (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-gray-800/90 to-gray-900/90 backdrop-blur-xl border-r border-gray-700/50 transition-all duration-300 flex flex-col shadow-2xl relative`}>
        <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                    <BrandIcon className="w-6 h-6 text-white" />
                </div>
                {sidebarOpen && (
                    <div>
                        <h1 className="text-white font-bold text-xl">{brandName}</h1>
                        <p className="text-cyan-400 text-xs font-semibold">Premium</p>
                    </div>
                )}
            </div>
        </div>
        <nav className="flex-1 p-4">
            <div className="space-y-2">
                {navItems.map(item => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActivePage(item.id)}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${activePage === item.id
                                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/50 shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                                }`}
                        >
                            <Icon className="w-5 h-5" />
                            {sidebarOpen && <span className="font-medium">{item.label}</span>}
                        </button>
                    );
                })}
            </div>
        </nav>
        {user && (
            <div className="p-4 border-t border-gray-700/50">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-700/50 to-gray-800/50">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-xl flex items-center justify-center">
                        <span className="text-cyan-400 font-bold text-sm">{user.avatar}</span>
                    </div>
                    {sidebarOpen && (
                        <div className="flex-1 min-w-0">
                            <p className="text-white font-semibold text-sm truncate">{user.name}</p>
                            <p className="text-cyan-400 text-xs truncate">{user.role}</p>
                        </div>
                    )}
                </div>
            </div>
        )}
        <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="absolute -right-3 top-20 p-1.5 bg-gray-800 border border-gray-700 rounded-full text-gray-400 hover:text-white transition-all"
        >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
    </div>
);

// Reusable TopBar
export const TopBar = ({ title, darkMode, setDarkMode, user }) => (
    <header className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-xl border-b border-gray-700/50 p-4 shadow-lg">
        <div className="flex items-center justify-between">
            <div>
                <h2 className="text-white font-bold text-lg">{title}</h2>
                <p className="text-gray-400 text-xs">Welcome back, {user?.name || 'User'}</p>
            </div>
            <div className="flex items-center gap-4">
                <button onClick={() => setDarkMode?.(!darkMode)} className="p-2.5 text-gray-400 hover:text-white transition-colors bg-gray-700/30 rounded-xl">
                    {darkMode ? '🌙' : '☀️'}
                </button>
                {user && (
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-xl flex items-center justify-center">
                        <span className="text-cyan-400 font-bold text-sm">{user.avatar}</span>
                    </div>
                )}
            </div>
        </div>
    </header>
);

// Reusable Card
export const Card = ({ title, children, action }) => (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/30 transition-all shadow-xl">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">{title}</h3>
            {action}
        </div>
        {children}
    </div>
);

// Reusable Button
export const Button = ({ children, variant = 'primary', ...props }) => {
    const variants = {
        primary: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/50',
        secondary: 'bg-gray-700/50 text-white hover:bg-gray-700/70',
        outline: 'border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10'
    };

    return (
        <button className={`px-6 py-3 rounded-xl font-semibold transition-all ${variants[variant]}`} {...props}>
            {children}
        </button>
    );
};
