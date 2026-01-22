import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Mail, 
  CreditCard, 
  Zap, 
  CheckCircle, 
  Star, 
  ArrowRight,
  Play,
  Shield,
  Globe,
  MessageSquare,
  BarChart3,
  ChevronRight,
  X,
  Settings,
  HelpCircle,
  FileText,
  Calendar,
  Download,
  Upload,
  Filter,
  Search,
  Bell,
  User,
  LogOut,
  Eye,
  Edit,
  Trash2,
  Plus,
  MoreHorizontal
} from 'lucide-react';

const SalesPersonaAI = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [emailSequence, setEmailSequence] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedProfiles, setGeneratedProfiles] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    darkMode: false,
    autoGenerate: true,
    language: 'english'
  });

  // Mock data for generated sales rep profiles
  const mockProfiles = [
    {
      id: 1,
      name: 'Alex Morgan',
      role: 'Enterprise Sales Executive',
      bio: 'Seasoned B2B sales professional with 8+ years in SaaS. Specializes in enterprise account management and complex sales cycles. Fluent in value-based selling and relationship building.',
      email: 'alex.morgan@salespersona.ai',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      industry: 'SaaS/Tech',
      performance: 4.8,
      emailsSent: 147,
      replyRate: '22%',
      status: 'active'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'Account Development Representative',
      bio: 'Dynamic sales development rep with expertise in lead qualification and outbound prospecting. Skilled at creating engaging outreach sequences that convert cold leads to qualified opportunities.',
      email: 'sarah.chen@salespersona.ai',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      industry: 'B2B Services',
      performance: 4.6,
      emailsSent: 89,
      replyRate: '18%',
      status: 'active'
    },
    {
      id: 3,
      name: 'Marcus Johnson',
      role: 'Sales Director',
      bio: 'Strategic sales leader with 12+ years building and scaling high-performance teams. Expert in sales process optimization, coaching, and driving revenue growth in competitive markets.',
      email: 'marcus.johnson@salespersona.ai',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      industry: 'Enterprise Software',
      performance: 4.9,
      emailsSent: 203,
      replyRate: '25%',
      status: 'active'
    },
    {
      id: 4,
      name: 'Jessica Williams',
      role: 'Customer Success Manager',
      bio: 'Passionate about customer relationships and retention. Expert at onboarding new clients and ensuring long-term success with our platform.',
      email: 'jessica.williams@salespersona.ai',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
      industry: 'Customer Success',
      performance: 4.7,
      emailsSent: 76,
      replyRate: '28%',
      status: 'paused'
    }
  ];

  // Mock subscription plans
  const subscriptionPlans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 17,
      period: 'month',
      description: 'Perfect for individual founders and small teams',
      features: [
        '5 AI Sales Rep Profiles',
        '100 Outreach Emails/Month',
        'Basic Email Sequences',
        'Standard Support'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 49,
      period: 'month',
      description: 'Ideal for growing sales teams',
      features: [
        '15 AI Sales Rep Profiles',
        '500 Outreach Emails/Month',
        'Advanced Email Sequences',
        'AI-Generated Profile Images',
        'Priority Support',
        'Custom Branding'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 99,
      period: 'month',
      description: 'For organizations with extensive outreach needs',
      features: [
        'Unlimited AI Sales Rep Profiles',
        '2000 Outreach Emails/Month',
        'Custom Email Sequence Templates',
        'AI-Generated Profile Images',
        'Dedicated Account Manager',
        'API Access',
        'Advanced Analytics'
      ],
      popular: false
    }
  ];

  // Mock email sequences
  const emailSequences = [
    {
      id: 1,
      name: 'Cold Outreach - SaaS',
      subject: 'Streamline your operations with [Product]',
      preview: 'Hi [First Name], I noticed your company is in the [Industry] space and thought our solution could help streamline your operations...',
      opens: '72%',
      replies: '18%',
      status: 'active',
      usedBy: 'Alex Morgan, Sarah Chen'
    },
    {
      id: 2,
      name: 'Follow-Up - Value Add',
      subject: 'Following up on my previous email',
      preview: 'Hi [First Name], Just wanted to follow up on my previous email. I thought this case study might be relevant to your business...',
      opens: '65%',
      replies: '12%',
      status: 'active',
      usedBy: 'Marcus Johnson'
    },
    {
      id: 3,
      name: 'Re-engagement',
      subject: 'Checking in - any interest in [Benefit]?',
      preview: 'Hi [First Name], I know you\'re busy but wanted to check if you had any interest in learning how [Product] can deliver [Benefit]...',
      opens: '58%',
      replies: '8%',
      status: 'draft',
      usedBy: 'Not assigned'
    }
  ];

  // Mock notifications
  const mockNotifications = [
    {
      id: 1,
      title: 'New AI Profile Generated',
      message: 'Your sales persona "Taylor Reynolds" is ready to use',
      time: '5 minutes ago',
      read: false,
      type: 'success'
    },
    {
      id: 2,
      title: 'Email Sequence Completed',
      message: 'Cold Outreach sequence sent to 25 contacts',
      time: '1 hour ago',
      read: false,
      type: 'info'
    },
    {
      id: 3,
      title: 'Subscription Renewal',
      message: 'Your Professional plan renews in 7 days',
      time: '2 hours ago',
      read: true,
      type: 'warning'
    }
  ];

  // Mock user profile
  const mockUserProfile = {
    name: 'Michael Rodriguez',
    email: 'michael@startup.com',
    company: 'TechStart Inc.',
    plan: 'Professional',
    memberSince: 'January 2023',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80'
  };

  // Mock analytics data
  const analyticsData = {
    totalEmails: 847,
    averageReplyRate: 18.5,
    profilesActive: 4,
    sequencesActive: 3,
    monthlyGrowth: 12.3
  };

  useEffect(() => {
    setGeneratedProfiles(mockProfiles);
    setNotifications(mockNotifications);
    setUserProfile(mockUserProfile);
  }, []);

  const handleGenerateEmail = () => {
    if (!emailSequence.trim()) return;
    
    setIsGenerating(true);
    // Simulate API call delay
    setTimeout(() => {
      setIsGenerating(false);
      // In a real app, we would update state with the generated email
      alert('Email sequence generated successfully!');
      setEmailSequence('');
    }, 1500);
  };

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setIsPaymentModalOpen(true);
  };

  const handlePayment = () => {
    // In a real app, this would integrate with Stripe
    alert(`Proceeding to Stripe checkout for ${selectedPlan.name} plan - $${selectedPlan.price}/${selectedPlan.period}`);
    setIsPaymentModalOpen(false);
  };

  const handleSettingsChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const toggleProfileStatus = (id) => {
    setGeneratedProfiles(profiles.map(profile => 
      profile.id === id ? { 
        ...profile, 
        status: profile.status === 'active' ? 'paused' : 'active' 
      } : profile
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 text-slate-800">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">SalesPersona AI</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={`font-medium ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setActiveTab('profiles')}
                className={`font-medium ${activeTab === 'profiles' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'}`}
              >
                AI Profiles
              </button>
              <button 
                onClick={() => setActiveTab('emails')}
                className={`font-medium ${activeTab === 'emails' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'}`}
              >
                Email Sequences
              </button>
              <button 
                onClick={() => setActiveTab('analytics')}
                className={`font-medium ${activeTab === 'analytics' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'}`}
              >
                Analytics
              </button>
              <button 
                onClick={() => setActiveTab('pricing')}
                className={`font-medium ${activeTab === 'pricing' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'}`}
              >
                Pricing
              </button>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="p-2 text-slate-600 hover:text-slate-900 relative">
                  <Bell className="h-5 w-5" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                      {notifications.filter(n => !n.read).length}
                    </span>
                  )}
                </button>
              </div>
              <button 
                onClick={() => setActiveTab('settings')}
                className="p-2 text-slate-600 hover:text-slate-900"
              >
                <Settings className="h-5 w-5" />
              </button>
              <div className="relative">
                <button className="flex items-center space-x-2 text-slate-700">
                  <img 
                    src={userProfile?.image} 
                    alt={userProfile?.name}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <span className="hidden sm:block font-medium">{userProfile?.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Dashboard View */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Stats Cards */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">AI Profiles Created</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{generatedProfiles.length}</h3>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">Emails Sent</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{analyticsData.totalEmails}</h3>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">Reply Rate</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{analyticsData.averageReplyRate}%</h3>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">Monthly Growth</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">+{analyticsData.monthlyGrowth}%</h3>
                  </div>
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <Zap className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Profiles */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Your AI Sales Team</h2>
                  <button 
                    onClick={() => setActiveTab('profiles')}
                    className="text-blue-600 font-medium flex items-center space-x-1"
                  >
                    <span>View All</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  {generatedProfiles.slice(0, 3).map(profile => (
                    <div key={profile.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={profile.image} 
                          alt={profile.name}
                          className="h-12 w-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-slate-900">{profile.name}</h3>
                          <p className="text-sm text-slate-600">{profile.role}</p>
                          <div className="flex items-center mt-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm text-slate-700 ml-1">{profile.performance}</span>
                            <span className={`ml-3 px-2 py-1 rounded-full text-xs ${
                              profile.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {profile.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Recent Email Sequences */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Email Sequences</h2>
                
                <div className="space-y-4">
                  {emailSequences.slice(0, 2).map(sequence => (
                    <div key={sequence.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-slate-900">{sequence.name}</h3>
                          <p className="text-sm font-medium text-slate-700 mt-1">{sequence.subject}</p>
                          <p className="text-sm text-slate-600 mt-2 line-clamp-2">{sequence.preview}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm">
                            <span className="text-slate-600">Opens: </span>
                            <span className="font-medium text-slate-900">{sequence.opens}</span>
                          </div>
                          <div className="text-sm mt-1">
                            <span className="text-slate-600">Replies: </span>
                            <span className="font-medium text-slate-900">{sequence.replies}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button 
                  onClick={() => setActiveTab('profiles')}
                  className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center hover:bg-blue-100 transition-colors"
                >
                  <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <span className="font-medium text-slate-900">Create New Profile</span>
                </button>
                <button 
                  onClick={() => setActiveTab('emails')}
                  className="bg-green-50 border border-green-200 rounded-lg p-4 text-center hover:bg-green-100 transition-colors"
                >
                  <Mail className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <span className="font-medium text-slate-900">Generate Email</span>
                </button>
                <button 
                  onClick={() => setActiveTab('analytics')}
                  className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center hover:bg-purple-100 transition-colors"
                >
                  <BarChart3 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <span className="font-medium text-slate-900">View Analytics</span>
                </button>
                <button 
                  onClick={() => setActiveTab('pricing')}
                  className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center hover:bg-amber-100 transition-colors"
                >
                  <CreditCard className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                  <span className="font-medium text-slate-900">Upgrade Plan</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI Profiles View */}
        {activeTab === 'profiles' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-slate-900">AI Sales Team Profiles</h1>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Create New Profile</span>
              </button>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
                <div className="flex space-x-4">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search profiles..." 
                      className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <button className="flex items-center space-x-2 border border-slate-300 px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50">
                    <Filter className="h-4 w-4" />
                    <span>Filter</span>
                  </button>
                </div>
                <div className="flex space-x-2">
                  <button className="border border-slate-300 px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50">
                    <Download className="h-4 w-4" />
                  </button>
                  <button className="border border-slate-300 px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50">
                    <Upload className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generatedProfiles.map(profile => (
                  <div key={profile.id} className="border border-slate-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                    <div className="flex flex-col items-center text-center">
                      <img 
                        src={profile.image} 
                        alt={profile.name}
                        className="h-20 w-20 rounded-full object-cover mb-4"
                      />
                      <h3 className="font-bold text-slate-900 text-lg">{profile.name}</h3>
                      <p className="text-sm text-blue-600 font-medium">{profile.role}</p>
                      <div className="flex items-center mt-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-slate-700 ml-1">{profile.performance}</span>
                      </div>
                      <p className="text-sm text-slate-600 mt-3 line-clamp-3">{profile.bio}</p>
                      
                      <div className="grid grid-cols-2 gap-2 w-full mt-4 text-xs">
                        <div className="text-center p-2 bg-slate-50 rounded">
                          <div className="font-bold text-slate-900">{profile.emailsSent}</div>
                          <div className="text-slate-600">Emails</div>
                        </div>
                        <div className="text-center p-2 bg-slate-50 rounded">
                          <div className="font-bold text-slate-900">{profile.replyRate}</div>
                          <div className="text-slate-600">Reply Rate</div>
                        </div>
                      </div>
                      
                      <div className="mt-4 w-full space-y-2">
                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm">
                          Send Emails as {profile.name.split(' ')[0]}
                        </button>
                        <div className="flex space-x-2">
                          <button className="flex-1 border border-slate-300 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors text-sm flex items-center justify-center">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </button>
                          <button 
                            onClick={() => toggleProfileStatus(profile.id)}
                            className={`flex-1 py-2 rounded-lg font-medium transition-colors text-sm flex items-center justify-center ${
                              profile.status === 'active' 
                                ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' 
                                : 'bg-green-100 text-green-800 hover:bg-green-200'
                            }`}
                          >
                            {profile.status === 'active' ? 'Pause' : 'Activate'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Add New Profile Card */}
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-5 flex flex-col items-center justify-center text-center hover:border-blue-400 transition-colors cursor-pointer min-h-[300px]">
                  <div className="bg-blue-100 p-3 rounded-full mb-4">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">Create New AI Profile</h3>
                  <p className="text-sm text-slate-600 mt-2">Generate a new sales persona with custom bio and AI-generated image</p>
                  <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm">
                    Generate Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Email Sequences View */}
        {activeTab === 'emails' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-slate-900">Email Sequences</h1>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Create New Sequence</span>
              </button>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Generate New Email Sequence</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Purpose</label>
                    <select className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>Cold Outreach</option>
                      <option>Follow-Up</option>
                      <option>Re-engagement</option>
                      <option>Product Announcement</option>
                      <option>Event Invitation</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Target Industry</label>
                    <input 
                      type="text" 
                      className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      placeholder="e.g., SaaS, E-commerce, Healthcare"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Key Value Proposition</label>
                  <textarea 
                    value={emailSequence}
                    onChange={(e) => setEmailSequence(e.target.value)}
                    rows="4"
                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                    placeholder="Describe the main benefit your product/service provides..."
                  />
                </div>
                
                <div className="flex justify-end">
                  <button 
                    onClick={handleGenerateEmail}
                    disabled={isGenerating || !emailSequence.trim()}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                      isGenerating || !emailSequence.trim() 
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isGenerating ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="h-5 w-5" />
                        <span>Generate Email Sequence</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Your Email Templates</h2>
              
              <div className="space-y-4">
                {emailSequences.map(sequence => (
                  <div key={sequence.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-bold text-slate-900">{sequence.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            sequence.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {sequence.status}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-slate-700">{sequence.subject}</p>
                        <p className="text-sm text-slate-600 mt-2">{sequence.preview}</p>
                        <p className="text-xs text-slate-500 mt-2">Used by: {sequence.usedBy}</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-sm">
                          <span className="text-slate-600">Opens: </span>
                          <span className="font-medium text-slate-900">{sequence.opens}</span>
                        </div>
                        <div className="text-sm mt-1">
                          <span className="text-slate-600">Replies: </span>
                          <span className="font-medium text-slate-900">{sequence.replies}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end mt-4 space-x-2">
                      <button className="text-slate-700 border border-slate-300 px-3 py-1 rounded-lg text-sm hover:bg-slate-50 transition-colors flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </button>
                      <button className="text-slate-700 border border-slate-300 px-3 py-1 rounded-lg text-sm hover:bg-slate-50 transition-colors flex items-center">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </button>
                      <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                        Use This
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analytics View */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-slate-900">Performance Analytics</h1>
              <div className="flex space-x-2">
                <select className="border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                  <option>Last year</option>
                </select>
                <button className="border border-slate-300 px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">Total Emails Sent</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{analyticsData.totalEmails}</h3>
                    <p className="text-green-600 text-sm mt-1">+12% from last month</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">Average Reply Rate</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{analyticsData.averageReplyRate}%</h3>
                    <p className="text-green-600 text-sm mt-1">+2.5% from last month</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <MessageSquare className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">Active Profiles</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{analyticsData.profilesActive}</h3>
                    <p className="text-slate-500 text-sm mt-1">of 15 available</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500">Active Sequences</p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{analyticsData.sequencesActive}</h3>
                    <p className="text-slate-500 text-sm mt-1">8 templates available</p>
                  </div>
                  <div className="bg-amber-100 p-3 rounded-lg">
                    <Zap className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Performance by Profile */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Performance by Profile</h2>
                
                <div className="space-y-4">
                  {generatedProfiles.map(profile => (
                    <div key={profile.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={profile.image} 
                          alt={profile.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-medium text-slate-900">{profile.name}</h3>
                          <p className="text-sm text-slate-600">{profile.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-slate-900">{profile.replyRate}</div>
                        <div className="text-sm text-slate-600">reply rate</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Email Performance */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Email Sequence Performance</h2>
                
                <div className="space-y-4">
                  {emailSequences.map(sequence => (
                    <div key={sequence.id} className="p-3 border border-slate-200 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium text-slate-900">{sequence.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          sequence.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {sequence.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-slate-600">Open Rate: </span>
                          <span className="font-medium text-slate-900">{sequence.opens}</span>
                        </div>
                        <div>
                          <span className="text-slate-600">Reply Rate: </span>
                          <span className="font-medium text-slate-900">{sequence.replies}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Activity Timeline */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Activity</h2>
              
              <div className="space-y-4">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`flex items-start space-x-3 p-3 rounded-lg ${
                      notification.read ? 'bg-white' : 'bg-blue-50'
                    }`}
                  >
                    <div className={`p-2 rounded-full ${
                      notification.type === 'success' ? 'bg-green-100 text-green-600' :
                      notification.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      <Bell className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900">{notification.title}</h3>
                      <p className="text-sm text-slate-600">{notification.message}</p>
                      <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                    </div>
                    {!notification.read && (
                      <button 
                        onClick={() => markNotificationAsRead(notification.id)}
                        className="text-blue-600 text-sm font-medium"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pricing View */}
        {activeTab === 'pricing' && (
          <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
              <p className="text-lg text-slate-600">Start with our affordable Starter plan and scale as your business grows</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {subscriptionPlans.map(plan => (
                <div 
                  key={plan.id} 
                  className={`relative rounded-xl border ${
                    plan.popular 
                      ? 'border-blue-500 shadow-lg transform md:-translate-y-2' 
                      : 'border-slate-200 shadow-sm'
                  } bg-white p-6 flex flex-col h-full`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline">
                      <span className="text-3xl font-bold text-slate-900">${plan.price}</span>
                      <span className="text-slate-600 ml-1">/{plan.period}</span>
                    </div>
                    <p className="text-slate-600 mt-2">{plan.description}</p>
                  </div>
                  
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => handleSelectPlan(plan)}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                      plan.popular 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                    }`}
                  >
                    {userProfile?.plan === plan.name ? 'Current Plan' : 'Get Started'}
                  </button>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-xl shadow-sm p-8 border border-slate-200 max-w-4xl mx-auto">
              <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Everything You Need to Scale Your Outreach</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Globe className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">AI-Generated Profile Images</h4>
                    <p className="text-slate-600 mt-1">Create authentic-looking profile photos for your AI sales reps that match your brand aesthetic.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <MessageSquare className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Personalized Email Sequences</h4>
                    <p className="text-slate-600 mt-1">Tailor outreach emails to your specific industry, audience, and value proposition.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Shield className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Secure Stripe Payments</h4>
                    <p className="text-slate-600 mt-1">One-click subscription management with industry-leading security through Stripe.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Zap className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Instant Access</h4>
                    <p className="text-slate-600 mt-1">Get immediate access to your AI sales team dashboard after payment confirmation.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Plan Info */}
            {userProfile && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 max-w-2xl mx-auto">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Your Current Plan</h3>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-slate-600">You're on the <span className="font-bold text-slate-900">{userProfile.plan}</span> plan</p>
                    <p className="text-sm text-slate-500">Member since {userProfile.memberSince}</p>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Manage Subscription
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Settings View */}
        {activeTab === 'settings' && (
          <div className="space-y-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>
            
            {/* Profile Settings */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Profile Information</h2>
              
              <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-6">
                <div className="flex flex-col items-center">
                  <img 
                    src={userProfile?.image} 
                    alt={userProfile?.name}
                    className="h-24 w-24 rounded-full object-cover mb-4"
                  />
                  <button className="text-blue-600 text-sm font-medium">Change Photo</button>
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      defaultValue={userProfile?.name}
                      className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      defaultValue={userProfile?.email}
                      className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                    <input 
                      type="text" 
                      defaultValue={userProfile?.company}
                      className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (555) 123-4567"
                      className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
            
            {/* Notification Settings */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Notification Preferences</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-slate-900">Email Notifications</h3>
                    <p className="text-sm text-slate-600">Receive email updates about your account activity</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.emailNotifications}
                      onChange={(e) => handleSettingsChange('emailNotifications', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-slate-900">Dark Mode</h3>
                    <p className="text-sm text-slate-600">Switch to dark theme for the application</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.darkMode}
                      onChange={(e) => handleSettingsChange('darkMode', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-slate-900">Auto-Generate Profiles</h3>
                    <p className="text-sm text-slate-600">Automatically create AI profiles based on your industry</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.autoGenerate}
                      onChange={(e) => handleSettingsChange('autoGenerate', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
            
            {/* Account Management */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Account Management</h2>
              
              <div className="space-y-4">
                <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <h3 className="font-medium text-slate-900">Download My Data</h3>
                  <p className="text-sm text-slate-600">Export all your AI profiles and email sequences</p>
                </button>
                
                <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <h3 className="font-medium text-slate-900">Delete Account</h3>
                  <p className="text-sm text-slate-600">Permanently delete your account and all data</p>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Payment Modal */}
      {isPaymentModalOpen && selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">Confirm Your Plan</h3>
              <button 
                onClick={() => setIsPaymentModalOpen(false)}
                className="text-slate-500 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="bg-slate-50 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900">{selectedPlan.name} Plan</h4>
                  <p className="text-slate-600 text-sm">{selectedPlan.description}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-900">${selectedPlan.price}<span className="text-slate-600 text-sm font-normal">/{selectedPlan.period}</span></div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                  placeholder="your@email.com"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                    placeholder="1234 5678 9012 3456"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">CVC</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                    placeholder="123"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Date</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                    placeholder="MM/YY"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                  <select className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex space-x-3">
              <button 
                onClick={() => setIsPaymentModalOpen(false)}
                className="flex-1 border border-slate-300 text-slate-700 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handlePayment}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <CreditCard className="h-5 w-5" />
                <span>Pay ${selectedPlan.price}</span>
              </button>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-xs text-slate-500">Secure payment processed by Stripe. Your financial information is encrypted and never stored on our servers.</p>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-lg font-bold">SalesPersona AI</h2>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Contact</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Support</a>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-6 pt-6 text-center text-slate-400">
            <p>© 2023 SalesPersona AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SalesPersonaAI;
