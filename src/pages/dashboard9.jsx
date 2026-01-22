import React, { useState, useEffect } from 'react';

// --- Global Icons Mock (using Lucide names for clarity) ---
// In a real project, these would be imported from 'lucide-react'
const Icon = ({ name, className }) => <div className={`inline-block ${className}`} title={name}></div>;
const Home = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const Settings = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2.73l-.15.1a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1 0-2.73l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;
const User = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const Menu = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>;
const X = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const TrendingUp = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>;
const Clock = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const DollarSign = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
// --- End Icons ---


// --- 1. Dashboard Component ---
const Dashboard = ({ dataMetrics, latestActivity }) => (
    <div className="space-y-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Financial Overview</h1>

        {/* Metric Widgets: Grid Layout (1 col mobile, 3 cols desktop) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {dataMetrics.map((metric, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300">
                    <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-full bg-indigo-100 text-indigo-600`}>
                            {metric.icon === 'DollarSign' ? <DollarSign className="w-6 h-6" /> : <TrendingUp className="w-6 h-6" />}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{metric.label}</p>
                            <p className="text-3xl font-bold text-gray-900 mt-1">{metric.value}</p>
                            <p className={`text-xs mt-1 ${metric.change.includes('+') ? 'text-emerald-500' : 'text-red-500'}`}>{metric.change} since last month</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* Latest Activity Table/List */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Latest Transactions</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {['Date', 'Description', 'Amount', 'Status'].map(header => (
                                <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {latestActivity.map((activity, index) => (
                            <tr key={index}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{activity.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{activity.description}</td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${activity.amount.includes('+') ? 'text-emerald-600' : 'text-gray-900'}`}>{activity.amount}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${activity.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {activity.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

// --- 2. Settings Page Component ---
const SettingsPage = ({ settingsForm, setSettingsForm, handleSaveSettings }) => {
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettingsForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    return (
        <div className="space-y-8 bg-white p-8 rounded-xl shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Account Settings</h1>

            {/* General Section */}
            <div className="border-b border-gray-200 pb-5">
                <h2 className="text-xl font-semibold text-gray-800">General Preferences</h2>
                <p className="mt-1 text-sm text-gray-500">Update how you interact with the platform.</p>
            </div>

            <div className="space-y-6">
                {/* Email Notifications Toggle */}
                <div className="flex items-center justify-between">
                    <label htmlFor="notifications" className="text-base font-medium text-gray-900">
                        Email Notifications
                        <p className="text-sm font-normal text-gray-500">Receive updates on critical system changes and reports.</p>
                    </label>
                    <input
                        type="checkbox"
                        name="notifications"
                        checked={settingsForm.notifications}
                        onChange={handleChange}
                        className={`
                            relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2
                            ${settingsForm.notifications ? 'bg-emerald-500' : 'bg-gray-200'}
                        `}
                    />
                </div>

                {/* Report Frequency Select */}
                <div>
                    <label htmlFor="reportFrequency" className="block text-sm font-medium text-gray-700">Report Frequency</label>
                    <select
                        id="reportFrequency"
                        name="reportFrequency"
                        value={settingsForm.reportFrequency}
                        onChange={handleChange}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md shadow-sm"
                    >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                    </select>
                </div>
            </div>

            {/* Action Button */}
            <div className="pt-5">
                <button
                    onClick={handleSaveSettings}
                    className="inline-flex justify-center py-2 px-6 border border-transparent shadow-md rounded-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
                >
                    Save Changes
                </button>
            </div>
        </div>
    );
};

// --- 3. Profile Card Component (used in the Profile View) ---
const ProfileCard = ({ userProfile }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 max-w-xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-6">User Profile</h1>

        <div className="flex flex-col items-center space-y-4">
            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 border-4 border-white shadow-md">
                <User className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">{userProfile.name}</h2>
            <p className="text-sm text-gray-500">{userProfile.email}</p>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 space-y-4">
            <DetailItem label="User ID" value={userProfile.id} />
            <DetailItem label="Department" value={userProfile.department} />
            <DetailItem label="Join Date" value={userProfile.joinDate} />
        </div>
    </div>
);

const DetailItem = ({ label, value }) => (
    <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-gray-600">{label}:</span>
        <span className="text-gray-800 font-semibold">{value}</span>
    </div>
);


// --- 4. Header Component ---
const Header = ({ currentView, handleViewChange, toggleSidebar, userProfile }) => {
    const navItems = [
        { view: 'dashboard', label: 'Dashboard', icon: Home },
        { view: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <header className="sticky top-0 z-10 w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                {/* Logo and Mobile Menu */}
                <div className="flex items-center space-x-4">
                    <button onClick={toggleSidebar} className="text-gray-500 hover:text-indigo-600 lg:hidden p-2 rounded-lg transition duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        <Menu className="w-6 h-6" />
                    </button>
                    <span className="text-xl font-bold text-indigo-600 tracking-wider">FINANCE.IO</span>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex space-x-4">
                    {navItems.map(item => (
                        <button
                            key={item.view}
                            onClick={() => handleViewChange(item.view)}
                            className={`px-3 py-2 text-sm font-medium rounded-lg transition duration-150 ${
                                currentView === item.view
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-indigo-600'
                            }`}
                        >
                            <item.icon className="w-5 h-5 mr-1 inline-block align-text-bottom" />
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* Profile Link */}
                <button
                    onClick={() => handleViewChange('profile')}
                    className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 p-2 rounded-full hover:bg-gray-100 transition duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <span className="text-sm font-medium hidden sm:block">{userProfile.name}</span>
                    <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white">
                        {userProfile.name[0]}
                    </div>
                </button>
            </div>
        </header>
    );
};

// --- 5. Sidebar Component (Mobile Only) ---
const Sidebar = ({ isOpen, toggleSidebar, handleViewChange }) => {
    const navItems = [
        { view: 'dashboard', label: 'Dashboard', icon: Home },
        { view: 'settings', label: 'Settings', icon: Settings },
        { view: 'profile', label: 'Profile', icon: User },
    ];

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={toggleSidebar}
            ></div>

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 w-64 bg-white z-30 transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-xl font-bold text-indigo-600 tracking-wider">FINANCE.IO</span>
                        <button onClick={toggleSidebar} className="text-gray-500 hover:text-indigo-600 p-1 rounded-lg transition duration-150">
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                    <nav className="space-y-2">
                        {navItems.map(item => (
                            <button
                                key={item.view}
                                onClick={() => { handleViewChange(item.view); toggleSidebar(); }}
                                className="w-full flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition duration-150"
                            >
                                <item.icon className="w-5 h-5" />
                                <span className="font-medium">{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        </>
    );
};


// --- 6. Main App Component ---
const App = () => {
    // --- 6.1 State Management ---
    const [currentView, setCurrentView] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true); // Mock Loading State

    // Mock Data
    const mockUserProfile = {
        id: 'user-001-finc',
        name: 'Alex Johnson',
        email: 'alex.j@finance.io',
        department: 'Risk Management',
        joinDate: '2022-08-15'
    };
    const mockMetrics = [
        { label: 'Total Revenue', value: '$12,450,000', change: '+12.5%', icon: 'DollarSign' },
        { label: 'Client Retention', value: '94.2%', change: '+0.8%', icon: 'TrendingUp' },
        { label: 'Average Transaction Value', value: '$8,230', change: '-1.1%', icon: 'DollarSign' },
    ];
    const mockActivity = [
        { date: '2025-11-26', description: 'Monthly SaaS Subscription', amount: '-$499.00', status: 'Completed' },
        { date: '2025-11-25', description: 'Q4 Investment Payout', amount: '+$52,100.00', status: 'Completed' },
        { date: '2025-11-24', description: 'Risk Analysis Audit Fee', amount: '-$1,250.00', status: 'Pending' },
    ];
    const [settingsForm, setSettingsForm] = useState({
        notifications: true,
        reportFrequency: 'weekly',
        theme: 'light', // Theme toggle state (implemented as a selector here)
    });

    // --- 6.2 Effects & Handlers ---

    // Mock Loading Effect
    useEffect(() => {
        setTimeout(() => setIsLoading(false), 1500);
    }, []);

    const handleViewChange = (view) => {
        setCurrentView(view);
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const handleSaveSettings = () => {
        // Mock Interaction: Log the state (controlled component demo)
        console.log('Settings Saved:', settingsForm);
        alert('Settings Saved! Check console for data.');
    };


    // --- 6.3 Conditional Rendering Logic (The Router) ---

    const renderContent = () => {
        if (isLoading) {
            return <LoadingSkeleton />;
        }

        switch (currentView) {
            case 'dashboard':
                return <Dashboard dataMetrics={mockMetrics} latestActivity={mockActivity} />;
            case 'settings':
                return <SettingsPage
                            settingsForm={settingsForm}
                            setSettingsForm={setSettingsForm}
                            handleSaveSettings={handleSaveSettings}
                        />;
            case 'profile':
                return <ProfileCard userProfile={mockUserProfile} />;
            default:
                return <Dashboard dataMetrics={mockMetrics} latestActivity={mockActivity} />;
        }
    };

    // --- 6.4 Loading Component (Skeleton) ---
    const LoadingSkeleton = () => (
        <div className="p-8 space-y-8 animate-pulse max-w-7xl mx-auto">
            <div className="h-8 bg-gray-200 rounded-lg w-1/3"></div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 h-32 space-y-4">
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                    </div>
                ))}
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 h-96">
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="space-y-2">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-4 bg-gray-100 rounded"></div>
                    ))}
                </div>
            </div>
        </div>
    );

    // --- 6.5 Render Structure ---
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Header
                currentView={currentView}
                handleViewChange={handleViewChange}
                toggleSidebar={toggleSidebar}
                userProfile={mockUserProfile}
            />

            {/* Mobile Sidebar */}
            <Sidebar
                isOpen={isSidebarOpen}
                toggleSidebar={toggleSidebar}
                handleViewChange={handleViewChange}
            />

            {/* Main Content Area */}
            <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
                {renderContent()}
            </main>

            {/* A simple footer is good practice */}
            <footer className="w-full py-4 text-center text-xs text-gray-500 border-t mt-10">
                &copy; {new Date().getFullYear()} FINANCE.IO. All rights reserved. Built for B2B Professionals.
            </footer>
        </div>
    );
};

export default App;
