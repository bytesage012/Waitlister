import React, { useState, useRef } from 'react';
import { Upload, File, Image, Video, FileText, X, Plus, FolderOpen, Check, Clock, Hash } from 'lucide-react';

const App = () => {
  // Mock data and state
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    tags: [],
    newTag: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const categories = [
    { value: 'design', label: 'Design Assets', icon: '🎨' },
    { value: 'document', label: 'Documents', icon: '📄' },
    { value: 'media', label: 'Media Files', icon: '🎬' },
    { value: 'code', label: 'Source Code', icon: '💻' },
    { value: 'archive', label: 'Archives', icon: '📦' },
    { value: 'other', label: 'Other', icon: '📁' }
  ];

  const popularTags = ['Project', 'Asset', 'Reference', 'Template', 'Backup', 'Final'];

  // File handling
  const handleFileUpload = (fileList) => {
    const newFiles = Array.from(fileList).map(file => {
      const fileType = getFileType(file.type);
      return {
        id: Math.random().toString(36).substr(2, 9),
        file,
        name: file.name,
        size: file.size,
        type: fileType,
        preview: fileType === 'image' ? URL.createObjectURL(file) : null,
        uploadTime: new Date().toLocaleTimeString(),
        status: 'uploaded'
      };
    });
    
    setFiles(prev => [...prev, ...newFiles]);
  };

  const getFileType = (mimeType) => {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.startsWith('audio/')) return 'audio';
    if (mimeType.includes('pdf') || mimeType.includes('document')) return 'document';
    return 'other';
  };

  const getFileIcon = (fileType) => {
    switch (fileType) {
      case 'image': return <Image className="w-5 h-5" />;
      case 'video': return <Video className="w-5 h-5" />;
      case 'document': return <FileText className="w-5 h-5" />;
      default: return <File className="w-5 h-5" />;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('border-blue-400', 'bg-blue-500/20', 'scale-105');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-blue-400', 'bg-blue-500/20', 'scale-105');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-blue-400', 'bg-blue-500/20', 'scale-105');
    handleFileUpload(e.dataTransfer.files);
  };

  // Form handling
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addTag = () => {
    if (formData.newTag.trim() && !formData.tags.includes(formData.newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, formData.newTag.trim()],
        newTag: ''
      }));
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handlePopularTagClick = (tag) => {
    if (!formData.tags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (files.length === 0) return;
    
    setIsSubmitting(true);
    
    // Simulate upload process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      setFiles([]);
      setFormData({
        title: '',
        description: '',
        category: '',
        tags: [],
        newTag: ''
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            File Submission
          </h1>
          <p className="text-gray-400">Upload your files and add relevant metadata</p>
        </div>

        {/* Main Form Card */}
        <div className="backdrop-blur-xl bg-gray-900/60 rounded-2xl shadow-2xl overflow-hidden border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Column - File Upload */}
            <div className="p-8 border-b lg:border-b-0 lg:border-r border-white/10">
              
              {/* Upload Zone */}
              <div
                className="border-3 border-dashed border-gray-600 rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer hover:border-blue-400 hover:bg-blue-500/10 group mb-6"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => handleFileUpload(e.target.files)}
                  multiple
                  className="hidden"
                />
                
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                
                <p className="text-white font-medium text-lg mb-2">Drag & drop your files</p>
                <p className="text-gray-400">or click to browse files</p>
                <p className="text-gray-500 text-sm mt-2">Supports all file types up to 100MB each</p>
              </div>

              {/* File List */}
              {files.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-blue-400" />
                    Selected Files ({files.length})
                  </h3>
                  
                  <div className="max-h-64 overflow-y-auto space-y-2">
                    {files.map((file) => (
                      <div key={file.id} className="flex items-center gap-3 bg-gray-800/50 rounded-xl p-3 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300">
                        
                        {/* File Icon */}
                        <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center text-blue-400">
                          {getFileIcon(file.type)}
                        </div>
                        
                        {/* File Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-medium text-sm truncate">{file.name}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-400">
                            <span>{formatFileSize(file.size)}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {file.uploadTime}
                            </span>
                          </div>
                        </div>
                        
                        {/* Status & Remove */}
                        <div className="flex items-center gap-2">
                          {file.status === 'uploaded' && (
                            <div className="flex items-center gap-1 text-green-400 text-xs">
                              <Check className="w-3 h-3" />
                              Ready
                            </div>
                          )}
                          <button
                            onClick={() => removeFile(file.id)}
                            className="text-gray-400 hover:text-red-400 transition-colors p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload Tips */}
              <div className="mt-6 bg-gray-800/30 rounded-xl p-4 border border-gray-700/50">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Upload Tips</h4>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Use descriptive file names for better organization</li>
                  <li>• Maximum file size: 100MB per file</li>
                  <li>• Supported formats: All common file types</li>
                  <li>• You can upload multiple files at once</li>
                </ul>
              </div>
            </div>

            {/* Right Column - Metadata */}
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <h2 className="text-xl font-bold text-white flex items-center gap-3 mb-6">
                  <FileText className="w-6 h-6 text-purple-400" />
                  File Metadata
                </h2>

                {/* Title */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-300">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm"
                    placeholder="Enter a descriptive title..."
                  />
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-300">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm resize-none"
                    placeholder="Describe the contents of your files..."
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
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 hover:border-gray-500 backdrop-blur-sm appearance-none cursor-pointer"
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
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    Tags
                  </label>
                  
                  {/* Popular Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {popularTags.map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handlePopularTagClick(tag)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300 ${
                          formData.tags.includes(tag)
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-gray-700/50 text-gray-400 border border-gray-600 hover:bg-gray-600/50 hover:text-gray-300'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  {/* Custom Tag Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.newTag}
                      onChange={(e) => setFormData(prev => ({ ...prev, newTag: e.target.value }))}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                      className="flex-1 bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 backdrop-blur-sm"
                      placeholder="Add custom tag..."
                    />
                    <button
                      type="button"
                      onClick={addTag}
                      className="px-4 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Selected Tags */}
                  {formData.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map(tag => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm border border-purple-500/30"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="hover:text-purple-100 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || showSuccess || files.length === 0}
                  className={`w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 ${
                    showSuccess ? 'from-green-600 to-green-700' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Uploading Files...
                    </>
                  ) : showSuccess ? (
                    <>
                      <Check className="w-5 h-5" />
                      Files Submitted!
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Submit Files ({files.length})
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
