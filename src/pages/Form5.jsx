import React, { useState } from 'react';
import { Check, X, Plus, Minus, Star, Zap, Crown, CreditCard, ArrowRight } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [customFeatures, setCustomFeatures] = useState(['Custom Domain']);
  const [newFeature, setNewFeature] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const plans = {
    basic: {
      name: 'Basic',
      icon: Star,
      color: 'blue',
      monthly: 9,
      yearly: 90,
      description: 'Perfect for individuals getting started',
      features: [
        'Up to 5 projects',
        'Basic analytics',
        '1GB storage',
        'Email support',
        'Standard templates'
      ]
    },
    pro: {
      name: 'Professional',
      icon: Zap,
      color: 'purple',
      monthly: 29,
      yearly: 290,
      description: 'Everything you need to grow your business',
      features: [
        'Unlimited projects',
        'Advanced analytics',
        '50GB storage',
        'Priority support',
        'Custom templates',
        'API access',
        'Team collaboration'
      ]
    },
    enterprise: {
      name: 'Enterprise',
      icon: Crown,
      color: 'orange',
      monthly: 99,
      yearly: 990,
      description: 'For large organizations with complex needs',
      features: [
        'Unlimited everything',
        'Custom analytics',
        '1TB storage',
        '24/7 dedicated support',
        'White-label solutions',
        'Advanced security',
        'SLA guarantee',
        'Custom integrations'
      ]
    }
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: 'from-blue-500 to-cyan-500',
      purple: 'from-purple-500 to-pink-500',
      orange: 'from-orange-500 to-red-500'
    };
    return colors[color] || colors.blue;
  };

  const getPrice = (planKey) => {
    const plan = plans[planKey];
    return billingPeriod === 'yearly' ? plan.yearly : plan.monthly;
  };

  const getSavings = (planKey) => {
    const plan = plans[planKey];
    const yearlyTotal = plan.yearly;
    const monthlyTotal = plan.monthly * 12;
    return monthlyTotal - yearlyTotal;
  };

  const addCustomFeature = () => {
    if (newFeature.trim() && !customFeatures.includes(newFeature.trim())) {
      setCustomFeatures(prev => [...prev, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const removeCustomFeature = (featureToRemove) => {
    setCustomFeatures(prev => prev.filter(feature => feature !== featureToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const PlanCard = ({ planKey, isPopular }) => {
    const plan = plans[planKey];
    const Icon = plan.icon;
    const isSelected = selectedPlan === planKey;
    const price = getPrice(planKey);
    const savings = getSavings(planKey);

    return (
      <div className={`relative rounded-2xl border-2 transition-all duration-300 ${
        isSelected 
          ? `border-${plan.color}-500 shadow-2xl scale-105` 
          : 'border-gray-300 shadow-lg hover:shadow-xl hover:scale-[1.02]'
      } ${isPopular ? 'bg-gradient-to-b from-white to-gray-50' : 'bg-white'}`}>
        
        {isPopular && (
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
              Most Popular
            </div>
          </div>
        )}

        <div className="p-8">
          {/* Plan Header */}
          <div className="text-center mb-6">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${getColorClasses(plan.color)} flex items-center justify-center shadow-lg`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
            <p className="text-gray-600 text-sm">{plan.description}</p>
          </div>

          {/* Price */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-1 mb-2">
              <span className="text-4xl font-bold text-gray-900">${price}</span>
              <span className="text-gray-600">
                /{billingPeriod === 'yearly' ? 'year' : 'month'}
              </span>
            </div>
            
            {billingPeriod === 'yearly' && savings > 0 && (
              <div className="flex items-center justify-center gap-2 text-green-600 text-sm font-medium">
                <Check className="w-4 h-4" />
                Save ${savings} yearly
              </div>
            )}
          </div>

          {/* Select Button */}
          <button
            onClick={() => setSelectedPlan(planKey)}
            className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 mb-6 ${
              isSelected
                ? `bg-gradient-to-r ${getColorClasses(plan.color)} text-white shadow-lg`
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isSelected ? 'Selected' : 'Choose Plan'}
          </button>

          {/* Features */}
          <div className="space-y-3">
            {plan.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select the perfect plan for your needs. All plans include our core features with flexible options to scale.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  billingPeriod === 'monthly'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                  billingPeriod === 'yearly'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <PlanCard planKey="basic" />
          <PlanCard planKey="pro" isPopular={true} />
          <PlanCard planKey="enterprise" />
        </div>

        {/* Custom Features Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Customize Your Plan</h2>
            <p className="text-gray-600">Add extra features to tailor the plan to your specific needs</p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Add Feature Input */}
            <div className="flex gap-3 mb-6">
              <input
                type="text"
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomFeature())}
                className="flex-1 bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                placeholder="Enter custom feature..."
              />
              <button
                onClick={addCustomFeature}
                className="px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add
              </button>
            </div>

            {/* Custom Features List */}
            {customFeatures.length > 0 && (
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Custom Features</h3>
                <div className="space-y-2">
                  {customFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center justify-between bg-white rounded-lg px-4 py-3 border border-gray-200">
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                      <button
                        onClick={() => removeCustomFeature(feature)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary & Checkout */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Order Summary</h2>
            
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{plans[selectedPlan].name} Plan</h3>
                  <p className="text-gray-600 text-sm">
                    {billingPeriod === 'yearly' ? 'Yearly billing' : 'Monthly billing'}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-900">
                    ${getPrice(selectedPlan)}
                    <span className="text-gray-600 text-sm">
                      /{billingPeriod === 'yearly' ? 'year' : 'month'}
                    </span>
                  </div>
                  {billingPeriod === 'yearly' && (
                    <div className="text-green-600 text-sm">
                      Save ${getSavings(selectedPlan)}/year
                    </div>
                  )}
                </div>
              </div>

              {/* Features Summary */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 mb-2">Included Features:</h4>
                {plans[selectedPlan].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" />
                    {feature}
                  </div>
                ))}
                {customFeatures.map((feature, index) => (
                  <div key={`custom-${index}`} className="flex items-center gap-2 text-sm text-purple-600">
                    <Plus className="w-4 h-4" />
                    {feature} <span className="text-xs bg-purple-100 px-2 py-1 rounded-full">Custom</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || showSuccess}
              className={`w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 ${
                showSuccess ? 'from-green-600 to-green-700' : ''
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : showSuccess ? (
                <>
                  <Check className="w-6 h-6" />
                  Plan Activated Successfully!
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  Complete Subscription
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Security Note */}
            <div className="text-center mt-4">
              <p className="text-gray-500 text-sm">
                🔒 Secure payment. Cancel anytime. 30-day money-back guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
