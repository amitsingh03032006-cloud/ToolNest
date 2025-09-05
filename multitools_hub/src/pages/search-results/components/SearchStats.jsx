import React from 'react';
import Icon from '../../../components/AppIcon';

const SearchStats = ({ 
  resultCount, 
  searchTime, 
  searchQuery, 
  appliedFilters,
  className = '' 
}) => {
  const getFilterSummary = () => {
    const filters = [];
    
    if (appliedFilters.category && appliedFilters.category !== 'all') {
      filters.push(`Category: ${appliedFilters.category}`);
    }
    
    if (appliedFilters.popularity && appliedFilters.popularity !== 'all') {
      filters.push(`Popularity: ${appliedFilters.popularity}`);
    }
    
    if (appliedFilters.type && appliedFilters.type !== 'all') {
      filters.push(`Type: ${appliedFilters.type}`);
    }
    
    return filters;
  };

  const filterSummary = getFilterSummary();

  return (
    <div className={`bg-surface border-b border-border ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          {/* Search Results Info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="Search" size={16} className="text-text-muted" />
              <span className="text-sm text-text-secondary">
                <span className="font-medium text-text-primary">
                  {resultCount.toLocaleString()}
                </span>
                {' '}results for{' '}
                <span className="font-medium text-text-primary">
                  "{searchQuery}"
                </span>
              </span>
            </div>
            
            {searchTime && (
              <div className="flex items-center space-x-1 text-sm text-text-muted">
                <Icon name="Clock" size={14} />
                <span>({searchTime}ms)</span>
              </div>
            )}
          </div>

          {/* Applied Filters */}
          {filterSummary.length > 0 && (
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={14} className="text-text-muted" />
              <div className="flex flex-wrap gap-1">
                {filterSummary.map((filter, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary border border-primary-200"
                  >
                    {filter}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Quality Indicators */}
        <div className="flex items-center space-x-6 mt-3 text-xs text-text-muted">
          <div className="flex items-center space-x-1">
            <Icon name="Zap" size={12} />
            <span>Fast search</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} />
            <span>Secure</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Icon name="Sparkles" size={12} />
            <span>AI-powered relevance</span>
          </div>
          
          {resultCount > 0 && (
            <div className="flex items-center space-x-1">
              <Icon name="TrendingUp" size={12} />
              <span>Sorted by relevance</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchStats;