import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import CategoryNavigation from '../../components/ui/CategoryNavigation';
import ToolHeader from './components/ToolHeader';
import ToolInterface from './components/ToolInterface';
import ToolInstructions from './components/ToolInstructions';
import RelatedTools from './components/RelatedTools';
import AdSpace from './components/AdSpace';

const IndividualToolInterface = () => {
  const [currentTool, setCurrentTool] = useState(null);
  const [toolCategory, setToolCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  // Mock tools database
  const toolsDatabase = {
    'word-counter': {
      id: 'word-counter',
      name: 'Word Counter',
      description: 'Count words, characters, paragraphs, and reading time in your text. Perfect for writers, students, and content creators.',
      icon: 'FileText',
      category: 'text',
      actionLabel: 'Count Words',
      usageCount: 125430,
      rating: 4.8,
      processingTime: 'Instant'
    },
    'case-converter': {
      id: 'case-converter',
      name: 'Case Converter',
      description: 'Convert text between different cases: uppercase, lowercase, title case, sentence case, and more.',
      icon: 'Type',
      category: 'text',
      actionLabel: 'Convert Case',
      usageCount: 89234,
      rating: 4.7,
      processingTime: 'Instant'
    },
    'png-converter': {
      id: 'png-converter',
      name: 'PNG Converter',
      description: 'Convert images to PNG format with transparency support. Supports JPG, GIF, WebP, and BMP formats.',
      icon: 'Image',
      category: 'image',
      actionLabel: 'Convert to PNG',
      usageCount: 234567,
      rating: 4.9,
      processingTime: '2-5 seconds'
    },
    'json-formatter': {
      id: 'json-formatter',
      name: 'JSON Formatter',
      description: 'Format, validate, and beautify JSON data with syntax highlighting and error detection.',
      icon: 'Code',
      category: 'developer',
      actionLabel: 'Format JSON',
      usageCount: 156789,
      rating: 4.8,
      processingTime: 'Instant'
    },
    'bmi-calculator': {
      id: 'bmi-calculator',
      name: 'BMI Calculator',
      description: 'Calculate your Body Mass Index (BMI) and determine your health category based on height and weight.',
      icon: 'Calculator',
      category: 'calculator',
      actionLabel: 'Calculate BMI',
      usageCount: 67890,
      rating: 4.6,
      processingTime: 'Instant'
    },
    'url-encoder': {
      id: 'url-encoder',
      name: 'URL Encoder/Decoder',
      description: 'Encode and decode URLs for safe transmission and web development purposes.',
      icon: 'Link',
      category: 'developer',
      actionLabel: 'Encode/Decode',
      usageCount: 45678,
      rating: 4.7,
      processingTime: 'Instant'
    },
    'color-picker': {
      id: 'color-picker',
      name: 'Color Picker',
      description: 'Pick colors and get hex, RGB, HSL, and other color format values for design and development.',
      icon: 'Palette',
      category: 'image',
      actionLabel: 'Pick Color',
      usageCount: 98765,
      rating: 4.8,
      processingTime: 'Instant'
    },
    'password-generator': {
      id: 'password-generator',
      name: 'Password Generator',
      description: 'Generate secure passwords with customizable length and character options for better security.',
      icon: 'Shield',
      category: 'security',
      actionLabel: 'Generate Password',
      usageCount: 187654,
      rating: 4.9,
      processingTime: 'Instant'
    }
  };

  const categories = {
    text: { id: 'text', name: 'Text Tools' },
    image: { id: 'image', name: 'Image Tools' },
    developer: { id: 'developer', name: 'Developer Tools' },
    calculator: { id: 'calculator', name: 'Calculator Tools' },
    security: { id: 'security', name: 'Security Tools' }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const toolId = urlParams.get('tool') || 'word-counter'; // Default tool
    
    setIsLoading(true);
    
    // Simulate loading time
    setTimeout(() => {
      const tool = toolsDatabase[toolId];
      if (tool) {
        setCurrentTool(tool);
        setToolCategory(categories[tool.category]);
      } else {
        // Fallback to default tool if not found
        setCurrentTool(toolsDatabase['word-counter']);
        setToolCategory(categories['text']);
      }
      setIsLoading(false);
    }, 500);
  }, [location.search]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <GlobalHeader />
        <CategoryNavigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-text-muted">Loading tool...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader />
      <CategoryNavigation />
      
      {/* Tool Header */}
      <ToolHeader tool={currentTool} category={toolCategory} />
      
      {/* Main Content */}
      <div className="relative">
        {/* Tool Interface */}
        <ToolInterface tool={currentTool} />
        
        {/* Sidebar Ad (Desktop) */}
        <div className="hidden xl:block fixed right-4 top-1/2 transform -translate-y-1/2 z-10">
          <AdSpace position="sidebar" className="w-64" />
        </div>
        
        {/* Mobile Banner Ad */}
        <div className="xl:hidden bg-surface border-t border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <AdSpace position="banner" />
          </div>
        </div>
      </div>
      
      {/* Tool Instructions */}
      <ToolInstructions tool={currentTool} />
      
      {/* Inline Ad */}
      <div className="bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-2xl mx-auto">
            <AdSpace position="inline" />
          </div>
        </div>
      </div>
      
      {/* Related Tools */}
      <RelatedTools currentTool={currentTool} />
    </div>
  );
};

export default IndividualToolInterface;