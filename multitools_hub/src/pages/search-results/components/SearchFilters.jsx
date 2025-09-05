import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchFilters = ({ 
  selectedFilters, 
  onFilterChange, 
  onClearFilters,
  isMobile = false 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const categories = [
    { value: 'all', label: 'All Categories', count: 120 },
    { value: 'image', label: 'Image Tools', count: 25 },
    { value: 'seo', label: 'SEO Tools', count: 18 },
    { value: 'text', label: 'Text Tools', count: 22 },
    { value: 'developer', label: 'Developer Tools', count: 20 },
    { value: 'calculator', label: 'Calculator Tools', count: 15 },
    { value: 'converter', label: 'Converter Tools', count: 12 },
    { value: 'security', label: 'Security Tools', count: 8 }
  ];

  const popularityFilters = [
    { value: 'all', label: 'All Tools' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'trending', label: 'Trending' },
    { value: 'new', label: 'Recently Added' }
  ];

  const toolTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'converter', label: 'Converters' },
    { value: 'generator', label: 'Generators' },
    { value: 'analyzer', label: 'Analyzers' },
    { value: 'formatter', label: 'Formatters' },
    { value: 'checker', label: 'Checkers' }
  ];

  const handleFilterClick = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  const hasActiveFilters = () => {
    return selectedFilters.category !== 'all' || 
           selectedFilters.popularity !== 'all' || 
           selectedFilters.type !== 'all';
  };

  if (isMobile) {
    return (
      <div className="bg-surface border-b border-border">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-text-primary">Filters</h3>
            <div className="flex items-center space-x-2">
              {hasActiveFilters() && (
                <Button
                  variant="ghost"
                  onClick={onClearFilters}
                  className="text-xs"
                >
                  Clear All
                </Button>
              )}
              <Button
                variant="ghost"
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1"
              >
                <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
              </Button>
            </div>
          </div>

          {/* Quick Filters - Always Visible */}
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.slice(0, 4).map((category) => (
              <button
                key={category.value}
                onClick={() => handleFilterClick('category', category.value)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition-micro ${
                  selectedFilters.category === category.value
                    ? 'bg-primary text-white border-primary' :'bg-surface text-text-secondary border-border hover:border-primary hover:text-primary'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Expanded Filters */}
          {isExpanded && (
            <div className="mt-4 space-y-4 animate-slide-down">
              {/* All Categories */}
              <div>
                <h4 className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
                  Categories
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.value}
                      onClick={() => handleFilterClick('category', category.value)}
                      className={`flex items-center justify-between p-2 rounded-md text-xs transition-micro ${
                        selectedFilters.category === category.value
                          ? 'bg-primary-50 text-primary border border-primary-200' :'bg-secondary-50 text-text-secondary hover:bg-secondary-100'
                      }`}
                    >
                      <span>{category.label}</span>
                      <span className="text-text-muted">({category.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Popularity */}
              <div>
                <h4 className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
                  Popularity
                </h4>
                <div className="flex flex-wrap gap-2">
                  {popularityFilters.map((filter) => (
                    <button
                      key={filter.value}
                      onClick={() => handleFilterClick('popularity', filter.value)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-micro ${
                        selectedFilters.popularity === filter.value
                          ? 'bg-primary text-white' :'bg-secondary-50 text-text-secondary hover:bg-secondary-100'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Desktop Filters
  return (
    <div className="bg-surface border-r border-border h-full overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary">Filters</h3>
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              onClick={onClearFilters}
              className="text-sm"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-text-primary mb-4">Categories</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => handleFilterClick('category', category.value)}
                className={`flex items-center justify-between w-full p-3 rounded-md text-sm transition-micro ${
                  selectedFilters.category === category.value
                    ? 'bg-primary-50 text-primary border border-primary-200' :'text-text-secondary hover:bg-secondary-50 hover:text-text-primary'
                }`}
              >
                <span>{category.label}</span>
                <span className="text-text-muted">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Popularity */}
        <div className="mb-8">
          <h4 className="text-sm font-medium text-text-primary mb-4">Popularity</h4>
          <div className="space-y-2">
            {popularityFilters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => handleFilterClick('popularity', filter.value)}
                className={`flex items-center w-full p-3 rounded-md text-sm transition-micro ${
                  selectedFilters.popularity === filter.value
                    ? 'bg-primary-50 text-primary border border-primary-200' :'text-text-secondary hover:bg-secondary-50 hover:text-text-primary'
                }`}
              >
                <Icon 
                  name={filter.value === 'popular' ? 'TrendingUp' : 
                        filter.value === 'trending' ? 'Zap' : 
                        filter.value === 'new' ? 'Sparkles' : 'Grid3X3'} 
                  size={16} 
                  className="mr-2" 
                />
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tool Types */}
        <div>
          <h4 className="text-sm font-medium text-text-primary mb-4">Tool Types</h4>
          <div className="space-y-2">
            {toolTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => handleFilterClick('type', type.value)}
                className={`flex items-center w-full p-3 rounded-md text-sm transition-micro ${
                  selectedFilters.type === type.value
                    ? 'bg-primary-50 text-primary border border-primary-200' :'text-text-secondary hover:bg-secondary-50 hover:text-text-primary'
                }`}
              >
                <Icon 
                  name={type.value === 'converter' ? 'RefreshCw' : 
                        type.value === 'generator' ? 'Zap' : 
                        type.value === 'analyzer' ? 'Search' : 
                        type.value === 'formatter' ? 'AlignLeft' : 
                        type.value === 'checker' ? 'CheckCircle' : 'Tool'} 
                  size={16} 
                  className="mr-2" 
                />
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;