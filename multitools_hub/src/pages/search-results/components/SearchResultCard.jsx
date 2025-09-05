import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchResultCard = ({ tool, searchQuery, onFavoriteToggle }) => {
  const highlightText = (text, query) => {
    if (!query || !text) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 text-text-primary font-medium">
          {part}
        </mark>
      ) : part
    );
  };

  const getCategoryColor = (category) => {
    const colors = {
      'image': 'bg-blue-50 text-blue-700 border-blue-200',
      'seo': 'bg-green-50 text-green-700 border-green-200',
      'text': 'bg-purple-50 text-purple-700 border-purple-200',
      'developer': 'bg-orange-50 text-orange-700 border-orange-200',
      'calculator': 'bg-pink-50 text-pink-700 border-pink-200',
      'converter': 'bg-indigo-50 text-indigo-700 border-indigo-200',
      'security': 'bg-red-50 text-red-700 border-red-200'
    };
    return colors[category] || 'bg-secondary-50 text-text-secondary border-border';
  };

  const getToolIcon = (category) => {
    const icons = {
      'image': 'Image',
      'seo': 'TrendingUp',
      'text': 'Type',
      'developer': 'Code',
      'calculator': 'Calculator',
      'converter': 'RefreshCw',
      'security': 'Shield'
    };
    return icons[category] || 'Tool';
  };

  const getRelevanceColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 hover:shadow-soft-md transition-all duration-200 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-micro">
            <Icon 
              name={getToolIcon(tool.category)} 
              size={24} 
              className="text-primary" 
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-micro">
              {highlightText(tool.name, searchQuery)}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(tool.category)}`}>
                {tool.category.charAt(0).toUpperCase() + tool.category.slice(1)} Tools
              </span>
              {tool.isNew && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent-50 text-accent-700 border border-accent-200">
                  New
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Relevance Score */}
          <div className="text-right">
            <div className={`text-sm font-medium ${getRelevanceColor(tool.relevanceScore)}`}>
              {tool.relevanceScore}%
            </div>
            <div className="text-xs text-text-muted">relevance</div>
          </div>
          
          {/* Favorite Button */}
          <Button
            variant="ghost"
            onClick={() => onFavoriteToggle(tool.id)}
            className="p-2"
          >
            <Icon 
              name={tool.isFavorite ? "Heart" : "Heart"} 
              size={18} 
              className={tool.isFavorite ? "text-red-500 fill-current" : "text-text-muted"} 
            />
          </Button>
        </div>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm mb-4 line-clamp-2">
        {highlightText(tool.description, searchQuery)}
      </p>

      {/* Features */}
      {tool.features && tool.features.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {tool.features.slice(0, 3).map((feature, index) => (
              <span 
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-secondary-50 text-text-secondary"
              >
                <Icon name="Check" size={12} className="mr-1 text-accent" />
                {feature}
              </span>
            ))}
            {tool.features.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-secondary-50 text-text-muted">
                +{tool.features.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between mb-4 text-sm text-text-muted">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{tool.usageCount.toLocaleString()} uses</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} />
            <span>{tool.rating}</span>
          </div>
          {tool.lastUpdated && (
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>Updated {tool.lastUpdated}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-3">
        <Link to={`/individual-tool-interface?tool=${tool.slug}`} className="flex-1">
          <Button 
            variant="primary" 
            className="w-full justify-center"
            iconName="ArrowRight"
            iconPosition="right"
          >
            Use Tool
          </Button>
        </Link>
        
        <Button
          variant="outline"
          onClick={() => window.open(`/individual-tool-interface?tool=${tool.slug}`, '_blank')}
          className="px-4"
        >
          <Icon name="ExternalLink" size={16} />
        </Button>
      </div>

      {/* Quick Preview for some tools */}
      {tool.hasQuickPreview && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-muted">Quick preview available</span>
            <Button
              variant="ghost"
              className="text-sm text-primary hover:text-primary-700"
            >
              Try now
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResultCard;