import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentSearches = ({ 
  searches, 
  onSearchClick, 
  onClearAll, 
  className = '' 
}) => {
  if (!searches || searches.length === 0) {
    return null;
  }

  return (
    <div className={`bg-surface border-b border-border ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-text-primary">
            Recent Searches
          </h3>
          <Button
            variant="ghost"
            onClick={onClearAll}
            className="text-xs text-text-muted hover:text-text-primary"
          >
            Clear All
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {searches.map((search, index) => (
            <button
              key={index}
              onClick={() => onSearchClick(search)}
              className="flex items-center space-x-2 px-3 py-1.5 bg-secondary-50 hover:bg-secondary-100 text-text-secondary hover:text-text-primary rounded-full text-sm transition-micro group"
            >
              <Icon name="Clock" size={12} className="text-text-muted" />
              <span>{search}</span>
              <Icon 
                name="ArrowRight" 
                size={12} 
                className="opacity-0 group-hover:opacity-100 transition-opacity" 
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentSearches;