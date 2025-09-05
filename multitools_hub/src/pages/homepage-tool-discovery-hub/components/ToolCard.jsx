import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ToolCard = ({ tool, onToolClick, onFavoriteToggle }) => {
  const [isFavorited, setIsFavorited] = useState(tool.isFavorited || false);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
    onFavoriteToggle(tool.id, !isFavorited);
  };

  const handleCardClick = () => {
    onToolClick(tool);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Image Tools': 'bg-primary-50 text-primary border-primary-200',
      'SEO Tools': 'bg-accent-50 text-accent border-accent-200',
      'Text Tools': 'bg-warning-50 text-warning border-warning-200',
      'Developer Tools': 'bg-secondary-50 text-secondary border-secondary-200',
      'Calculator Tools': 'bg-error-50 text-error border-error-200',
      'Security Tools': 'bg-success-50 text-success border-success-200',
      'Social Media Tools': 'bg-primary-50 text-primary border-primary-200',
      'Miscellaneous': 'bg-secondary-50 text-secondary border-secondary-200'
    };
    return colors[category] || 'bg-secondary-50 text-secondary border-secondary-200';
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-surface border border-border rounded-lg p-6 hover:shadow-soft-md hover:border-primary-200 transition-all duration-200 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getCategoryColor(tool.category).replace('text-', 'bg-').replace('border-', '').replace('bg-', 'bg-')}`}>
          <Icon name={tool.icon} size={24} className="text-white" />
        </div>
        <button
          onClick={handleFavoriteClick}
          className="p-1 rounded-full hover:bg-secondary-50 transition-micro"
        >
          <Icon 
            name={isFavorited ? "Heart" : "Heart"} 
            size={20} 
            className={isFavorited ? "text-error fill-current" : "text-text-muted hover:text-error"} 
          />
        </button>
      </div>

      <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-micro">
        {tool.name}
      </h3>
      
      <p className="text-sm text-text-secondary mb-4 line-clamp-2">
        {tool.description}
      </p>

      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(tool.category)}`}>
          {tool.category}
        </span>
        <div className="flex items-center space-x-1 text-xs text-text-muted">
          <Icon name="Users" size={14} />
          <span>{tool.usageCount.toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-center text-sm group-hover:bg-primary-50 group-hover:text-primary"
          iconName="ArrowRight"
          iconPosition="right"
        >
          Use Tool
        </Button>
      </div>
    </div>
  );
};

export default ToolCard;