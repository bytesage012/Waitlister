import React, { useState, useRef } from 'react';
import { Upload, Image, DollarSign, Package, Tag, Zap, Camera, Video, X, Check, Plus, Minus } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [activeSection, setActiveSection] = useState('basic');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    quantity: '',
    category: '',
    discount: false,
    discountAmount: '',
    tags: []
  });
  const [mediaFiles, setMediaFiles] = useState([]);
  const [currentTag, setCurrentTag] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const categories = [
    { value: 'electronics', label: 'Electronics', icon: '⚡' },
    { value: 'clothing', label: 'Fashion & Clothing', icon: '👕' },
    { value: 'home', label: 'Home & Garden', icon: '🏠' },
    { value: 'sports', label: 'Sports & Outdoors', icon: '⚽' },
    { value: 'books', label: 'Books & Media', icon: '📚' },
    { value: 'beauty', label: 'Beauty & Health', icon: '💄' }
  ];

  // Handlers
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      type: file.type.startsWith('image/') ? 'image' : 'video',
      preview: URL.createObjectURL(file)
    }));
    setMediaFiles(prev => [...prev, ...newFiles]);
  };

  const removeMediaFile = (id) => {
    setMediaFiles(prev => prev.filter(file => file.id !== id));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('border-blue-400', 'bg-blue-500/20');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-blue-400', 'bg-blue-500/20');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-blue-400', 'bg-blue-500/20');
    handleMediaUpload({ target: { files: e.dataTransfer.files } });
  };

  const addTag = () => {
    if (currentTag.trim() && !formData.tags.includes(currentTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, currentTag.trim()]
      }));
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      price: '',
      quantity: '',
      category: '',
      discount: false,
      discountAmount: '',
      tags: []
    });
    setMediaFiles([]);
    setActiveSection('basic');
  };

  const SectionProgress = () => (
    <div className="flex items-center justify-center mb-8">
      <div className="flex items-center space-x-4">
        {['basic', 'media', 'pricing'].map((section, index) => (
          <React.Fragment key={section}>
            <button
              onClick={() => setActiveSection(section)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                activeSection === section
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-600/50'
              }`}
            >
              {section === 'basic' && <Package className="w-4 h-4" />}
              {section === 'media' && <Image className="w-4 h-4" />}
              {section === 'pricing' && <DollarSign className="w-4 h-4" />}
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
            {index < 2 && (
              <div className="w-8 h-0.5 bg-gray-600 rounded-full" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Add New Product
          </h1>
          <p className="text-gray-400">Fill in your product details below</p>
        </div>

        {/* Main Form Card */}
        <div className="backdrop-blur-xl bg-gray-900/60 rounded-2xl shadow-2xl overflow-hidden border border-white/10">
          <div className="p-8">
            <SectionProgress />

            <form onSubmit={handleSubmit}>
              {/* Basic Information Section */}
              {activeSection === 'basic' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-6">
                    <Package className="w-6 h-6 text-blue-400" />
                    Basic Information
                  </h2>

                  {/* Title */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300">Product Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm"
                      placeholder="Enter product title"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300">Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm resize-none"
                      placeholder="Describe your product in detail..."
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300">Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm appearance-none cursor-pointer"
                    >
                      <option value="">Select a category</option>
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>
                          {cat.icon} {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Tags */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-300">Tags</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={currentTag}
                        onChange={(e) => setCurrentTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                        className="flex-1 bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm"
                        placeholder="Add tags..."
                      />
                      <button
                        type="button"
                        onClick={addTag}
                        className="px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map(tag => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/30"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="hover:text-red-300 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveSection('media')}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl mt-6"
                  >
                    Continue to Media
                  </button>
                </div>
              )}

              {/* Media Upload Section */}
              {activeSection === 'media' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-6">
                    <Image className="w-6 h-6 text-purple-400" />
                    Product Media
                  </h2>

                  {/* Drag & Drop Zone */}
                  <div
                    className="border-2 border-dashed border-gray-600 rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer hover:border-blue-400 hover:bg-blue-500/10 group backdrop-blur-sm"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleMediaUpload}
                      accept="image/*,video/*"
                      multiple
                      className="hidden"
                    />
                    
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Upload className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-white font-medium text-lg mb-2">Drag & drop your files</p>
                    <p className="text-gray-400">or click to browse files</p>
                    <p className="text-gray-500 text-sm mt-2">Supports images and videos up to 50MB each</p>
                  </div>

                  {/* Media Preview Grid */}
                  {mediaFiles.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {mediaFiles.map(media => (
                        <div key={media.id} className="relative group">
                          <div className="aspect-square rounded-xl overflow-hidden bg-gray-800/50 border border-gray-600">
                            {media.type === 'image' ? (
                              <img
                                src={media.preview}
                                alt="Preview"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <video
                                src={media.preview}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeMediaFile(media.id)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-600"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                            {media.type === 'image' ? <Camera className="w-3 h-3" /> : <Video className="w-3 h-3" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveSection('basic')}
                      className="flex-1 bg-gray-700/50 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:bg-gray-600/50 border border-gray-600"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSection('pricing')}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl"
                    >
                      Continue to Pricing
                    </button>
                  </div>
                </div>
              )}

              {/* Pricing Section */}
              {activeSection === 'pricing' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-6">
                    <DollarSign className="w-6 h-6 text-green-400" />
                    Pricing & Inventory
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Price */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-gray-300">Price ($)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          required
                          min="0"
                          step="0.01"
                          className="w-full bg-gray-800/50 border border-gray-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm"
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-gray-300">Quantity</label>
                      <input
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        required
                        min="0"
                        className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm"
                        placeholder="Available quantity"
                      />
                    </div>
                  </div>

                  {/* Discount Toggle */}
                  <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-600">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Tag className="w-5 h-5 text-yellow-400" />
                        <div>
                          <label className="text-sm font-medium text-gray-300">Enable Discount</label>
                          <p className="text-xs text-gray-500">Add a discount to attract customers</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="discount"
                          checked={formData.discount}
                          onChange={handleInputChange}
                          className="sr-only peer"
                        />
                        <div className="w-12 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r from-yellow-500 to-orange-500"></div>
                      </label>
                    </div>

                    {formData.discount && (
                      <div className="mt-4 space-y-3">
                        <label className="text-sm font-medium text-gray-300">Discount Amount (%)</label>
                        <input
                          type="number"
                          name="discountAmount"
                          value={formData.discountAmount}
                          onChange={handleInputChange}
                          min="0"
                          max="100"
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30 transition-all duration-300"
                          placeholder="Discount percentage"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveSection('media')}
                      className="flex-1 bg-gray-700/50 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:bg-gray-600/50 border border-gray-600"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Publishing Product...
                        </div>
                      ) : (
                        'Publish Product'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
