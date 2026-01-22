import React, { useState } from 'react';
import { ToggleLeft, ToggleRight, Settings, Zap, Star, AlertCircle, Plus, X, Save, ArrowUp, ArrowDown, Edit3 } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [features, setFeatures] = useState([
    {
      id: '1',
      name: 'Dark Mode',
      description: 'Enable dark theme across the application',
      enabled: true,
      priority: 'high',
      category: 'ui'
    },
    {
      id: '2',
      name: 'AI Assistant',
      description: 'Integrate AI-powered suggestions and automation',
      enabled: false,
      priority: 'medium',
      category: 'ai'
    },
    {
      id: '3',
      name: 'Advanced Analytics',
      description: 'Access detailed reports and insights',
      enabled: true,
      priority: 'medium',
      category: 'analytics'
    },
    {
      id: '4',
      name: 'Team Collaboration',
      description: 'Real-time collaboration features',
      enabled: false,
      priority: 'low',
      category: 'collaboration'
    },
    {
      id: '5',
      name: 'API Access',
      description: 'Programmatic access to platform data',
      enabled: true,
      priority: 'high',
      category: 'integration'
    }
  ]);

  const [newFeature, setNewFeature] = useState({
    name: '',
    description: '',
    enabled: false,
    priority: 'medium',
    category: 'general'
  });

  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const priorities = [
    { value: 'high', label: 'High', color: 'red', icon: AlertCircle },
    { value: 'medium', label: 'Medium', color: 'yellow', icon: Zap },
    { value: 'low', label: 'Low', color: 'blue', icon: Settings }
  ];

  const categories = [
    { value: 'ui', label: 'User Interface', color: 'purple' },
    { value: 'ai', label: 'AI Features', color: 'green' },
    { value: 'analytics', label: 'Analytics', color: 'blue' },
    { value: 'collaboration', label: 'Collaboration', color: 'orange' },
    { value: 'integration', label: 'Integration', color: 'pink' },
    { value: 'general', label: 'General', color: 'gray' }
  ];

  // Handlers
  const toggleFeature = (featureId) => {
    setFeatures(prev => prev.map(feature =>
      feature.id === featureId
        ? { ...feature, enabled: !feature.enabled }
        : feature
    ));
  };

  const updateFeaturePriority = (featureId, newPriority) => {
    setFeatures(prev => prev.map(feature =>
      feature.id === featureId
        ? { ...feature, priority: newPriority }
        : feature
    ));
  };

  const moveFeature = (featureId, direction) => {
    setFeatures(prev => {
      const index = prev.findIndex(f => f.id === featureId);
      if ((direction === 'up' && index === 0) || (direction === 'down' && index === prev.length - 1)) {
        return prev;
      }
      
      const newFeatures = [...prev];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      [newFeatures[index], newFeatures[newIndex]] = [newFeatures[newIndex], newFeatures[index]];
      return newFeatures;
    });
  };

  const removeFeature = (featureId) => {
    setFeatures(prev => prev.filter(feature => feature.id !== featureId));
  };

  const handleNewFeatureChange = (field, value) => {
    setNewFeature(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addNewFeature = () => {
    if (!newFeature.name.trim()) return;
    
    const feature = {
      id: Math.random().toString(36).substr(2, 9),
      ...newFeature,
      name: newFeature.name.trim(),
      description: newFeature.description.trim()
    };
    
    setFeatures(prev => [...prev, feature]);
    setNewFeature({
      name: '',
      description: '',
      enabled: false,
      priority: 'medium',
      category: 'general'
    });
    setIsAdding(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const getPriorityColor = (priority) => {
    const priorityObj = priorities.find(p => p.value === priority);
    return priorityObj?.color || 'gray';
  };

  const getCategoryColor = (category) => {
    const categoryObj = categories.find(c => c.value === category);
    return categoryObj?.color || 'gray';
  };

  const getEnabledCount = () => {
    return features.filter(f => f.enabled).length;
  };

  const FeatureCard = ({ feature }) => {
    const PriorityIcon = priorities.find(p => p.value === feature.priority)?.icon || Settings;
    const priorityColor = getPriorityColor(feature.priority);
    const categoryColor = getCategoryColor(feature.category);

    return (
      <div className={`bg-gray-800/50 rounded-xl p-4 border transition-all duration-300 ${
        feature.enabled 
          ? 'border-green-500/30 hover:border-green-500/50' 
          : 'border-gray-700/50 hover:border-gray-600/50'
      }`}>
        
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleFeature(feature.id)}
              className={`relative inline-flex items-center cursor-pointer transition-all duration-300 ${
                feature.enabled ? 'text-green-500' : 'text-gray-500'
              }`}
            >
              {feature.enabled ? (
                <ToggleRight className="w-6 h-6" />
              ) : (
                <ToggleLeft className="w-6 h-6" />
              )}
            </button>
            
            <div>
              <h3 className="font-semibold text-white text-sm">{feature.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                  `bg-${priorityColor}-500/20 text-${priorityColor}-300 border border-${priorityColor}-500/30`
                }`}>
                  <PriorityIcon className="w-3 h-3" />
                  {priorities.find(p => p.value === feature.priority)?.label}
                </div>
                <div className={`px-2 py-1 rounded-full text-xs ${
                  `bg-${categoryColor}-500/20 text-${categoryColor}-300 border border-${categoryColor}-500/30`
                }`}>
                  {categories.find(c => c.value === feature.category)?.label}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => moveFeature(feature.id, 'up')}
              className="p-1 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => moveFeature(feature.id, 'down')}
              className="p-1 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
            <button
              onClick={() => removeFeature(feature.id)}
              className="p-1 text-gray-400 hover:text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-3">{feature.description}</p>

        {/* Priority Selector */}
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-xs">Priority:</span>
          <div className="flex gap-1">
            {priorities.map(priority => (
              <button
                key={priority.value}
                onClick={() => updateFeaturePriority(feature.id, priority.value)}
                className={`px-2 py-1 rounded text-xs transition-all duration-200 ${
                  feature.priority === priority.value
                    ? `bg-${priority.color}-500 text-white shadow-lg`
                    : `bg-gray-700 text-gray-400 hover:bg-gray-600`
                }`}
              >
                {priority.label.charAt(0)}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Feature Management
          </h1>
          <p className="text-gray-400">Enable, disable, and prioritize platform features</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="text-2xl font-bold text-white">{features.length}</div>
            <div className="text-gray-400 text-sm">Total Features</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="text-2xl font-bold text-green-400">{getEnabledCount()}</div>
            <div className="text-gray-400 text-sm">Enabled</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="text-2xl font-bold text-orange-400">
              {features.filter(f => f.priority === 'high').length}
            </div>
            <div className="text-gray-400 text-sm">High Priority</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="text-2xl font-bold text-blue-400">
              {features.filter(f => f.priority === 'low').length}
            </div>
            <div className="text-gray-400 text-sm">Low Priority</div>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-700/50">
          
          {/* Card Header */}
          <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Feature Toggles</h2>
                  <p className="text-gray-400 text-sm">Manage your platform's feature flags</p>
                </div>
              </div>
              
              <button
                onClick={() => setIsAdding(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Feature
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Add Feature Form */}
            {isAdding && (
              <div className="bg-gray-700/30 rounded-xl p-4 mb-6 border border-purple-500/30">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Feature Name</label>
                    <input
                      type="text"
                      value={newFeature.name}
                      onChange={(e) => handleNewFeatureChange('name', e.target.value)}
                      className="w-full bg-gray-600/50 border border-gray-500 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300"
                      placeholder="Enter feature name..."
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Category</label>
                    <select
                      value={newFeature.category}
                      onChange={(e) => handleNewFeatureChange('category', e.target.value)}
                      className="w-full bg-gray-600/50 border border-gray-500 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300"
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <label className="text-sm font-medium text-gray-300">Description</label>
                  <textarea
                    value={newFeature.description}
                    onChange={(e) => handleNewFeatureChange('description', e.target.value)}
                    rows="2"
                    className="w-full bg-gray-600/50 border border-gray-500 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300 resize-none"
                    placeholder="Describe the feature..."
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium text-gray-300">Enabled</label>
                      <button
                        onClick={() => handleNewFeatureChange('enabled', !newFeature.enabled)}
                        className={`relative inline-flex items-center cursor-pointer transition-all duration-300 ${
                          newFeature.enabled ? 'text-green-500' : 'text-gray-500'
                        }`}
                      >
                        {newFeature.enabled ? (
                          <ToggleRight className="w-6 h-6" />
                        ) : (
                          <ToggleLeft className="w-6 h-6" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium text-gray-300">Priority</label>
                      <select
                        value={newFeature.priority}
                        onChange={(e) => handleNewFeatureChange('priority', e.target.value)}
                        className="bg-gray-600/50 border border-gray-500 rounded-lg px-2 py-1 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300"
                      >
                        {priorities.map(priority => (
                          <option key={priority.value} value={priority.value}>
                            {priority.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsAdding(false)}
                      className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={addNewFeature}
                      disabled={!newFeature.name.trim()}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Add Feature
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Features Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {features.map(feature => (
                <FeatureCard key={feature.id} feature={feature} />
              ))}
            </div>

            {/* Empty State */}
            {features.length === 0 && (
              <div className="text-center py-12">
                <Settings className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-400 mb-2">No Features Configured</h3>
                <p className="text-gray-500 text-sm">Add your first feature to get started</p>
              </div>
            )}

            {/* Save Button */}
            {features.length > 0 && (
              <div className="flex justify-end mt-6 pt-6 border-t border-gray-700/50">
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || showSuccess}
                  className={`bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2 ${
                    showSuccess ? 'from-green-600 to-green-700' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving Changes...
                    </>
                  ) : showSuccess ? (
                    <>
                      <Check className="w-5 h-5" />
                      Changes Saved!
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Configuration
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
