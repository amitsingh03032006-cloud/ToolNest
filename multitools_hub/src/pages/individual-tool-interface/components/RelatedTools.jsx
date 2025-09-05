import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedTools = ({ currentTool }) => {
  const allTools = [
    {
      id: 'word-counter',
      name: 'Word Counter',
      description: 'Count words, characters, and paragraphs in your text',
      icon: 'FileText',
      category: 'text',
      popular: true
    },
    {
      id: 'case-converter',
      name: 'Case Converter',
      description: 'Convert text to uppercase, lowercase, title case, and more',
      icon: 'Type',
      category: 'text',
      popular: true
    },
    {
      id: 'png-converter',
      name: 'PNG Converter',
      description: 'Convert images to PNG format with transparency support',
      icon: 'Image',
      category: 'image',
      popular: true
    },
    {
      id: 'json-formatter',
      name: 'JSON Formatter',
      description: 'Format and validate JSON data with syntax highlighting',
      icon: 'Code',
      category: 'developer',
      popular: true
    },
    {
      id: 'bmi-calculator',
      name: 'BMI Calculator',
      description: 'Calculate Body Mass Index and health category',
      icon: 'Calculator',
      category: 'calculator',
      popular: false
    },
    {
      id: 'url-encoder',
      name: 'URL Encoder/Decoder',
      description: 'Encode and decode URLs for web development',
      icon: 'Link',
      category: 'developer',
      popular: false
    },
    {
      id: 'color-picker',
      name: 'Color Picker',
      description: 'Pick colors and get hex, RGB, HSL values',
      icon: 'Palette',
      category: 'image',
      popular: true
    },
    {
      id: 'password-generator',
      name: 'Password Generator',
      description: 'Generate secure passwords with custom options',
      icon: 'Shield',
      category: 'security',
      popular: true
    },
    {
      id: 'qr-generator',
      name: 'QR Code Generator',
      description: 'Create QR codes for text, URLs, and more',
      icon: 'QrCode',
      category: 'generator',
      popular: true
    },
    {
      id: 'base64-encoder',
      name: 'Base64 Encoder',
      description: 'Encode and decode Base64 strings',
      icon: 'Binary',
      category: 'developer',
      popular: false
    },
    {
      id: 'image-resizer',
      name: 'Image Resizer',
      description: 'Resize images while maintaining aspect ratio',
      icon: 'Maximize',
      category: 'image',
      popular: true
    },
    {
      id: 'hash-generator',
      name: 'Hash Generator',
      description: 'Generate MD5, SHA1, SHA256 hashes',
      icon: 'Hash',
      category: 'security',
      popular: false
    }
  ];

  const getRelatedTools = () => {
    // Filter out current tool and get related tools
    const filtered = allTools.filter(tool => tool.id !== currentTool?.id);
    
    // Prioritize tools from same category
    const sameCategory = filtered.filter(tool => tool.category === currentTool?.category);
    const otherCategories = filtered.filter(tool => tool.category !== currentTool?.category);
    
    // Mix same category and popular tools from other categories
    const popularOthers = otherCategories.filter(tool => tool.popular);
    
    return [...sameCategory.slice(0, 4), ...popularOthers.slice(0, 4)].slice(0, 6);
  };

  const relatedTools = getRelatedTools();

  return (
    <div className="bg-secondary-50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            Related Tools
          </h2>
          <p className="text-text-secondary">
            Discover more tools to boost your productivity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {relatedTools.map((tool) => (
            <Link
              key={tool.id}
              to={`/individual-tool-interface?tool=${tool.id}`}
              className="group bg-surface rounded-lg border border-border p-6 hover:shadow-soft-md transition-all duration-200 hover:border-primary-200"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-micro">
                  <Icon name={tool.icon} size={24} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-micro mb-1">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-text-secondary line-clamp-2">
                    {tool.description}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary-100 text-text-muted capitalize">
                      {tool.category}
                    </span>
                    {tool.popular && (
                      <div className="flex items-center space-x-1">
                        <Icon name="TrendingUp" size={12} className="text-accent" />
                        <span className="text-xs text-accent font-medium">Popular</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link to="/tool-category-listing">
            <Button
              variant="outline"
              iconName="Grid3X3"
              iconPosition="left"
              className="px-6"
            >
              View All Tools
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RelatedTools;