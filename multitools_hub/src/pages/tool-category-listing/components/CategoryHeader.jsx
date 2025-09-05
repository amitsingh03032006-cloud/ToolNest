import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryHeader = ({ category, toolCount, description }) => {
  const getCategoryIcon = (categoryName) => {
    const iconMap = {
      'image': 'Image',
      'seo': 'TrendingUp',
      'text': 'Type',
      'developer': 'Code',
      'calculator': 'Calculator',
      'converter': 'RefreshCw',
      'security': 'Shield',
      'social': 'Share2',
      'misc': 'Grid3X3'
    };
    return iconMap[categoryName] || 'Tool';
  };

  return (
    <div className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
            <Icon name={getCategoryIcon(category.toLowerCase())} size={24} className="text-primary" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
              {category} Tools
            </h1>
            <p className="text-text-muted mt-1">
              {toolCount} tools available
            </p>
          </div>
        </div>
        
        <div className="max-w-3xl">
          <p className="text-text-secondary leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CategoryHeader;