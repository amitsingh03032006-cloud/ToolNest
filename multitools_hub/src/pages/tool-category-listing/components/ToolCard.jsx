import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ToolCard = ({ tool, viewMode = 'grid' }) => {
  const [isFavorite, setIsFavorite] = useState(tool.isFavorite || false);

  const handleFavoriteToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const getPopularityColor = (rating) => {
    if (rating >= 4.5) return 'text-success';
    if (rating >= 4.0) return 'text-warning';
    return 'text-text-muted';
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon key={i} name="Star" size={12} className="text-warning fill-current" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Icon key="half" name="StarHalf" size={12} className="text-warning fill-current" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Icon key={`empty-${i}`} name="Star" size={12} className="text-secondary-300" />
      );
    }

    return stars;
  };

  if (viewMode === 'list') {
    return (
      <Link
        to={`/individual-tool-interface?tool=${tool.slug}`}
        className="block bg-surface border border-border rounded-lg hover:shadow-soft-md transition-all duration-200 group"
      >
        <div className="p-4 flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
            <Icon name={tool.icon} size={20} className="text-primary" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-colors truncate">
                  {tool.name}
                </h3>
                <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                  {tool.description}
                </p>
                
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    {renderStars(tool.rating)}
                    <span className={`text-sm font-medium ${getPopularityColor(tool.rating)}`}>
                      {tool.rating}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-text-muted">
                    <Icon name="Users" size={14} />
                    <span className="text-sm">{tool.usageCount.toLocaleString()}</span>
                  </div>
                  
                  {tool.isNew && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent-50 text-accent-700">
                      New
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  onClick={handleFavoriteToggle}
                  className="p-2"
                >
                  <Icon 
                    name={isFavorite ? "Heart" : "Heart"} 
                    size={16} 
                    className={isFavorite ? "text-error fill-current" : "text-text-muted"} 
                  />
                </Button>
                
                <Button variant="primary" className="whitespace-nowrap">
                  Use Tool
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/individual-tool-interface?tool=${tool.slug}`}
      className="block bg-surface border border-border rounded-lg hover:shadow-soft-md transition-all duration-200 group"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
            <Icon name={tool.icon} size={20} className="text-primary" />
          </div>
          
          <Button
            variant="ghost"
            onClick={handleFavoriteToggle}
            className="p-2 -mt-2 -mr-2"
          >
            <Icon 
              name={isFavorite ? "Heart" : "Heart"} 
              size={16} 
              className={isFavorite ? "text-error fill-current" : "text-text-muted"} 
            />
          </Button>
        </div>
        
        <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary transition-colors mb-2">
          {tool.name}
        </h3>
        
        <p className="text-sm text-text-secondary mb-4 line-clamp-3">
          {tool.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1">
            {renderStars(tool.rating)}
            <span className={`text-sm font-medium ml-1 ${getPopularityColor(tool.rating)}`}>
              {tool.rating}
            </span>
          </div>
          
          <div className="flex items-center space-x-1 text-text-muted">
            <Icon name="Users" size={14} />
            <span className="text-sm">{tool.usageCount.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {tool.isNew && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent-50 text-accent-700">
                New
              </span>
            )}
            {tool.isPremium && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-warning-50 text-warning-700">
                Pro
              </span>
            )}
          </div>
          
          <Button variant="primary" className="text-sm">
            Use Tool
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ToolCard;