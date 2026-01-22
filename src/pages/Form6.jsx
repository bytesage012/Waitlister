import React, { useState, useRef } from 'react';
import { User, Mail, Link, Camera, Save, Upload, X, Github, Twitter, Linkedin, Instagram, Globe } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [formData, setFormData] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    username: 'alexjohnson',
    bio: 'Product designer and frontend developer passionate about creating beautiful, functional interfaces.',
    website: 'https://alexjohnson.design'
  });
  
  const [socialLinks, setSocialLinks] = useState([
    { platform: 'github', url: 'https://github.com/alexjohnson', username: 'alexjohnson' },
    { platform: 'twitter', url: 'https://twitter.com/alexjohnson', username: 'alexj' },
    { platform: 'linkedin', url: 'https://linkedin.com/in/alexjohnson', username: 'alex-johnson' }
  ]);
  
  const [profileImage, setProfileImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const socialPlatforms = [
    { id: 'github', name: 'GitHub', icon: Github, color: 'gray', placeholder: 'username' },
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'blue', placeholder: 'username' },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'blue', placeholder: 'profile-id' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'pink', placeholder: 'username' },
    { id: 'website', name: 'Personal Website', icon: Globe, color: 'purple', placeholder: 'https://...' }
  ];

  // Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('border-purple-400', 'bg-purple-500/10');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-purple-400', 'bg-purple-500/10');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-purple-400', 'bg-purple-500/10');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateSocialLink = (platform, value) => {
    const existingIndex = socialLinks.findIndex(link => link.platform === platform);
    
    if (existingIndex >= 0) {
      // Update existing
      if (value.trim() === '') {
        // Remove if empty
        setSocialLinks(prev => prev.filter(link => link.platform !== platform));
      } else {
        // Update value
        setSocialLinks(prev => prev.map(link => 
          link.platform === platform 
            ? { ...link, username: value, url: generateSocialUrl(platform, value) }
            : link
        ));
      }
    } else if (value.trim() !== '') {
      // Add new
      setSocialLinks(prev => [...prev, {
        platform,
        username: value,
        url: generateSocialUrl(platform, value)
      }]);
    }
  };

  const generateSocialUrl = (platform, username) => {
    const baseUrls = {
      github: 'https://github.com/',
      twitter: 'https://twitter.com/',
      linkedin: 'https://linkedin.com/in/',
      instagram: 'https://instagram.com/',
      website: ''
    };
    
    if (platform === 'website') {
      return username.startsWith('http') ? username : `https://${username}`;
    }
    
    return `${baseUrls[platform]}${username}`;
  };

  const getSocialValue = (platform) => {
    const link = socialLinks.find(link => link.platform === platform);
    return link ? link.username : '';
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

  const getPlatformColor = (color) => {
    const colors = {
      gray: 'bg-gray-500/20 border-gray-500/30 text-gray-400',
      blue: 'bg-blue-500/20 border-blue-500/30 text-blue-400',
      pink: 'bg-pink-500/20 border-pink-500/30 text-pink-400',
      purple: 'bg-purple-500/20 border-purple-500/30 text-purple-400'
    };
    return colors[color] || colors.gray;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Edit Profile
          </h1>
          <p className="text-gray-400">Update your personal information and social links</p>
        </div>

        {/* Main Form Card */}
        <div className="bg-[#0B0B0F] rounded-2xl shadow-2xl overflow-hidden border border-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            
            {/* Left Column - Avatar & Social */}
            <div className="lg:col-span-1 p-8 border-b lg:border-b-0 lg:border-r border-gray-800">
              
              {/* Avatar Upload */}
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-4 mx-auto overflow-hidden border-4 border-gray-800">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-12 h-12 text-white" />
                    )}
                  </div>
                  
                  {/* Upload Button */}
                  <div
                    className="absolute bottom-2 right-2 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer border-2 border-gray-700 hover:border-purple-500 transition-all duration-300 group"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera className="w-4 h-4 text-gray-400 group-hover:text-purple-400" />
                  </div>
                  
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </div>

                {/* Upload Zone */}
                <div
                  className="border-2 border-dashed border-gray-700 rounded-xl p-4 text-center transition-all duration-300 cursor-pointer hover:border-purple-500 hover:bg-purple-500/10"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">
                    Drag & drop or <span className="text-purple-400">browse</span>
                  </p>
                  <p className="text-gray-500 text-xs mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Link className="w-5 h-5 text-purple-400" />
                  Social Links
                </h3>
                
                <div className="space-y-3">
                  {socialPlatforms.map((platform) => {
                    const Icon = platform.icon;
                    const value = getSocialValue(platform.id);
                    
                    return (
                      <div key={platform.id} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${getPlatformColor(platform.color)}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => updateSocialLink(platform.id, e.target.value)}
                          placeholder={platform.placeholder}
                          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all duration-300 text-sm"
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Active Social Links */}
                {socialLinks.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-sm font-medium text-gray-400 mb-3">Active Links</h4>
                    <div className="space-y-2">
                      {socialLinks.map((link) => {
                        const platform = socialPlatforms.find(p => p.id === link.platform);
                        const Icon = platform?.icon || Globe;
                        
                        return (
                          <div key={link.platform} className="flex items-center justify-between bg-gray-800/50 rounded-lg px-3 py-2 border border-gray-700">
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4 text-gray-400" />
                              <span className="text-white text-sm">{link.username}</span>
                            </div>
                            <button
                              onClick={() => updateSocialLink(link.platform, '')}
                              className="text-gray-500 hover:text-red-400 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Profile Information */}
            <div className="lg:col-span-2 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Personal Information Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <User className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Personal Information</h2>
                    <p className="text-gray-400 text-sm">Update your basic profile details</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 hover:border-gray-600"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 hover:border-gray-600"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Username */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300">
                      Username
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 hover:border-gray-600"
                      placeholder="username"
                    />
                  </div>

                  {/* Website */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Website
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 hover:border-gray-600"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-300">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 hover:border-gray-600 resize-none"
                    placeholder="Tell us about yourself..."
                  />
                  <p className="text-gray-500 text-xs">
                    {formData.bio.length}/240 characters
                  </p>
                </div>

                {/* Save Button */}
                <div className="flex justify-end pt-6 border-t border-gray-800">
                  <button
                    type="submit"
                    disabled={isSubmitting || showSuccess}
                    className={`bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2 ${
                      showSuccess ? 'from-green-600 to-green-700' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : showSuccess ? (
                      <>
                        <Save className="w-5 h-5" />
                        Profile Updated!
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            Your profile information is secure and encrypted. 
            <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors ml-1">
              Learn more
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
