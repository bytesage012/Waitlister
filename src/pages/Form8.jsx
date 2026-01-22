import React, { useState } from 'react';
import { Filter, Calendar, Users, TrendingUp, Sliders, X, Check, ChevronDown, ChevronUp } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [filters, setFilters] = useState({
    dateRange: '7d',
    customStartDate: '',
    customEndDate: '',
    metrics: ['sessions', 'conversions'],
    channels: ['organic', 'direct'],
    countries: ['US', 'CA', 'GB'],
    deviceTypes: ['desktop', 'mobile'],
    valueRange: [0, 10000],
    includeBots: false,
    includeInternal: false,
    compareToPrevious: true
  });

  const [isExpanded, setIsExpanded] = useState({
    date: true,
    channels: true,
    audience: false,
    advanced: false
  });

  const dateRanges = [
    { value: '1d', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: 'ytd', label: 'Year to date' },
    { value: 'custom', label: 'Custom range' }
  ];

  const metrics = [
    { value: 'sessions', label: 'Sessions', color: 'blue' },
    { value: 'users', label: 'Users', color: 'purple' },
    { value: 'pageviews', label: 'Pageviews', color: 'green' },
    { value: 'conversions', label: 'Conversions', color: 'orange' },
    { value: 'revenue', label: 'Revenue', color: 'red' },
    { value: 'bounceRate', label: 'Bounce Rate', color: 'yellow' }
  ];

  const channels = [
    { value: 'organic', label: 'Organic Search', count: 1245 },
    { value: 'direct', label: 'Direct', count: 892 },
    { value: 'social', label: 'Social Media', count: 567 },
    { value: 'email', label: 'Email', count: 334 },
    { value: 'referral', label: 'Referral', count: 278 },
    { value: 'paid', label: 'Paid Search', count: 156 }
  ];

  const countries = [
    { value: 'US', label: 'United States', count: 2456 },
    { value: 'CA', label: 'Canada', count: 1234 },
    { value: 'GB', label: 'United Kingdom', count: 987 },
    { value: 'DE', label: 'Germany', count: 765 },
    { value: 'FR', label: 'France', count: 654 },
    { value: 'AU', label: 'Australia', count: 543 },
    { value: 'JP', label: 'Japan', count: 432 },
    { value: 'BR', label: 'Brazil', count: 321 }
  ];

  const deviceTypes = [
    { value: 'desktop', label: 'Desktop', count: 2345 },
    { value: 'mobile', label: 'Mobile', count: 1890 },
    { value: 'tablet', label: 'Tablet', count: 456 }
  ];

  // Handlers
  const handleDateRangeChange = (value) => {
    setFilters(prev => ({ ...prev, dateRange: value }));
  };

  const handleMultiSelect = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }));
  };

  const handleToggle = (field) => {
    setFilters(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleValueRangeChange = (index, value) => {
    const newRange = [...filters.valueRange];
    newRange[index] = Math.max(0, Math.min(100000, Number(value)));
    if (index === 0 && newRange[0] > newRange[1]) newRange[1] = newRange[0];
    if (index === 1 && newRange[1] < newRange[0]) newRange[0] = newRange[1];
    
    setFilters(prev => ({ ...prev, valueRange: newRange }));
  };

  const toggleSection = (section) => {
    setIsExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const clearFilters = () => {
    setFilters({
      dateRange: '7d',
      customStartDate: '',
      customEndDate: '',
      metrics: ['sessions', 'conversions'],
      channels: ['organic', 'direct'],
      countries: ['US', 'CA', 'GB'],
      deviceTypes: ['desktop', 'mobile'],
      valueRange: [0, 10000],
      includeBots: false,
      includeInternal: false,
      compareToPrevious: true
    });
  };

  const applyFilters = () => {
    // In a real app, this would trigger data refetching
    console.log('Applying filters:', filters);
  };

  const getSelectedCount = (type) => {
    return filters[type].length;
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      purple: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      green: 'bg-green-500/20 text-green-300 border-green-500/30',
      orange: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      red: 'bg-red-500/20 text-red-300 border-red-500/30',
      yellow: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-start justify-center p-4">
      <div className="w-full max-w-6xl">
        
        {/* Dashboard Header */}
        <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-6 border border-gray-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Analytics Dashboard</h1>
              <p className="text-gray-400">Monitor your website performance and user behavior</p>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Data updated 2 minutes ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-gray-700/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Metric Cards */}
                <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">Sessions</span>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">12,456</div>
                  <div className="text-green-400 text-sm flex items-center gap-1">
                    <span>+12.4%</span>
                    <span className="text-gray-500">vs previous period</span>
                  </div>
                </div>
                
                <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">Conversions</span>
                    <Users className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">1,234</div>
                  <div className="text-green-400 text-sm flex items-center gap-1">
                    <span>+8.2%</span>
                    <span className="text-gray-500">vs previous period</span>
                  </div>
                </div>
                
                <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">Revenue</span>
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">$45,678</div>
                  <div className="text-green-400 text-sm flex items-center gap-1">
                    <span>+15.7%</span>
                    <span className="text-gray-500">vs previous period</span>
                  </div>
                </div>
              </div>

              {/* Chart Placeholder */}
              <div className="bg-gray-700/30 rounded-xl p-8 border border-gray-600/50 text-center">
                <div className="text-gray-400 mb-4">Analytics Chart Visualization</div>
                <div className="text-gray-500 text-sm">
                  Chart data is filtered by the current sidebar selections
                </div>
              </div>
            </div>
          </div>

          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <div className="bg-[#111118] rounded-2xl shadow-xl overflow-hidden border border-white/10">
                
                {/* Sidebar Header */}
                <div className="p-4 border-b border-white/10 bg-gray-900/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Filter className="w-5 h-5 text-purple-400" />
                      <h2 className="font-semibold text-white">Filters</h2>
                    </div>
                    <button
                      onClick={clearFilters}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      Clear All
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
                  
                  {/* Date Range Section */}
                  <div className="space-y-3">
                    <button
                      onClick={() => toggleSection('date')}
                      className="flex items-center justify-between w-full text-left"
                    >
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-400" />
                        <span className="font-medium text-white text-sm">Date Range</span>
                      </div>
                      {isExpanded.date ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isExpanded.date && (
                      <div className="space-y-3 pl-6">
                        {dateRanges.map(range => (
                          <label key={range.value} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              checked={filters.dateRange === range.value}
                              onChange={() => handleDateRangeChange(range.value)}
                              className="text-blue-500 focus:ring-blue-500"
                            />
                            <span className="text-gray-300 text-sm">{range.label}</span>
                          </label>
                        ))}

                        {filters.dateRange === 'custom' && (
                          <div className="space-y-2">
                            <input
                              type="date"
                              value={filters.customStartDate}
                              onChange={(e) => setFilters(prev => ({ ...prev, customStartDate: e.target.value }))}
                              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                            />
                            <input
                              type="date"
                              value={filters.customEndDate}
                              onChange={(e) => setFilters(prev => ({ ...prev, customEndDate: e.target.value }))}
                              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Metrics Section */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="font-medium text-white text-sm">Metrics</span>
                      </div>
                      <span className="text-gray-400 text-xs bg-gray-800 px-2 py-1 rounded">
                        {getSelectedCount('metrics')} selected
                      </span>
                    </div>

                    <div className="space-y-2">
                      {metrics.map(metric => (
                        <label key={metric.value} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.metrics.includes(metric.value)}
                            onChange={() => handleMultiSelect('metrics', metric.value)}
                            className="rounded border-gray-600 text-blue-500 focus:ring-blue-500 bg-gray-700"
                          />
                          <span className="text-gray-300 text-sm">{metric.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Channels Section */}
                  <div className="space-y-3">
                    <button
                      onClick={() => toggleSection('channels')}
                      className="flex items-center justify-between w-full text-left"
                    >
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-purple-400" />
                        <span className="font-medium text-white text-sm">Channels</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-xs bg-gray-800 px-2 py-1 rounded">
                          {getSelectedCount('channels')} selected
                        </span>
                        {isExpanded.channels ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>

                    {isExpanded.channels && (
                      <div className="space-y-2 pl-6">
                        {channels.map(channel => (
                          <label key={channel.value} className="flex items-center justify-between cursor-pointer group">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={filters.channels.includes(channel.value)}
                                onChange={() => handleMultiSelect('channels', channel.value)}
                                className="rounded border-gray-600 text-purple-500 focus:ring-purple-500 bg-gray-700"
                              />
                              <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                                {channel.label}
                              </span>
                            </div>
                            <span className="text-gray-500 text-xs">{channel.count.toLocaleString()}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Value Range Slider */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-orange-400" />
                      <span className="font-medium text-white text-sm">Value Range</span>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>${filters.valueRange[0].toLocaleString()}</span>
                        <span>${filters.valueRange[1].toLocaleString()}</span>
                      </div>
                      
                      <div className="relative">
                        <div className="absolute h-1 bg-gray-600 rounded-full w-full"></div>
                        <div 
                          className="absolute h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                          style={{
                            left: `${(filters.valueRange[0] / 100000) * 100}%`,
                            width: `${((filters.valueRange[1] - filters.valueRange[0]) / 100000) * 100}%`
                          }}
                        ></div>
                        
                        <input
                          type="range"
                          min="0"
                          max="100000"
                          value={filters.valueRange[0]}
                          onChange={(e) => handleValueRangeChange(0, e.target.value)}
                          className="absolute w-full h-1 appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-500 [&::-webkit-slider-thumb]:cursor-pointer"
                        />
                        
                        <input
                          type="range"
                          min="0"
                          max="100000"
                          value={filters.valueRange[1]}
                          onChange={(e) => handleValueRangeChange(1, e.target.value)}
                          className="absolute w-full h-1 appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-500 [&::-webkit-slider-thumb]:cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Advanced Options */}
                  <div className="space-y-3">
                    <button
                      onClick={() => toggleSection('advanced')}
                      className="flex items-center justify-between w-full text-left"
                    >
                      <span className="font-medium text-white text-sm">Advanced Options</span>
                      {isExpanded.advanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isExpanded.advanced && (
                      <div className="space-y-3 pl-6">
                        <label className="flex items-center justify-between cursor-pointer group">
                          <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                            Include Bot Traffic
                          </span>
                          <input
                            type="checkbox"
                            checked={filters.includeBots}
                            onChange={() => handleToggle('includeBots')}
                            className="sr-only peer"
                          />
                          <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-4 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-blue-500 relative"></div>
                        </label>

                        <label className="flex items-center justify-between cursor-pointer group">
                          <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                            Include Internal Traffic
                          </span>
                          <input
                            type="checkbox"
                            checked={filters.includeInternal}
                            onChange={() => handleToggle('includeInternal')}
                            className="sr-only peer"
                          />
                          <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-4 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-blue-500 relative"></div>
                        </label>

                        <label className="flex items-center justify-between cursor-pointer group">
                          <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                            Compare to Previous
                          </span>
                          <input
                            type="checkbox"
                            checked={filters.compareToPrevious}
                            onChange={() => handleToggle('compareToPrevious')}
                            className="sr-only peer"
                          />
                          <div className="w-8 h-4 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-4 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-blue-500 relative"></div>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Apply Button */}
                  <button
                    onClick={applyFilters}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
