import React, { useState } from 'react';
import { Target, Calendar, DollarSign, Users, FileText, Zap, Plus, X, Check, TrendingUp } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [formData, setFormData] = useState({
    // Campaign Info
    campaignName: '',
    description: '',
    objective: '',
    
    // Audience Targeting
    audienceType: 'custom',
    ageRange: [18, 65],
    locations: [],
    interests: [],
    newInterest: '',
    
    // Budget & Schedule
    budget: '',
    budgetType: 'daily',
    startDate: '',
    endDate: '',
    scheduleType: 'immediate'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const objectives = [
    { value: 'awareness', label: 'Brand Awareness', icon: '👁️' },
    { value: 'conversion', label: 'Conversions', icon: '🔄' },
    { value: 'traffic', label: 'Website Traffic', icon: '🌐' },
    { value: 'engagement', label: 'Engagement', icon: '💬' },
    { value: 'leads', label: 'Lead Generation', icon: '📈' }
  ];

  const audienceTypes = [
    { value: 'custom', label: 'Custom Audience' },
    { value: 'saved', label: 'Saved Audience' },
    { value: 'lookalike', label: 'Lookalike Audience' }
  ];

  const locations = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France'];
  const popularInterests = ['Technology', 'Travel', 'Fitness', 'Food', 'Fashion', 'Gaming', 'Business', 'Art'];

  // Handlers
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAgeRangeChange = (index, value) => {
    const newRange = [...formData.ageRange];
    newRange[index] = Math.max(0, Math.min(100, Number(value)));
    if (index === 0 && newRange[0] > newRange[1]) newRange[1] = newRange[0];
    if (index === 1 && newRange[1] < newRange[0]) newRange[0] = newRange[1];
    
    setFormData(prev => ({
      ...prev,
      ageRange: newRange
    }));
  };

  const toggleLocation = (location) => {
    setFormData(prev => ({
      ...prev,
      locations: prev.locations.includes(location)
        ? prev.locations.filter(l => l !== location)
        : [...prev.locations, location]
    }));
  };

  const toggleInterest = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const addCustomInterest = () => {
    if (formData.newInterest.trim() && !formData.interests.includes(formData.newInterest.trim())) {
      setFormData(prev => ({
        ...prev,
        interests: [...prev.interests, formData.newInterest.trim()],
        newInterest: ''
      }));
    }
  };

  const removeInterest = (interestToRemove) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.filter(interest => interest !== interestToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset after success
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        campaignName: '',
        description: '',
        objective: '',
        audienceType: 'custom',
        ageRange: [18, 65],
        locations: [],
        interests: [],
        newInterest: '',
        budget: '',
        budgetType: 'daily',
        startDate: '',
        endDate: '',
        scheduleType: 'immediate'
      });
    }, 3000);
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        
        {/* Gradient Header Card */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 mb-8 text-white text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8" />
            <h1 className="text-3xl md:text-4xl font-bold">Create Marketing Campaign</h1>
          </div>
          <p className="text-blue-100 text-lg">Reach your target audience and maximize ROI</p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <form onSubmit={handleSubmit}>
            
            {/* Campaign Information Section */}
            <div className="p-8 border-b border-gray-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Campaign Information</h2>
                  <p className="text-gray-600 text-sm">Basic details about your campaign</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Campaign Name */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Campaign Name</label>
                  <input
                    type="text"
                    name="campaignName"
                    value={formData.campaignName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 hover:border-gray-400"
                    placeholder="Summer Sale 2024"
                  />
                </div>

                {/* Campaign Objective */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Campaign Objective</label>
                  <select
                    name="objective"
                    value={formData.objective}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 hover:border-gray-400 appearance-none cursor-pointer"
                  >
                    <option value="">Select an objective</option>
                    {objectives.map(obj => (
                      <option key={obj.value} value={obj.value}>
                        {obj.icon} {obj.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-3">
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows="3"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 hover:border-gray-400 resize-none"
                    placeholder="Describe your campaign goals and target message..."
                  />
                </div>
              </div>
            </div>

            {/* Audience Targeting Section */}
            <div className="p-8 border-b border-gray-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Audience Targeting</h2>
                  <p className="text-gray-600 text-sm">Define who you want to reach</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Audience Type */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Audience Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {audienceTypes.map(type => (
                      <label key={type.value} className="relative">
                        <input
                          type="radio"
                          name="audienceType"
                          value={type.value}
                          checked={formData.audienceType === type.value}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-full p-4 border-2 border-gray-200 rounded-xl text-center cursor-pointer transition-all duration-300 peer-checked:border-purple-500 peer-checked:bg-purple-50 peer-checked:shadow-sm hover:border-gray-300">
                          <span className="text-sm font-medium text-gray-700">{type.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Age Range */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Age Range</label>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <input
                        type="number"
                        value={formData.ageRange[0]}
                        onChange={(e) => handleAgeRangeChange(0, e.target.value)}
                        min="13"
                        max="100"
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                      />
                    </div>
                    <span className="text-gray-500 font-medium">to</span>
                    <div className="flex-1">
                      <input
                        type="number"
                        value={formData.ageRange[1]}
                        onChange={(e) => handleAgeRangeChange(1, e.target.value)}
                        min="13"
                        max="100"
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Locations */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Locations</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {locations.map(location => (
                      <label key={location} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.locations.includes(location)}
                          onChange={() => toggleLocation(location)}
                          className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm text-gray-700">{location}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Interests</label>
                  
                  {/* Popular Interests */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {popularInterests.map(interest => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          formData.interests.includes(interest)
                            ? 'bg-purple-100 text-purple-700 border border-purple-300'
                            : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                        }`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>

                  {/* Custom Interest Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.newInterest}
                      onChange={(e) => setFormData(prev => ({ ...prev, newInterest: e.target.value }))}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomInterest())}
                      className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-4 py-2 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                      placeholder="Add custom interest..."
                    />
                    <button
                      type="button"
                      onClick={addCustomInterest}
                      className="px-4 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Selected Interests */}
                  {formData.interests.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">Selected Interests:</p>
                      <div className="flex flex-wrap gap-2">
                        {formData.interests.map(interest => (
                          <span
                            key={interest}
                            className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm border border-purple-300"
                          >
                            {interest}
                            <button
                              type="button"
                              onClick={() => removeInterest(interest)}
                              className="hover:text-purple-900 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Budget & Schedule Section */}
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Budget & Schedule</h2>
                  <p className="text-gray-600 text-sm">Set your campaign budget and timeline</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Budget */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Budget</label>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        required
                        min="0"
                        step="0.01"
                        className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 hover:border-gray-400"
                        placeholder="0.00"
                      />
                    </div>
                    <select
                      name="budgetType"
                      value={formData.budgetType}
                      onChange={handleInputChange}
                      className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 hover:border-gray-400"
                    >
                      <option value="daily">Daily</option>
                      <option value="lifetime">Lifetime</option>
                    </select>
                  </div>
                </div>

                {/* Schedule Type */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Schedule</label>
                  <select
                    name="scheduleType"
                    value={formData.scheduleType}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 hover:border-gray-400"
                  >
                    <option value="immediate">Start Immediately</option>
                    <option value="scheduled">Schedule for Later</option>
                  </select>
                </div>

                {/* Date Range */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    min={getTodayDate()}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 hover:border-gray-400"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    min={formData.startDate || getTomorrowDate()}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 hover:border-gray-400"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting || showSuccess}
                  className={`bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2 ${
                    showSuccess ? 'from-green-600 to-green-700' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating Campaign...
                    </>
                  ) : showSuccess ? (
                    <>
                      <Check className="w-5 h-5" />
                      Campaign Created!
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Launch Campaign
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
