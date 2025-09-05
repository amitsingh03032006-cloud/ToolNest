import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import CategoryNavigation from '../../components/ui/CategoryNavigation';
import HeroSection from './components/HeroSection';
import SearchSection from './components/SearchSection';
import CategoryFilter from './components/CategoryFilter';
import FeaturedTools from './components/FeaturedTools';
import ToolGrid from './components/ToolGrid';
import QuickAccessBar from './components/QuickAccessBar';
import AdSpace from './components/AdSpace';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();

  // Mock data for categories
  const categories = [
    { id: 'all', name: 'All Tools', icon: 'Grid3X3', count: 100 },
    { id: 'image', name: 'Image Tools', icon: 'Image', count: 25 },
    { id: 'seo', name: 'SEO Tools', icon: 'TrendingUp', count: 20 },
    { id: 'text', name: 'Text Tools', icon: 'Type', count: 30 },
    { id: 'developer', name: 'Developer Tools', icon: 'Code', count: 15 },
    { id: 'calculator', name: 'Calculator Tools', icon: 'Calculator', count: 25 },
    { id: 'security', name: 'Security Tools', icon: 'Shield', count: 10 },
    { id: 'social', name: 'Social Media Tools', icon: 'Share2', count: 12 },
    { id: 'misc', name: 'Miscellaneous', icon: 'MoreHorizontal', count: 8 }
  ];

  // Mock data for featured tools
  const featuredTools = [
    {
      id: 'png-converter',
      name: 'PNG Converter',
      description: 'Convert images to PNG format with high quality compression and batch processing support.',
      icon: 'Image',
      category: 'Image Tools',
      usageCount: 45230,
      rating: 5,
      reviews: 1250,
      avgTime: '2 min'
    },
    {
      id: 'seo-analyzer',
      name: 'SEO Analyzer',
      description: 'Comprehensive SEO analysis tool to optimize your website performance and rankings.',
      icon: 'TrendingUp',
      category: 'SEO Tools',
      usageCount: 32100,
      rating: 5,
      reviews: 890,
      avgTime: '3 min'
    },
    {
      id: 'json-formatter',
      name: 'JSON Formatter',
      description: 'Format, validate, and beautify JSON data with syntax highlighting and error detection.',
      icon: 'Code',
      category: 'Developer Tools',
      usageCount: 28900,
      rating: 4,
      reviews: 670,
      avgTime: '1 min'
    }
  ];

  // Mock data for all tools
  const allTools = [
    // Image Tools
    {
      id: 'png-converter',
      name: 'PNG Converter',
      description: 'Convert images to PNG format with high quality compression',
      icon: 'Image',
      category: 'Image Tools',
      categoryId: 'image',
      usageCount: 45230,
      isFavorited: false
    },
    {
      id: 'jpg-converter',
      name: 'JPG Converter',
      description: 'Convert images to JPG format with customizable quality settings',
      icon: 'Image',
      category: 'Image Tools',
      categoryId: 'image',
      usageCount: 38920,
      isFavorited: true
    },
    {
      id: 'image-resizer',
      name: 'Image Resizer',
      description: 'Resize images while maintaining aspect ratio and quality',
      icon: 'Maximize2',
      category: 'Image Tools',
      categoryId: 'image',
      usageCount: 34560,
      isFavorited: false
    },
    {
      id: 'image-compressor',
      name: 'Image Compressor',
      description: 'Compress images to reduce file size without losing quality',
      icon: 'Minimize2',
      category: 'Image Tools',
      categoryId: 'image',
      usageCount: 29870,
      isFavorited: false
    },
    {
      id: 'background-remover',
      name: 'Background Remover',
      description: 'Remove backgrounds from images using AI technology',
      icon: 'Scissors',
      category: 'Image Tools',
      categoryId: 'image',
      usageCount: 25430,
      isFavorited: true
    },
    // SEO Tools
    {
      id: 'meta-tag-generator',
      name: 'Meta Tag Generator',
      description: 'Generate SEO-optimized meta tags for your web pages',
      icon: 'Tag',
      category: 'SEO Tools',
      categoryId: 'seo',
      usageCount: 32100,
      isFavorited: false
    },
    {
      id: 'keyword-analyzer',
      name: 'Keyword Analyzer',
      description: 'Analyze keyword density and SEO performance',
      icon: 'Search',
      category: 'SEO Tools',
      categoryId: 'seo',
      usageCount: 28900,
      isFavorited: false
    },
    {
      id: 'sitemap-generator',
      name: 'Sitemap Generator',
      description: 'Generate XML sitemaps for better search engine indexing',
      icon: 'Map',
      category: 'SEO Tools',
      categoryId: 'seo',
      usageCount: 24560,
      isFavorited: false
    },
    {
      id: 'robots-generator',
      name: 'Robots.txt Generator',
      description: 'Create robots.txt files to control search engine crawling',
      icon: 'Bot',
      category: 'SEO Tools',
      categoryId: 'seo',
      usageCount: 19870,
      isFavorited: false
    },
    // Text Tools
    {
      id: 'word-counter',
      name: 'Word Counter',
      description: 'Count words, characters, and paragraphs in your text',
      icon: 'FileText',
      category: 'Text Tools',
      categoryId: 'text',
      usageCount: 42300,
      isFavorited: true
    },
    {
      id: 'case-converter',
      name: 'Case Converter',
      description: 'Convert text between different cases (upper, lower, title)',
      icon: 'Type',
      category: 'Text Tools',
      categoryId: 'text',
      usageCount: 35670,
      isFavorited: false
    },
    {
      id: 'text-formatter',
      name: 'Text Formatter',
      description: 'Format and beautify text with various styling options',
      icon: 'AlignLeft',
      category: 'Text Tools',
      categoryId: 'text',
      usageCount: 31240,
      isFavorited: false
    },
    {
      id: 'lorem-generator',
      name: 'Lorem Generator',
      description: 'Generate Lorem Ipsum placeholder text for your projects',
      icon: 'FileText',
      category: 'Text Tools',
      categoryId: 'text',
      usageCount: 27890,
      isFavorited: false
    },
    // Developer Tools
    {
      id: 'json-formatter',
      name: 'JSON Formatter',
      description: 'Format, validate, and beautify JSON data',
      icon: 'Code',
      category: 'Developer Tools',
      categoryId: 'developer',
      usageCount: 38920,
      isFavorited: true
    },
    {
      id: 'base64-encoder',
      name: 'Base64 Encoder',
      description: 'Encode and decode Base64 strings',
      icon: 'Lock',
      category: 'Developer Tools',
      categoryId: 'developer',
      usageCount: 24560,
      isFavorited: false
    },
    {
      id: 'url-encoder',
      name: 'URL Encoder',
      description: 'Encode and decode URLs for web development',
      icon: 'Link',
      category: 'Developer Tools',
      categoryId: 'developer',
      usageCount: 21340,
      isFavorited: false
    },
    {
      id: 'hash-generator',
      name: 'Hash Generator',
      description: 'Generate MD5, SHA1, SHA256 hashes for security',
      icon: 'Hash',
      category: 'Developer Tools',
      categoryId: 'developer',
      usageCount: 18970,
      isFavorited: false
    },
    // Calculator Tools
    {
      id: 'percentage-calculator',
      name: 'Percentage Calculator',
      description: 'Calculate percentages, increases, and decreases',
      icon: 'Percent',
      category: 'Calculator Tools',
      categoryId: 'calculator',
      usageCount: 45670,
      isFavorited: false
    },
    {
      id: 'age-calculator',
      name: 'Age Calculator',
      description: 'Calculate age in years, months, days, and hours',
      icon: 'Calendar',
      category: 'Calculator Tools',
      categoryId: 'calculator',
      usageCount: 39240,
      isFavorited: true
    },
    {
      id: 'bmi-calculator',
      name: 'BMI Calculator',
      description: 'Calculate Body Mass Index and health status',
      icon: 'Activity',
      category: 'Calculator Tools',
      categoryId: 'calculator',
      usageCount: 33890,
      isFavorited: false
    },
    {
      id: 'unit-converter',
      name: 'Unit Converter',
      description: 'Convert between different units of measurement',
      icon: 'ArrowLeftRight',
      category: 'Calculator Tools',
      categoryId: 'calculator',
      usageCount: 28560,
      isFavorited: false
    },
    // Security Tools
    {
      id: 'password-generator',
      name: 'Password Generator',
      description: 'Generate secure passwords with customizable options',
      icon: 'Key',
      category: 'Security Tools',
      categoryId: 'security',
      usageCount: 52340,
      isFavorited: true
    },
    {
      id: 'ssl-checker',
      name: 'SSL Certificate Checker',
      description: 'Check SSL certificate validity and security',
      icon: 'Shield',
      category: 'Security Tools',
      categoryId: 'security',
      usageCount: 19870,
      isFavorited: false
    },
    // Social Media Tools
    {
      id: 'hashtag-generator',
      name: 'Hashtag Generator',
      description: 'Generate trending hashtags for social media posts',
      icon: 'Hash',
      category: 'Social Media Tools',
      categoryId: 'social',
      usageCount: 31240,
      isFavorited: false
    },
    {
      id: 'qr-generator',
      name: 'QR Code Generator',
      description: 'Generate QR codes for URLs, text, and contact info',
      icon: 'QrCode',
      category: 'Social Media Tools',
      categoryId: 'social',
      usageCount: 41560,
      isFavorited: true
    }
  ];

  // Quick access tools for mobile
  const quickAccessTools = [
    { id: 'png-converter', name: 'PNG Convert', shortName: 'PNG', icon: 'Image' },
    { id: 'word-counter', name: 'Word Count', shortName: 'Words', icon: 'FileText' },
    { id: 'json-formatter', name: 'JSON Format', shortName: 'JSON', icon: 'Code' },
    { id: 'password-generator', name: 'Password', shortName: 'Pass', icon: 'Key' },
    { id: 'qr-generator', name: 'QR Code', shortName: 'QR', icon: 'QrCode' }
  ];

  const handleToolClick = (tool) => {
    navigate(`/individual-tool-interface?tool=${tool.id}`);
  };

  const handleFavoriteToggle = (toolId, isFavorited) => {
    // In a real app, this would update the backend
    console.log(`Tool ${toolId} ${isFavorited ? 'added to' : 'removed from'} favorites`);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      navigate(`/search-results?q=${encodeURIComponent(query)}`);
    }
  };

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleSearchClick = () => {
    setShowSearch(true);
    // Scroll to search section
    setTimeout(() => {
      document.getElementById('search-section')?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  useEffect(() => {
    // Set page title
    document.title = 'MultiTools Hub - 100+ Free Online Tools';
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Access 100+ free online tools for image processing, SEO optimization, text manipulation, calculations, and development tasks. No registration required.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader />
      <CategoryNavigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <HeroSection onSearchClick={handleSearchClick} />

        {/* Search Section */}
        <div id="search-section">
          <SearchSection 
            onSearch={handleSearch}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Tools Section */}
          {!searchQuery && activeCategory === 'all' && (
            <>
              <FeaturedTools 
                featuredTools={featuredTools}
                onToolClick={handleToolClick}
              />
              
              {/* Ad Space */}
              <div className="py-8">
                <AdSpace position="between" size="medium" />
              </div>
            </>
          )}

          {/* Tools Grid */}
          <ToolGrid
            tools={allTools}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onToolClick={handleToolClick}
            onFavoriteToggle={handleFavoriteToggle}
          />

          {/* Bottom Ad Space */}
          <div className="py-8 mb-20 md:mb-8">
            <AdSpace position="footer" size="large" />
          </div>
        </div>
      </main>

      {/* Quick Access Bar (Mobile Only) */}
      <QuickAccessBar
        quickAccessTools={quickAccessTools}
        onToolClick={handleToolClick}
      />
    </div>
  );
};

export default HomePage;