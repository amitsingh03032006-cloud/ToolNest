import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const RelatedCategories = ({ currentCategory, relatedCategories }) => {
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
    return iconMap[categoryName.toLowerCase()] || 'Tool';
  };

  return (
    <div className="bg-secondary-50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-text-primary mb-2">
            Explore Related Categories
          </h2>
          <p className="text-text-secondary">
            Discover more tools that might interest you
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {relatedCategories.map((category) => (
            <Link
              key={category.name}
              to={`/tool-category-listing?category=${category.slug}`}
              className="bg-surface border border-border rounded-lg p-4 hover:shadow-soft-md transition-all duration-200 group text-center"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-100 transition-colors">
                <Icon name={getCategoryIcon(category.name)} size={20} className="text-primary" />
              </div>
              
              <h3 className="font-medium text-text-primary group-hover:text-primary transition-colors mb-1">
                {category.name}
              </h3>
              
              <p className="text-sm text-text-muted">
                {category.toolCount} tools
              </p>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link
            to="/homepage-tool-discovery-hub"
            className="inline-flex items-center space-x-2 text-primary hover:text-primary-700 font-medium transition-colors"
          >
            <span>View all categories</span>
            <Icon name="ArrowRight" size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RelatedCategories;