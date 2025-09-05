import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import CategoryNavigation from '../../components/ui/CategoryNavigation';
import Breadcrumb from './components/Breadcrumb';
import CategoryHeader from './components/CategoryHeader';
import CategoryFilters from './components/CategoryFilters';
import ToolGrid from './components/ToolGrid';
import RelatedCategories from './components/RelatedCategories';

const ToolCategoryListing = () => {
  const location = useLocation();
  const [currentCategory, setCurrentCategory] = useState('Image');
  const [tools, setTools] = useState([]);
  const [filteredTools, setFilteredTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  // Mock data for tools
  const mockTools = {
    image: [
      {
        id: 1,
        name: "PNG to JPG Converter",
        slug: "png-to-jpg-converter",
        description: "Convert PNG images to JPG format with customizable quality settings and batch processing support.",
        icon: "Image",
        rating: 4.8,
        usageCount: 125000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "converter"
      },
      {
        id: 2,
        name: "Image Resizer",
        slug: "image-resizer",
        description: "Resize images to specific dimensions while maintaining aspect ratio and quality.",
        icon: "Maximize2",
        rating: 4.7,
        usageCount: 98000,
        isNew: false,
        isPremium: false,
        isFavorite: true,
        subCategory: "editor"
      },
      {
        id: 3,
        name: "Background Remover",
        slug: "background-remover",
        description: "Remove backgrounds from images automatically using AI-powered technology.",
        icon: "Scissors",
        rating: 4.9,
        usageCount: 156000,
        isNew: true,
        isPremium: true,
        isFavorite: false,
        subCategory: "editor"
      },
      {
        id: 4,
        name: "Image Compressor",
        slug: "image-compressor",
        description: "Reduce image file sizes without losing quality using advanced compression algorithms.",
        icon: "Archive",
        rating: 4.6,
        usageCount: 87000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "optimizer"
      },
      {
        id: 5,
        name: "WebP Converter",
        slug: "webp-converter",
        description: "Convert images to WebP format for better web performance and smaller file sizes.",
        icon: "Zap",
        rating: 4.5,
        usageCount: 64000,
        isNew: true,
        isPremium: false,
        isFavorite: false,
        subCategory: "converter"
      },
      {
        id: 6,
        name: "Image Cropper",
        slug: "image-cropper",
        description: "Crop images to specific dimensions with preset ratios and custom selection tools.",
        icon: "Crop",
        rating: 4.7,
        usageCount: 92000,
        isNew: false,
        isPremium: false,
        isFavorite: true,
        subCategory: "editor"
      }
    ],
    seo: [
      {
        id: 7,
        name: "Meta Tag Generator",
        slug: "meta-tag-generator",
        description: "Generate SEO-optimized meta tags for better search engine visibility and social sharing.",
        icon: "Tag",
        rating: 4.8,
        usageCount: 78000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "generator"
      },
      {
        id: 8,
        name: "Keyword Density Checker",
        slug: "keyword-density-checker",
        description: "Analyze keyword density in your content to optimize for search engines.",
        icon: "Search",
        rating: 4.6,
        usageCount: 65000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "analyzer"
      },
      {
        id: 9,
        name: "Sitemap Generator",
        slug: "sitemap-generator",
        description: "Create XML sitemaps for your website to improve search engine crawling.",
        icon: "Map",
        rating: 4.7,
        usageCount: 54000,
        isNew: false,
        isPremium: false,
        isFavorite: true,
        subCategory: "generator"
      },
      {
        id: 10,
        name: "Page Speed Analyzer",
        slug: "page-speed-analyzer",
        description: "Test and analyze your website\'s loading speed with detailed performance insights.",
        icon: "Gauge",
        rating: 4.9,
        usageCount: 89000,
        isNew: true,
        isPremium: true,
        isFavorite: false,
        subCategory: "analyzer"
      }
    ],
    text: [
      {
        id: 11,
        name: "Word Counter",
        slug: "word-counter",
        description: "Count words, characters, paragraphs, and reading time for any text content.",
        icon: "FileText",
        rating: 4.8,
        usageCount: 145000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "analyzer"
      },
      {
        id: 12,
        name: "Case Converter",
        slug: "case-converter",
        description: "Convert text between different cases: uppercase, lowercase, title case, and more.",
        icon: "Type",
        rating: 4.5,
        usageCount: 67000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "formatter"
      },
      {
        id: 13,
        name: "Lorem Ipsum Generator",
        slug: "lorem-ipsum-generator",
        description: "Generate placeholder text for your designs and development projects.",
        icon: "FileText",
        rating: 4.4,
        usageCount: 43000,
        isNew: false,
        isPremium: false,
        isFavorite: true,
        subCategory: "generator"
      },
      {
        id: 14,
        name: "Text Formatter",
        slug: "text-formatter",
        description: "Format and clean up text with various formatting options and tools.",
        icon: "AlignLeft",
        rating: 4.6,
        usageCount: 58000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "formatter"
      }
    ],
    developer: [
      {
        id: 15,
        name: "JSON Formatter",
        slug: "json-formatter",
        description: "Format, validate, and beautify JSON data with syntax highlighting and error detection.",
        icon: "Code",
        rating: 4.9,
        usageCount: 234000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "formatter"
      },
      {
        id: 16,
        name: "Base64 Encoder",
        slug: "base64-encoder",
        description: "Encode and decode Base64 strings for data transmission and storage.",
        icon: "Lock",
        rating: 4.7,
        usageCount: 87000,
        isNew: false,
        isPremium: false,
        isFavorite: true,
        subCategory: "encoder"
      },
      {
        id: 17,
        name: "URL Encoder",
        slug: "url-encoder",
        description: "Encode and decode URLs for safe transmission and proper formatting.",
        icon: "Link",
        rating: 4.6,
        usageCount: 76000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "encoder"
      },
      {
        id: 18,
        name: "Hash Generator",
        slug: "hash-generator",
        description: "Generate MD5, SHA1, SHA256, and other hash values for text and files.",
        icon: "Hash",
        rating: 4.8,
        usageCount: 95000,
        isNew: true,
        isPremium: false,
        isFavorite: false,
        subCategory: "generator"
      }
    ],
    calculator: [
      {
        id: 19,
        name: "Percentage Calculator",
        slug: "percentage-calculator",
        description: "Calculate percentages, percentage increase/decrease, and percentage of a number.",
        icon: "Percent",
        rating: 4.7,
        usageCount: 156000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "basic"
      },
      {
        id: 20,
        name: "BMI Calculator",
        slug: "bmi-calculator",
        description: "Calculate Body Mass Index and get health recommendations based on your results.",
        icon: "Activity",
        rating: 4.8,
        usageCount: 123000,
        isNew: false,
        isPremium: false,
        isFavorite: true,
        subCategory: "health"
      },
      {
        id: 21,
        name: "Age Calculator",
        slug: "age-calculator",
        description: "Calculate exact age in years, months, days, and other time units.",
        icon: "Calendar",
        rating: 4.6,
        usageCount: 89000,
        isNew: false,
        isPremium: false,
        isFavorite: false,
        subCategory: "date"
      },
      {
        id: 22,
        name: "Loan EMI Calculator",
        slug: "loan-emi-calculator",
        description: "Calculate monthly EMI, total interest, and payment schedule for loans.",
        icon: "DollarSign",
        rating: 4.9,
        usageCount: 167000,
        isNew: false,
        isPremium: true,
        isFavorite: false,
        subCategory: "financial"
      }
    ]
  };

  const categoryDescriptions = {
    image: "Powerful image processing tools for converting, resizing, compressing, and editing images. Perfect for web developers, designers, and content creators who need quick and efficient image manipulation.",
    seo: "Essential SEO tools to optimize your website's search engine visibility. Analyze keywords, generate meta tags, create sitemaps, and improve your site's performance with our comprehensive SEO toolkit.",
    text: "Comprehensive text processing utilities for formatting, analyzing, and manipulating text content. Ideal for writers, editors, and content creators who need efficient text processing tools.",
    developer: "Essential development tools for encoding, formatting, and validating code and data. Built for developers who need reliable utilities for their daily coding tasks.",
    calculator: "Advanced calculators for mathematical, financial, and health-related calculations. From basic percentage calculations to complex loan EMI computations."
  };

  const subCategoryOptions = {
    image: [
      { value: 'converter', label: 'Converters' },
      { value: 'editor', label: 'Editors' },
      { value: 'optimizer', label: 'Optimizers' }
    ],
    seo: [
      { value: 'generator', label: 'Generators' },
      { value: 'analyzer', label: 'Analyzers' }
    ],
    text: [
      { value: 'formatter', label: 'Formatters' },
      { value: 'analyzer', label: 'Analyzers' },
      { value: 'generator', label: 'Generators' }
    ],
    developer: [
      { value: 'formatter', label: 'Formatters' },
      { value: 'encoder', label: 'Encoders' },
      { value: 'generator', label: 'Generators' }
    ],
    calculator: [
      { value: 'basic', label: 'Basic' },
      { value: 'financial', label: 'Financial' },
      { value: 'health', label: 'Health' },
      { value: 'date', label: 'Date & Time' }
    ]
  };

  const relatedCategories = [
    { name: 'SEO Tools', slug: 'seo', toolCount: 15 },
    { name: 'Text Tools', slug: 'text', toolCount: 12 },
    { name: 'Developer Tools', slug: 'developer', toolCount: 18 },
    { name: 'Calculator Tools', slug: 'calculator', toolCount: 20 },
    { name: 'Converter Tools', slug: 'converter', toolCount: 14 }
  ];

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const category = urlParams.get('category') || 'image';
    setCurrentCategory(category.charAt(0).toUpperCase() + category.slice(1));
    
    // Simulate loading
    setLoading(true);
    setTimeout(() => {
      const categoryTools = mockTools[category.toLowerCase()] || [];
      setTools(categoryTools);
      setLoading(false);
    }, 500);
  }, [location.search]);

  useEffect(() => {
    let filtered = [...tools];

    // Filter by sub-category
    if (selectedSubCategory !== 'all') {
      filtered = filtered.filter(tool => tool.subCategory === selectedSubCategory);
    }

    // Sort tools
    switch (sortBy) {
      case 'popularity':
        filtered.sort((a, b) => b.usageCount - a.usageCount);
        break;
      case 'alphabetical':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'recent':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        break;
    }

    setFilteredTools(filtered);
  }, [tools, sortBy, selectedSubCategory]);

  const currentSubCategories = subCategoryOptions[currentCategory.toLowerCase()] || [];
  const currentDescription = categoryDescriptions[currentCategory.toLowerCase()] || '';

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader />
      <CategoryNavigation />
      <Breadcrumb category={currentCategory} />
      <CategoryHeader 
        category={currentCategory}
        toolCount={filteredTools.length}
        description={currentDescription}
      />
      <CategoryFilters
        sortBy={sortBy}
        setSortBy={setSortBy}
        selectedSubCategory={selectedSubCategory}
        setSelectedSubCategory={setSelectedSubCategory}
        subCategories={currentSubCategories}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />
      <ToolGrid 
        tools={filteredTools}
        viewMode={viewMode}
        loading={loading}
      />
      <RelatedCategories 
        currentCategory={currentCategory}
        relatedCategories={relatedCategories.filter(cat => 
          cat.name.toLowerCase() !== currentCategory.toLowerCase()
        )}
      />
    </div>
  );
};

export default ToolCategoryListing;