import React, { useState } from 'react';
import { Wallet, Bell, Shield, CreditCard, PieChart, Settings, Save, ToggleLeft, ToggleRight, Eye, EyeOff, Check } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [activeSection, setActiveSection] = useState('general');
  const [formData, setFormData] = useState({
    // General Settings
    currency: 'USD',
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    
    // Alert Settings
    lowBalanceThreshold: 100,
    highSpendingAlert: 1000,
    unusualActivity: true,
    marketUpdates: false,
    
    // Notification Settings
    emailNotifications: true,
    pushNotifications: false,
    smsAlerts: true,
    weeklyReports: true,
    
    // Security Settings
    twoFactorAuth: false,
    biometricLogin: true,
    sessionTimeout: 30,
    privacyMode: false
  });
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' }
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'zh', name: 'Chinese' }
  ];

  const dateFormats = [
    { value: 'MM/DD/YYYY', example: '12/31/2024' },
    { value: 'DD/MM/YYYY', example: '31/12/2024' },
    { value: 'YYYY-MM-DD', example: '2024-12-31' },
    { value: 'MMM DD, YYYY', example: 'Dec 31, 2024' }
  ];

  const sessionTimeouts = [
    { value: 5, label: '5 minutes' },
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 60, label: '1 hour' },
    { value: 0, label: 'Never' }
  ];

  // Handlers
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNumberInput = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? '' : Math.max(0, Number(value))
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const navigationItems = [
    { id: 'general', icon: Settings, label: 'General', color: 'blue' },
    { id: 'alerts', icon: Bell, label: 'Alerts', color: 'yellow' },
    { id: 'notifications', icon: PieChart, label: 'Notifications', color: 'purple' },
    { id: 'security', icon: Shield, label: 'Security', color: 'green' },
    { id: 'billing', icon: CreditCard, label: 'Billing', color: 'red' }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-cyan-500',
      yellow: 'from-yellow-500 to-orange-500',
      purple: 'from-purple-500 to-pink-500',
      green: 'from-green-500 to-emerald-500',
      red: 'from-red-500 to-pink-500'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <Wallet className="w-8 h-8 text-cyan-400" />
            Finance Dashboard Settings
          </h1>
          <p className="text-gray-400">Manage your financial preferences and security settings</p>
        </div>

        {/* Main Settings Card */}
        <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-700/50">
          <div className="grid grid-cols-1 lg:grid-cols-4">
            
            {/* Left Navigation */}
            <div className="lg:col-span-1 bg-gray-900/60 p-6 border-b lg:border-b-0 lg:border-r border-gray-700/50">
              <nav className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-left group ${
                        isActive
                          ? `bg-gradient-to-r ${getColorClasses(item.color)} text-white shadow-lg`
                          : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : `text-${item.color}-400`}`} />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Save Button */}
              <div className="mt-8 p-4 bg-gray-800/50 rounded-xl border border-gray-700/30">
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Changes
                    </>
                  )}
                </button>
                
                {showSaveSuccess && (
                  <div className="mt-3 flex items-center gap-2 text-green-400 text-sm">
                    <Check className="w-4 h-4" />
                    Settings saved successfully!
                  </div>
                )}
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-3 p-8">
              <form onSubmit={handleSubmit}>
                
                {/* General Settings */}
                {activeSection === 'general' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <Settings className="w-6 h-6 text-blue-400" />
                      General Settings
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Currency */}
                      <div className="space-y-4">
                        <label className="text-sm font-medium text-gray-300">Primary Currency</label>
                        <select
                          name="currency"
                          value={formData.currency}
                          onChange={handleInputChange}
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm appearance-none cursor-pointer"
                        >
                          {currencies.map(currency => (
                            <option key={currency.code} value={currency.code}>
                              {currency.symbol} {currency.name} ({currency.code})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Language */}
                      <div className="space-y-4">
                        <label className="text-sm font-medium text-gray-300">Language</label>
                        <select
                          name="language"
                          value={formData.language}
                          onChange={handleInputChange}
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm appearance-none cursor-pointer"
                        >
                          {languages.map(lang => (
                            <option key={lang.code} value={lang.code}>
                              {lang.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Date Format */}
                      <div className="space-y-4">
                        <label className="text-sm font-medium text-gray-300">Date Format</label>
                        <select
                          name="dateFormat"
                          value={formData.dateFormat}
                          onChange={handleInputChange}
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm appearance-none cursor-pointer"
                        >
                          {dateFormats.map(format => (
                            <option key={format.value} value={format.value}>
                              {format.value} (e.g., {format.example})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Alert Settings */}
                {activeSection === 'alerts' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <Bell className="w-6 h-6 text-yellow-400" />
                      Alert Settings
                    </h2>

                    <div className="space-y-6">
                      {/* Low Balance Threshold */}
                      <div className="bg-gray-700/30 rounded-xl p-6 border border-gray-600/50 hover:border-yellow-500/30 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <label className="text-sm font-medium text-gray-300">Low Balance Alert</label>
                            <p className="text-xs text-gray-500">Get notified when balance falls below threshold</p>
                          </div>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                              $
                            </span>
                            <input
                              type="number"
                              name="lowBalanceThreshold"
                              value={formData.lowBalanceThreshold}
                              onChange={handleNumberInput}
                              className="w-32 bg-gray-600/50 border border-gray-500 rounded-lg pl-8 pr-4 py-2 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30 transition-all duration-300"
                            />
                          </div>
                        </div>
                      </div>

                      {/* High Spending Alert */}
                      <div className="bg-gray-700/30 rounded-xl p-6 border border-gray-600/50 hover:border-yellow-500/30 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <label className="text-sm font-medium text-gray-300">High Spending Alert</label>
                            <p className="text-xs text-gray-500">Alert for transactions above amount</p>
                          </div>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                              $
                            </span>
                            <input
                              type="number"
                              name="highSpendingAlert"
                              value={formData.highSpendingAlert}
                              onChange={handleNumberInput}
                              className="w-32 bg-gray-600/50 border border-gray-500 rounded-lg pl-8 pr-4 py-2 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30 transition-all duration-300"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Toggle Alerts */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-yellow-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="text-sm font-medium text-gray-300">Unusual Activity</label>
                              <p className="text-xs text-gray-500">Monitor suspicious transactions</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                name="unusualActivity"
                                checked={formData.unusualActivity}
                                onChange={handleInputChange}
                                className="sr-only peer"
                              />
                              <div className="w-12 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-yellow-500 to-orange-500"></div>
                            </label>
                          </div>
                        </div>

                        <div className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-yellow-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="text-sm font-medium text-gray-300">Market Updates</label>
                              <p className="text-xs text-gray-500">Financial market news</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                name="marketUpdates"
                                checked={formData.marketUpdates}
                                onChange={handleInputChange}
                                className="sr-only peer"
                              />
                              <div className="w-12 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-yellow-500 to-orange-500"></div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notification Settings */}
                {activeSection === 'notifications' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <PieChart className="w-6 h-6 text-purple-400" />
                      Notification Preferences
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { name: 'emailNotifications', label: 'Email Notifications', description: 'Receive alerts via email' },
                        { name: 'pushNotifications', label: 'Push Notifications', description: 'Browser & mobile push alerts' },
                        { name: 'smsAlerts', label: 'SMS Alerts', description: 'Text message notifications' },
                        { name: 'weeklyReports', label: 'Weekly Reports', description: 'Automated weekly summaries' }
                      ].map((notification) => (
                        <div key={notification.name} className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-purple-500/30 transition-all duration-300">
                          <div className="flex items-center justify-between">
                            <div>
                              <label className="text-sm font-medium text-gray-300">{notification.label}</label>
                              <p className="text-xs text-gray-500">{notification.description}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                name={notification.name}
                                checked={formData[notification.name]}
                                onChange={handleInputChange}
                                className="sr-only peer"
                              />
                              <div className="w-12 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-purple-500 to-pink-500"></div>
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeSection === 'security' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <Shield className="w-6 h-6 text-green-400" />
                      Security Settings
                    </h2>

                    <div className="space-y-6">
                      {/* Two-Factor Authentication */}
                      <div className="bg-gray-700/30 rounded-xl p-6 border border-gray-600/50 hover:border-green-500/30 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <label className="text-sm font-medium text-gray-300">Two-Factor Authentication</label>
                            <p className="text-xs text-gray-500">Add an extra layer of security to your account</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              name="twoFactorAuth"
                              checked={formData.twoFactorAuth}
                              onChange={handleInputChange}
                              className="sr-only peer"
                            />
                            <div className="w-12 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-green-500 to-emerald-500"></div>
                          </label>
                        </div>
                        {formData.twoFactorAuth && (
                          <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                            <p className="text-green-400 text-sm">✓ Two-factor authentication is now enabled</p>
                          </div>
                        )}
                      </div>

                      {/* Other Security Options */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { name: 'biometricLogin', label: 'Biometric Login', description: 'Use fingerprint or face ID' },
                          { name: 'privacyMode', label: 'Privacy Mode', description: 'Hide sensitive data' }
                        ].map((security) => (
                          <div key={security.name} className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/50 hover:border-green-500/30 transition-all duration-300">
                            <div className="flex items-center justify-between">
                              <div>
                                <label className="text-sm font-medium text-gray-300">{security.label}</label>
                                <p className="text-xs text-gray-500">{security.description}</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  name={security.name}
                                  checked={formData[security.name]}
                                  onChange={handleInputChange}
                                  className="sr-only peer"
                                />
                                <div className="w-12 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-green-500 to-emerald-500"></div>
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Session Timeout */}
                      <div className="bg-gray-700/30 rounded-xl p-6 border border-gray-600/50 hover:border-green-500/30 transition-all duration-300">
                        <label className="text-sm font-medium text-gray-300 mb-4 block">Session Timeout</label>
                        <select
                          name="sessionTimeout"
                          value={formData.sessionTimeout}
                          onChange={handleInputChange}
                          className="w-full bg-gray-600/50 border border-gray-500 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/30 transition-all duration-300"
                        >
                          {sessionTimeouts.map(timeout => (
                            <option key={timeout.value} value={timeout.value}>
                              {timeout.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Billing Settings */}
                {activeSection === 'billing' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                      <CreditCard className="w-6 h-6 text-red-400" />
                      Billing & Subscription
                    </h2>
                    
                    <div className="text-center py-12">
                      <CreditCard className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-400 mb-2">Billing Settings</h3>
                      <p className="text-gray-500">Manage your subscription and payment methods</p>
                      <button className="mt-4 bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold py-2 px-6 rounded-xl transition-all duration-300 transform hover:scale-105">
                        Upgrade to Premium
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
