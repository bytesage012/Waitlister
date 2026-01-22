import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Heart, 
  Filter, 
  Clock, 
  Users, 
  TrendingUp, 
  Sparkles, 
  Zap, 
  Crown,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronRight,
  Star,
  Eye,
  DollarSign,
  Tag,
  Clock4,
  Shield,
  Home,
  BarChart3,
  Layers,
  Plus,
  Image,
  Package,
  Globe,
  Music,
  Camera,
  BookOpen,
  HelpCircle,
  Activity,
  Handshake,
  Gift,
  Mail,
  Briefcase,
  Rocket,
  Award,
  Bell,
  Settings,
  Bookmark,
  EyeOff,
  Download,
  Share2,
  MoreHorizontal,
  FileText,
  Calendar,
  MapPin,
  Link,
  Twitter,
  Instagram
} from 'lucide-react';

// Mock Data
const mockNFTs = [
  {
    id: 1,
    title: "Cosmic Dream #142",
    artist: "DigitalVisions",
    price: 2.45,
    currency: "ETH",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop",
    likes: 142,
    views: 2100,
    rarity: "legendary",
    category: "art",
    traits: [
      { name: "Background", value: "Nebula", rarity: "common" },
      { name: "Eyes", value: "Cosmic", rarity: "rare" },
      { name: "Aura", value: "Quantum", rarity: "legendary" }
    ]
  },
  {
    id: 2,
    title: "Neural Network #89",
    artist: "AI_Artistry",
    price: 1.89,
    currency: "ETH",
    image: "https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=400&h=400&fit=crop",
    likes: 89,
    views: 1500,
    rarity: "rare",
    category: "art",
    traits: [
      { name: "Pattern", value: "Fractal", rarity: "uncommon" },
      { name: "Color", value: "Cyber", rarity: "rare" },
      { name: "Frame", value: "Digital", rarity: "common" }
    ]
  },
  {
    id: 3,
    title: "Digital Essence #256",
    artist: "CryptoCreator",
    price: 3.21,
    currency: "ETH",
    image: "https://images.unsplash.com/photo-1550684376-efcbd6e1f961?w=400&h=400&fit=crop",
    likes: 256,
    views: 3200,
    rarity: "epic",
    category: "collectibles",
    traits: [
      { name: "Material", value: "Crystal", rarity: "epic" },
      { name: "Effect", value: "Holographic", rarity: "rare" },
      { name: "Form", value: "Abstract", rarity: "uncommon" }
    ]
  },
  {
    id: 4,
    title: "cyberpunk.eth",
    artist: "DomainMaster",
    price: 8.5,
    currency: "ETH",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop",
    likes: 45,
    views: 1200,
    rarity: "rare",
    category: "domain-names",
    traits: [
      { name: "Length", value: "11 chars", rarity: "common" },
      { name: "Extension", value: ".eth", rarity: "common" },
      { name: "Memorability", value: "High", rarity: "rare" }
    ]
  },
  {
    id: 5,
    title: "Quantum Symphony",
    artist: "SoundAlchemist",
    price: 1.2,
    currency: "ETH",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    likes: 167,
    views: 2800,
    rarity: "uncommon",
    category: "music",
    traits: [
      { name: "Genre", value: "Electronic", rarity: "common" },
      { name: "Duration", value: "3:45", rarity: "common" },
      { name: "Format", value: "Lossless", rarity: "uncommon" }
    ]
  },
  {
    id: 6,
    title: "Urban Dawn #12",
    artist: "PhotoVisionary",
    price: 0.75,
    currency: "ETH",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    likes: 89,
    views: 1600,
    rarity: "common",
    category: "photography",
    traits: [
      { name: "Location", value: "Tokyo", rarity: "common" },
      { name: "Time", value: "Golden Hour", rarity: "uncommon" },
      { name: "Style", value: "Street", rarity: "common" }
    ]
  }
];

const mockCollections = [
  { id: 1, name: "Cosmic Dreams", items: 1024, volume: 245.67, image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=200&h=200&fit=crop" },
  { id: 2, name: "Neural Networks", items: 512, volume: 189.23, image: "https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=200&h=200&fit=crop" },
  { id: 3, name: "Digital Essence", items: 256, volume: 321.45, image: "https://images.unsplash.com/photo-1550684376-efcbd6e1f961?w=200&h=200&fit=crop" },
  { id: 4, name: "Quantum Flux", items: 768, volume: 89.12, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop" }
];

const mockStats = {
  totalVolume: 42.5,
  totalSales: 124.2,
  averagePrice: 1.8,
  activeUsers: 82.4
};

const mockBlogPosts = [
  {
    id: 1,
    title: "The Future of Digital Art: NFTs in 2024",
    excerpt: "Exploring the latest trends and innovations in the NFT space...",
    author: "CryptoVisionary",
    date: "2024-01-15",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=200&fit=crop"
  },
  {
    id: 2,
    title: "Gas-Free Trading: Revolutionizing NFT Marketplaces",
    excerpt: "How zero gas fees are making NFTs accessible to everyone...",
    author: "TechInnovator",
    date: "2024-01-12",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=200&fit=crop"
  },
  {
    id: 3,
    title: "Building Your First NFT Collection: A Complete Guide",
    excerpt: "Step-by-step guide to creating and launching your NFT collection...",
    author: "ArtCreator",
    date: "2024-01-10",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1550684376-efcbd6e1f961?w=400&h=200&fit=crop"
  }
];

const mockHelpArticles = [
  {
    id: 1,
    title: "How to Create and List Your First NFT",
    category: "Getting Started",
    readTime: "3 min read"
  },
  {
    id: 2,
    title: "Understanding Gas Fees and How to Save",
    category: "Transactions",
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Setting Up Your Digital Wallet",
    category: "Wallet",
    readTime: "5 min read"
  },
  {
    id: 4,
    title: "Bidding and Making Offers on NFTs",
    category: "Trading",
    readTime: "3 min read"
  }
];

const mockTeam = [
  {
    id: 1,
    name: "Alex Chen",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Sarah Rodriguez",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Marcus Johnson",
    role: "Lead Developer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  }
];

const App = () => {
  const [nfts, setNfts] = useState(mockNFTs);
  const [filteredNFTs, setFilteredNFTs] = useState(mockNFTs);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarity, setSelectedRarity] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 10]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState({
    name: "CryptoCollector",
    wallet: "0x742...d35e1",
    balance: 12.45,
    favorites: [1, 3],
    watchlist: [2, 5]
  });

  // Categories for navigation
  const categories = [
    { id: 'all', name: 'All NFTs', icon: Package },
    { id: 'art', name: 'Art', icon: Image },
    { id: 'collectibles', name: 'Collectibles', icon: Crown },
    { id: 'domain-names', name: 'Domain Names', icon: Globe },
    { id: 'music', name: 'Music', icon: Music },
    { id: 'photography', name: 'Photography', icon: Camera }
  ];

  // Filter NFTs based on search and filters
  useEffect(() => {
    let filtered = nfts;
    
    if (searchTerm) {
      filtered = filtered.filter(nft => 
        nft.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        nft.artist.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedRarity !== 'all') {
      filtered = filtered.filter(nft => nft.rarity === selectedRarity);
    }
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(nft => nft.category === selectedCategory);
    }
    
    filtered = filtered.filter(nft => 
      nft.price >= priceRange[0] && nft.price <= priceRange[1]
    );
    
    setFilteredNFTs(filtered);
  }, [searchTerm, selectedRarity, selectedCategory, priceRange, nfts]);

  const getRarityColor = (rarity) => {
    const colors = {
      common: 'text-gray-400',
      uncommon: 'text-green-400',
      rare: 'text-blue-400',
      epic: 'text-purple-400',
      legendary: 'text-yellow-400'
    };
    return colors[rarity] || 'text-gray-400';
  };

  const getRarityGradient = (rarity) => {
    const gradients = {
      common: 'from-gray-400 to-gray-600',
      uncommon: 'from-green-400 to-green-600',
      rare: 'from-blue-400 to-blue-600',
      epic: 'from-purple-400 to-purple-600',
      legendary: 'from-yellow-400 to-orange-500'
    };
    return gradients[rarity] || 'from-gray-400 to-gray-600';
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.icon : Package;
  };

  const Navbar = () => (
    <nav className="fixed top-0 w-full bg-[#0B0B0F]/80 backdrop-blur-xl border-b border-white/5 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentView('home')}>
            <div className="w-8 h-8 bg-gradient-to-r from-[#6366F1] to-[#A855F7] rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
              LuxMint
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { id: 'explore', name: 'Explore', icon: Home },
              { id: 'stats', name: 'Stats', icon: BarChart3 },
              { id: 'collections', name: 'Collections', icon: Layers },
              { id: 'create', name: 'Create', icon: Plus }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center space-x-1 transition-colors duration-200 font-medium ${
                  currentView === item.id ? 'text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-4 py-2 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-[#6366F1]/20 transition-all duration-300">
              <User className="w-4 h-4" />
              <span>Connect Wallet</span>
            </button>
            
            <button 
              className="md:hidden text-gray-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111118] border-t border-white/5">
          <div className="px-4 py-4 space-y-4">
            {[
              { id: 'explore', name: 'Explore', icon: Home },
              { id: 'stats', name: 'Stats', icon: BarChart3 },
              { id: 'collections', name: 'Collections', icon: Layers },
              { id: 'create', name: 'Create', icon: Plus },
              { id: 'profile', name: 'Profile', icon: User },
              { id: 'favorites', name: 'Favorites', icon: Heart }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center space-x-3 w-full text-left text-gray-300 hover:text-white py-2 font-medium"
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );

  const HeroSection = () => (
    <div className="relative bg-gradient-to-br from-[#0B0B0F] via-[#111118] to-[#1a1a2e] pt-20 pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%2210%22%20cy%3D%2210%22%20r%3D%221%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Discover Rare
            <span className="block bg-gradient-to-r from-[#6366F1] via-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent">
              Digital Art
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Explore the world's premier NFT marketplace. Collect, trade, and discover exclusive digital assets.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentView('marketplace')}
              className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-8 py-4 rounded-xl text-white font-semibold hover:shadow-2xl hover:shadow-[#6366F1]/30 transition-all duration-300 transform hover:scale-105"
            >
              Explore Marketplace
            </button>
            <button 
              onClick={() => setCurrentView('create')}
              className="border border-white/20 px-8 py-4 rounded-xl text-white font-semibold hover:bg-white/5 transition-all duration-300"
            >
              Create NFT
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          {[
            { label: 'Total Volume', value: `$${mockStats.totalVolume}M`, icon: TrendingUp },
            { label: 'NFTs Sold', value: `${mockStats.totalSales}K`, icon: ShoppingCart },
            { label: 'Artists', value: `${mockStats.activeUsers}K`, icon: Users },
            { label: 'Collections', value: '256', icon: Crown }
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10">
              <stat.icon className="w-8 h-8 text-[#22D3EE] mx-auto mb-3" />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CategoryNavigation = () => (
    <div className="flex overflow-x-auto space-x-4 py-4 mb-8 scrollbar-hide">
      {categories.map((category) => {
        const IconComponent = category.icon;
        return (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl whitespace-nowrap transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-[#6366F1] to-[#A855F7] text-white shadow-lg shadow-[#6366F1]/20'
                : 'bg-[#111118] text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            <IconComponent className="w-5 h-5" />
            <span className="font-medium">{category.name}</span>
          </button>
        );
      })}
    </div>
  );

  const NFTCard = ({ nft }) => {
    const IconComponent = getCategoryIcon(nft.category);
    const isFavorite = user.favorites.includes(nft.id);
    const isInWatchlist = user.watchlist.includes(nft.id);

    return (
      <div 
        className="group bg-[#111118] rounded-xl border border-white/10 overflow-hidden hover:border-[#6366F1]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#6366F1]/10 cursor-pointer transform hover:scale-105"
        onClick={() => setSelectedNFT(nft)}
      >
        <div className="relative overflow-hidden">
          <img 
            src={nft.image} 
            alt={nft.title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3 flex items-center space-x-1 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-semibold">
            <IconComponent className="w-3 h-3" />
            <span>{categories.find(cat => cat.id === nft.category)?.name}</span>
          </div>
          
          {/* Rarity Badge */}
          <div className={`absolute top-3 right-3 px-3 py-1 rounded-full bg-gradient-to-r ${getRarityGradient(nft.rarity)} text-white text-xs font-semibold backdrop-blur-sm`}>
            {nft.rarity}
          </div>
          
          {/* Action Buttons */}
          <div className="absolute top-12 right-3 flex flex-col space-y-2">
            <button 
              className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
                isFavorite ? 'bg-red-500/20 text-red-400' : 'bg-black/50 text-white hover:bg-red-500/20'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                // Toggle favorite logic would go here
              }}
            >
              <Heart className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
            </button>
            <button 
              className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
                isInWatchlist ? 'bg-blue-500/20 text-blue-400' : 'bg-black/50 text-white hover:bg-blue-500/20'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                // Toggle watchlist logic would go here
              }}
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <button className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-6 py-2 rounded-lg text-white font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              Buy Now
            </button>
          </div>
        </div>

        {/* NFT Info */}
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-white truncate">{nft.title}</h3>
            <div className="flex items-center space-x-1 text-gray-400">
              <Eye className="w-4 h-4" />
              <span className="text-sm">{nft.views}</span>
            </div>
          </div>
          
          <div className="text-gray-400 text-sm mb-3">by {nft.artist}</div>
          
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-400">Price</div>
              <div className="flex items-center space-x-1">
                <DollarSign className="w-4 h-4 text-[#22D3EE]" />
                <span className="font-bold text-white">{nft.price} ETH</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-1 text-gray-400">
              <Heart className="w-4 h-4" />
              <span className="text-sm">{nft.likes}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FilterSidebar = () => (
    <div className={`bg-[#111118] rounded-xl border border-white/10 p-6 h-fit ${filterOpen ? 'block' : 'hidden'} lg:block`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Filters</h3>
        <Filter className="w-5 h-5 text-[#6366F1]" />
      </div>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-400 mb-2">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search NFTs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0B0B0F] border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none transition-colors duration-200"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
        <div className="space-y-2">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full flex items-center space-x-2 text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  selectedCategory === category.id 
                    ? 'bg-[#6366F1] text-white' 
                    : 'bg-[#0B0B0F] text-gray-400 hover:bg-white/5'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rarity Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-400 mb-2">Rarity</label>
        <div className="space-y-2">
          {['all', 'common', 'uncommon', 'rare', 'epic', 'legendary'].map((rarity) => (
            <button
              key={rarity}
              onClick={() => setSelectedRarity(rarity)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                selectedRarity === rarity 
                  ? 'bg-[#6366F1] text-white' 
                  : 'bg-[#0B0B0F] text-gray-400 hover:bg-white/5'
              }`}
            >
              {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-400 mb-2">
          Price Range: {priceRange[0]} - {priceRange[1]} ETH
        </label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseFloat(e.target.value)])}
            className="w-full h-2 bg-[#0B0B0F] rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#6366F1]"
          />
        </div>
      </div>
    </div>
  );

  const MarketplaceView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">NFT Marketplace</h2>
          <p className="text-gray-400">Discover and collect exceptional digital assets</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <button 
            className="lg:hidden flex items-center space-x-2 bg-[#111118] border border-white/10 px-4 py-3 rounded-lg text-white"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <CategoryNavigation />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-80">
          <FilterSidebar />
        </div>

        {/* NFT Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNFTs.map((nft) => (
              <NFTCard key={nft.id} nft={nft} />
            ))}
          </div>
          
          {filteredNFTs.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-[#111118] rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No NFTs Found</h3>
              <p className="text-gray-400">Try adjusting your filters to find more items</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const StatsView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Marketplace Stats</h1>
        <p className="text-xl text-gray-400">Real-time insights and analytics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Volume', value: `$${mockStats.totalVolume}M`, change: '+12.4%', icon: TrendingUp },
          { label: 'Total Sales', value: `${mockStats.totalSales}K`, change: '+8.2%', icon: ShoppingCart },
          { label: 'Average Price', value: `${mockStats.averagePrice} ETH`, change: '+5.1%', icon: DollarSign },
          { label: 'Active Users', value: `${mockStats.activeUsers}K`, change: '+15.7%', icon: Users }
        ].map((stat, index) => (
          <div key={index} className="bg-[#111118] rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-white/5 rounded-lg">
                <stat.icon className="w-6 h-6 text-[#22D3EE]" />
              </div>
              <span className="text-green-400 text-sm font-medium">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Top Collections */}
      <div className="bg-[#111118] rounded-xl p-6 border border-white/10">
        <h3 className="text-xl font-semibold text-white mb-6">Top Collections</h3>
        <div className="space-y-4">
          {mockCollections.map((collection, index) => (
            <div key={collection.id} className="flex items-center justify-between p-4 bg-[#0B0B0F] rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="text-lg font-semibold text-gray-400">#{index + 1}</div>
                <img src={collection.image} alt={collection.name} className="w-12 h-12 rounded-lg" />
                <div>
                  <div className="font-semibold text-white">{collection.name}</div>
                  <div className="text-gray-400 text-sm">{collection.items} items</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-white">{collection.volume} ETH</div>
                <div className="text-gray-400 text-sm">Volume</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CollectionsView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Featured Collections</h1>
        <p className="text-xl text-gray-400">Explore curated collections from top artists</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockCollections.map((collection) => (
          <div key={collection.id} className="bg-[#111118] rounded-xl border border-white/10 overflow-hidden group hover:border-[#6366F1]/50 transition-all duration-300 cursor-pointer">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={collection.image} 
                alt={collection.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <button className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-4 py-2 rounded-lg text-white font-semibold w-full">
                  View Collection
                </button>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-white mb-2">{collection.name}</h3>
              <div className="flex justify-between text-sm text-gray-400">
                <span>{collection.items} items</span>
                <span>{collection.volume} ETH volume</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CreateView = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Create New NFT</h1>
        <p className="text-xl text-gray-400">Mint your unique digital asset on the blockchain</p>
      </div>

      <div className="bg-[#111118] rounded-xl p-8 border border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Upload File</label>
              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-[#6366F1] transition-colors duration-200 cursor-pointer">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="w-8 h-8 text-gray-400" />
                </div>
                <div className="text-white font-medium mb-2">Drag & drop your file</div>
                <div className="text-gray-400 text-sm">PNG, GIF, WEBP, MP4 or MP3. Max 100MB.</div>
                <button className="mt-4 bg-[#6366F1] px-6 py-2 rounded-lg text-white font-medium">
                  Choose File
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
              <select className="w-full bg-[#0B0B0F] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#6366F1] focus:outline-none">
                <option value="">Select Category</option>
                {categories.filter(cat => cat.id !== 'all').map(category => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
              <input 
                type="text" 
                placeholder="Enter NFT title"
                className="w-full bg-[#0B0B0F] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
              <textarea 
                rows="4"
                placeholder="Describe your NFT"
                className="w-full bg-[#0B0B0F] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Price (ETH)</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="0.00"
                className="w-full bg-[#0B0B0F] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none"
              />
            </div>

            <button className="w-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] py-4 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-[#6366F1]/20 transition-all duration-300">
              Create NFT
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ProfileView = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-[#111118] rounded-xl p-8 border border-white/10 mb-8">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-gradient-to-r from-[#6366F1] to-[#A855F7] rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
            <p className="text-gray-400">{user.wallet}</p>
            <div className="flex items-center space-x-4 mt-2">
              <div className="text-white">
                <span className="font-semibold">{user.balance} ETH</span>
                <span className="text-gray-400 text-sm ml-2">Balance</span>
              </div>
              <div className="text-white">
                <span className="font-semibold">{user.favorites.length}</span>
                <span className="text-gray-400 text-sm ml-2">Favorites</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-[#111118] rounded-xl p-6 border border-white/10 space-y-2">
            {[
              { id: 'profile', name: 'Profile', icon: User },
              { id: 'favorites', name: 'Favorites', icon: Heart },
              { id: 'watchlist', name: 'Watchlist', icon: EyeOff },
              { id: 'my-collections', name: 'My Collections', icon: Layers },
              { id: 'settings', name: 'Settings', icon: Settings }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center space-x-3 w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
                  currentView === item.id 
                    ? 'bg-[#6366F1] text-white' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {currentView === 'favorites' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Favorite NFTs</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {nfts.filter(nft => user.favorites.includes(nft.id)).map(nft => (
                  <NFTCard key={nft.id} nft={nft} />
                ))}
              </div>
            </div>
          )}

          {currentView === 'watchlist' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Watchlist</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {nfts.filter(nft => user.watchlist.includes(nft.id)).map(nft => (
                  <NFTCard key={nft.id} nft={nft} />
                ))}
              </div>
            </div>
          )}

          {currentView === 'settings' && (
            <div className="bg-[#111118] rounded-xl p-6 border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
              <div className="space-y-6">
                {[
                  { label: 'Email Notifications', type: 'toggle', value: true },
                  { label: 'SMS Notifications', type: 'toggle', value: false },
                  { label: 'Two-Factor Authentication', type: 'toggle', value: true },
                  { label: 'Dark Mode', type: 'toggle', value: true }
                ].map((setting, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-white/5">
                    <div>
                      <div className="text-white font-medium">{setting.label}</div>
                      <div className="text-gray-400 text-sm">Receive updates about your activity</div>
                    </div>
                    <div className="w-12 h-6 bg-[#6366F1] rounded-full relative">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 transition-transform duration-200"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const HelpCenterView = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Help Center</h1>
        <p className="text-xl text-gray-400">Get help with your LuxMint experience</p>
      </div>

      {/* Search Help */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for help articles..."
            className="w-full bg-[#111118] border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none"
          />
        </div>
      </div>

      {/* Popular Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {mockHelpArticles.map((article) => (
          <div key={article.id} className="bg-[#111118] rounded-xl p-6 border border-white/10 hover:border-[#6366F1]/50 transition-all duration-300 cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <span className="px-3 py-1 bg-[#6366F1] text-white text-sm rounded-full">{article.category}</span>
              <span className="text-gray-400 text-sm">{article.readTime}</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{article.title}</h3>
            <div className="flex items-center text-[#6366F1] font-medium">
              Read article <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        ))}
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] rounded-xl p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Still need help?</h3>
        <p className="text-white/80 mb-6">Our support team is here to assist you</p>
        <button className="bg-white text-[#6366F1] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
          Contact Support
        </button>
      </div>
    </div>
  );

  const PlatformStatusView = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Platform Status</h1>
        <p className="text-xl text-gray-400">Real-time system status and updates</p>
      </div>

      <div className="bg-[#111118] rounded-xl p-8 border border-white/10">
        {/* Overall Status */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">All Systems Operational</h2>
          <p className="text-gray-400">Last updated: Just now</p>
        </div>

        {/* Services Status */}
        <div className="space-y-4">
          {[
            { service: 'Marketplace', status: 'operational', description: 'NFT trading and listings' },
            { service: 'Wallet', status: 'operational', description: 'Digital wallet connections' },
            { service: 'Minting', status: 'operational', description: 'NFT creation service' },
            { service: 'API', status: 'degraded', description: 'Developer API endpoints' },
            { service: 'Search', status: 'operational', description: 'Platform search functionality' }
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-[#0B0B0F] rounded-lg">
              <div>
                <div className="font-semibold text-white">{item.service}</div>
                <div className="text-gray-400 text-sm">{item.description}</div>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                item.status === 'operational' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {item.status === 'operational' ? 'Operational' : 'Degraded'}
              </div>
            </div>
          ))}
        </div>

        {/* Incident History */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Incidents</h3>
          <div className="space-y-3">
            <div className="p-4 bg-[#0B0B0F] rounded-lg border-l-4 border-green-400">
              <div className="text-white font-medium">No recent incidents</div>
              <div className="text-gray-400 text-sm">All systems have been stable for the past 30 days</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const PartnersView = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Our Partners</h1>
        <p className="text-xl text-gray-400">Trusted by the best in the industry</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <div key={item} className="bg-[#111118] rounded-xl p-8 border border-white/10 hover:border-[#6366F1]/50 transition-all duration-300 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/5 rounded-lg flex items-center justify-center">
              <Handshake className="w-8 h-8 text-[#22D3EE]" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] rounded-xl p-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Become a Partner</h3>
        <p className="text-white/80 mb-6">Join our ecosystem and grow together</p>
        <button className="bg-white text-[#6366F1] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
          Partner With Us
        </button>
      </div>
    </div>
  );

  const GasFreeMarketplaceView = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Gas-Free Marketplace</h1>
        <p className="text-xl text-gray-400">Trade NFTs without paying gas fees</p>
      </div>

      <div className="bg-[#111118] rounded-xl p-8 border border-white/10 mb-8">
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
            <Zap className="w-8 h-8 text-green-400" />
          </div>
        </div>
        
        <div className="prose prose-invert max-w-none text-center">
          <p className="text-gray-300 text-lg mb-6">
            LuxMint's gas-free marketplace eliminates one of the biggest barriers to NFT adoption. 
            Our innovative technology allows you to mint, buy, and sell NFTs without paying expensive gas fees.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              { title: 'Zero Gas Fees', description: 'No hidden costs or surprise fees' },
              { title: 'Instant Transactions', description: 'Fast and seamless trading' },
              { title: 'Eco-Friendly', description: 'Reduced environmental impact' }
            ].map((feature, index) => (
              <div key={index} className="bg-[#0B0B0F] rounded-lg p-6 text-center">
                <div className="text-[#22D3EE] text-lg font-semibold mb-2">{feature.title}</div>
                <div className="text-gray-400 text-sm">{feature.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const BlogView = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">LuxMint Blog</h1>
        <p className="text-xl text-gray-400">Insights, news, and updates from the NFT world</p>
      </div>

      {/* Featured Post */}
      <div className="bg-[#111118] rounded-xl border border-white/10 overflow-hidden mb-12">
        <img 
          src={mockBlogPosts[0].image} 
          alt={mockBlogPosts[0].title}
          className="w-full h-64 object-cover"
        />
        <div className="p-8">
          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
            <span>{mockBlogPosts[0].date}</span>
            <span>•</span>
            <span>{mockBlogPosts[0].readTime}</span>
            <span>•</span>
            <span>By {mockBlogPosts[0].author}</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">{mockBlogPosts[0].title}</h2>
          <p className="text-gray-300 mb-6">{mockBlogPosts[0].excerpt}</p>
          <button className="text-[#6366F1] font-semibold hover:text-[#A855F7] transition-colors duration-200">
            Read full article →
          </button>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockBlogPosts.slice(1).map((post) => (
          <div key={post.id} className="bg-[#111118] rounded-xl border border-white/10 overflow-hidden hover:border-[#6366F1]/50 transition-all duration-300">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{post.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">By {post.author}</span>
                <button className="text-[#6366F1] text-sm font-medium hover:text-[#A855F7] transition-colors duration-200">
                  Read →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const AboutView = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">About LuxMint</h1>
        <p className="text-xl text-gray-400">Building the future of digital ownership</p>
      </div>

      {/* Mission */}
      <div className="bg-[#111118] rounded-xl p-8 border border-white/10 mb-12">
        <div className="prose prose-invert max-w-none text-center">
          <p className="text-gray-300 text-lg mb-6">
            LuxMint is the premier NFT marketplace for digital art, collectibles, and unique digital assets. 
            We're committed to providing artists and collectors with a seamless, secure, and innovative platform 
            for discovering, creating, and trading NFTs.
          </p>
        </div>
      </div>

      {/* Team */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockTeam.map((member) => (
            <div key={member.id} className="bg-[#111118] rounded-xl p-6 border border-white/10 text-center">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
              <p className="text-[#6366F1] mb-4">{member.role}</p>
              <div className="flex justify-center space-x-4">
                <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                <Link className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CareersView = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Careers at LuxMint</h1>
        <p className="text-xl text-gray-400">Join us in shaping the future of digital art</p>
      </div>

      <div className="bg-[#111118] rounded-xl p-8 border border-white/10 mb-8">
        <div className="prose prose-invert max-w-none text-center">
          <p className="text-gray-300 text-lg mb-8">
            We're looking for passionate individuals to help us build the next generation of NFT technology. 
            If you're excited about web3, digital art, and creating amazing user experiences, we'd love to hear from you.
          </p>
        </div>

        {/* Open Positions */}
        <div className="space-y-4">
          {[
            { title: 'Senior Frontend Developer', department: 'Engineering', location: 'Remote' },
            { title: 'UX/UI Designer', department: 'Design', location: 'Remote' },
            { title: 'Community Manager', department: 'Marketing', location: 'Remote' },
            { title: 'Blockchain Engineer', department: 'Engineering', location: 'Remote' }
          ].map((position, index) => (
            <div key={index} className="flex items-center justify-between p-6 bg-[#0B0B0F] rounded-lg border border-white/5 hover:border-[#6366F1]/50 transition-all duration-300 cursor-pointer">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{position.title}</h3>
                <div className="flex items-center space-x-4 text-gray-400 text-sm">
                  <span>{position.department}</span>
                  <span>•</span>
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {position.location}
                  </span>
                </div>
              </div>
              <button className="bg-[#6366F1] px-6 py-2 rounded-lg text-white font-semibold hover:bg-[#5858e6] transition-colors duration-200">
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const VenturesView = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">LuxMint Ventures</h1>
        <p className="text-xl text-gray-400">Investing in the future of web3 and digital art</p>
      </div>

      <div className="bg-[#111118] rounded-xl p-8 border border-white/10">
        <div className="prose prose-invert max-w-none text-center">
          <p className="text-gray-300 text-lg mb-6">
            LuxMint Ventures supports innovative projects and creators in the NFT ecosystem. 
            We provide funding, mentorship, and resources to help promising projects succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {[
            { title: 'Project Funding', description: 'Financial support for promising NFT projects' },
            { title: 'Technical Mentorship', description: 'Expert guidance from our engineering team' },
            { title: 'Marketing Support', description: 'Amplify your project with our platform' },
            { title: 'Community Access', description: 'Connect with our network of collectors' }
          ].map((benefit, index) => (
            <div key={index} className="bg-[#0B0B0F] rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-[#6366F1] rounded-lg flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <div className="text-white font-semibold mb-2">{benefit.title}</div>
              <div className="text-gray-400 text-sm">{benefit.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const GrantsView = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Creator Grants</h1>
        <p className="text-xl text-gray-400">Supporting artists and innovators in the NFT space</p>
      </div>

      <div className="bg-[#111118] rounded-xl p-8 border border-white/10">
        <div className="prose prose-invert max-w-none text-center">
          <p className="text-gray-300 text-lg mb-6">
            The LuxMint Grants program provides financial support, resources, and mentorship 
            to emerging artists and creators in the NFT ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            { amount: '$5,000', type: 'Artist Grant', description: 'For individual creators' },
            { amount: '$15,000', type: 'Project Grant', description: 'For collaborative projects' },
            { amount: '$25,000', type: 'Innovation Grant', description: 'For technical innovation' }
          ].map((grant, index) => (
            <div key={index} className="bg-[#0B0B0F] rounded-lg p-6 text-center border border-white/5 hover:border-[#6366F1]/50 transition-all duration-300">
              <div className="text-2xl font-bold text-[#6366F1] mb-2">{grant.amount}</div>
              <div className="text-white font-semibold mb-2">{grant.type}</div>
              <div className="text-gray-400 text-sm">{grant.description}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] px-8 py-3 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-[#6366F1]/20 transition-all duration-300">
            Apply for Grant
          </button>
        </div>
      </div>
    </div>
  );

  const NewsletterView = () => (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Newsletter</h1>
        <p className="text-xl text-gray-400">Stay updated with the latest from LuxMint</p>
      </div>

      <div className="bg-[#111118] rounded-xl p-8 border border-white/10">
        <div className="text-center mb-6">
          <Mail className="w-16 h-16 text-[#6366F1] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Join Our Community</h2>
          <p className="text-gray-400">Get the latest news, updates, and exclusive drops delivered to your inbox.</p>
        </div>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full bg-[#0B0B0F] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6366F1] focus:outline-none"
          />
          <button className="w-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] py-3 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-[#6366F1]/20 transition-all duration-300">
            Subscribe to Newsletter
          </button>
        </div>

        <p className="text-gray-400 text-sm text-center mt-4">
          No spam, unsubscribe at any time. We respect your privacy.
        </p>
      </div>
    </div>
  );

  const NFTDetailModal = ({ nft, onClose }) => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div className="bg-[#111118] rounded-2xl border border-white/10 max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex flex-col lg:flex-row">
          {/* NFT Image */}
          <div className="lg:w-1/2 p-8">
            <div className="relative">
              <img
                src={nft.image}
                alt={nft.title}
                className="w-full rounded-xl"
              />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-black/50 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors duration-200"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* NFT Details */}
          <div className="lg:w-1/2 p-8 border-t lg:border-t-0 lg:border-l border-white/10">
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getRarityGradient(nft.rarity)} text-white`}>
                  {nft.rarity}
                </span>
                <span className="text-gray-400 text-sm">•</span>
                <div className="flex items-center space-x-1 text-gray-400">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">{nft.views} views</span>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">{nft.title}</h1>
              <p className="text-gray-400">by {nft.artist}</p>
            </div>

            {/* Price Section */}
            <div className="bg-[#0B0B0F] rounded-xl p-6 mb-6 border border-white/5">
              <div className="text-gray-400 text-sm mb-2">Current Price</div>
              <div className="flex items-center space-x-2 mb-4">
                <DollarSign className="w-6 h-6 text-[#22D3EE]" />
                <span className="text-3xl font-bold text-white">{nft.price} ETH</span>
                <span className="text-gray-400">($4,238.50)</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] py-3 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-[#6366F1]/20 transition-all duration-300">
                  Buy Now
                </button>
                <button className="border border-white/20 py-3 rounded-lg text-white font-semibold hover:bg-white/5 transition-all duration-300">
                  Make Offer
                </button>
              </div>
            </div>

            {/* Traits */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-4">Properties</h3>
              <div className="grid grid-cols-2 gap-3">
                {nft.traits.map((trait, index) => (
                  <div key={index} className="bg-[#0B0B0F] rounded-lg p-3 border border-white/5 text-center">
                    <div className="text-gray-400 text-xs mb-1">{trait.name}</div>
                    <div className="text-white font-medium text-sm">{trait.value}</div>
                    <div className={`text-xs ${getRarityColor(trait.rarity)}`}>
                      {trait.rarity}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-gray-400 text-sm">
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>{nft.likes} favorites</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Clock4 className="w-4 h-4" />
                  <span>Listed 2 days ago</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Shield className="w-4 h-4" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-[#0B0B0F] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Marketplace */}
          <div>
            <h4 className="text-white font-semibold mb-4">Marketplace</h4>
            <div className="space-y-2">
              {categories.filter(cat => cat.id !== 'all').map((category) => (
                <button 
                  key={category.id}
                  onClick={() => {
                    setCurrentView('marketplace');
                    setSelectedCategory(category.id);
                  }}
                  className="block text-gray-400 hover:text-white transition-colors duration-200 text-sm text-left w-full"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* My Account */}
          <div>
            <h4 className="text-white font-semibold mb-4">My Account</h4>
            <div className="space-y-2">
              {[
                { view: 'profile', name: 'Profile' },
                { view: 'favorites', name: 'Favorites' },
                { view: 'watchlist', name: 'Watchlist' },
                { view: 'my-collections', name: 'My Collections' },
                { view: 'settings', name: 'Settings' }
              ].map((item) => (
                <button 
                  key={item.view}
                  onClick={() => setCurrentView(item.view)}
                  className="block text-gray-400 hover:text-white transition-colors duration-200 text-sm text-left w-full"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <div className="space-y-2">
              {[
                { view: 'help-center', name: 'Help Center' },
                { view: 'platform-status', name: 'Platform Status' },
                { view: 'partners', name: 'Partners' },
                { view: 'gas-free-marketplace', name: 'Gas-Free Marketplace' },
                { view: 'blog', name: 'Blog' }
              ].map((item) => (
                <button 
                  key={item.view}
                  onClick={() => setCurrentView(item.view)}
                  className="block text-gray-400 hover:text-white transition-colors duration-200 text-sm text-left w-full"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <div className="space-y-2">
              {[
                { view: 'about', name: 'About' },
                { view: 'careers', name: 'Careers' },
                { view: 'ventures', name: 'Ventures' },
                { view: 'grants', name: 'Grants' },
                { view: 'newsletter', name: 'Newsletter' }
              ].map((item) => (
                <button 
                  key={item.view}
                  onClick={() => setCurrentView(item.view)}
                  className="block text-gray-400 hover:text-white transition-colors duration-200 text-sm text-left w-full"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-gradient-to-r from-[#6366F1] to-[#A855F7] rounded flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">LuxMint</span>
          </div>
          
          <div className="text-gray-400 text-sm">
            © 2024 LuxMint. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <HeroSection />
            <MarketplaceView />
          </>
        );
      case 'marketplace':
        return <MarketplaceView />;
      case 'stats':
        return <StatsView />;
      case 'collections':
        return <CollectionsView />;
      case 'create':
        return <CreateView />;
      case 'profile':
      case 'favorites':
      case 'watchlist':
      case 'my-collections':
      case 'settings':
        return <ProfileView />;
      case 'help-center':
        return <HelpCenterView />;
      case 'platform-status':
        return <PlatformStatusView />;
      case 'partners':
        return <PartnersView />;
      case 'gas-free-marketplace':
        return <GasFreeMarketplaceView />;
      case 'blog':
        return <BlogView />;
      case 'about':
        return <AboutView />;
      case 'careers':
        return <CareersView />;
      case 'ventures':
        return <VenturesView />;
      case 'grants':
        return <GrantsView />;
      case 'newsletter':
        return <NewsletterView />;
      default:
        return (
          <>
            <HeroSection />
            <MarketplaceView />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <Navbar />
      
      <main className="pt-16">
        {renderCurrentView()}
      </main>
      
      <Footer />
      
      {/* NFT Detail Modal */}
      {selectedNFT && (
        <NFTDetailModal 
          nft={selectedNFT} 
          onClose={() => setSelectedNFT(null)} 
        />
      )}
    </div>
  );
};

export default App;
