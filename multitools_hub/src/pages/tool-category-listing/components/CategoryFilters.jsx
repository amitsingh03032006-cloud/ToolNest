import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CategoryFilters = ({ 
  sortBy, 
  setSortBy, 
  selectedSubCategory, 
  setSelectedSubCategory, 
  subCategories,
  viewMode,
  setViewMode 
}) => {
  const sortOptions = [
    { value: 'popularity', label: 'Most Popular', icon: 'TrendingUp' },
    { value: 'alphabetical', label: 'A-Z', icon: 'ArrowUpAZ' },
    { value: 'recent', label: 'Recently Added', icon: 'Clock' }
  ];

  return (
    <div className="bg-surface border-b border-border sticky top-[120px] z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          {/* Sort Options */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-text-muted">Sort by:</span>
            <div className="flex space-x-1">
              {sortOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={sortBy === option.value ? 'primary' : 'ghost'}
                  onClick={() => setSortBy(option.value)}
                  className="text-sm"
                  iconName={option.icon}
                  iconPosition="left"
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-text-muted">View:</span>
            <div className="flex border border-border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                onClick={() => setViewMode('grid')}
                className="rounded-r-none border-0"
              >
                <Icon name="Grid3X3" size={16} />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'primary' : 'ghost'}
                onClick={() => setViewMode('list')}
                className="rounded-l-none border-0"
              >
                <Icon name="List" size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Sub-category Filters */}
        {subCategories.length > 0 && (
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedSubCategory === 'all' ? 'primary' : 'outline'}
                onClick={() => setSelectedSubCategory('all')}
                className="text-sm"
              >
                All
              </Button>
              {subCategories.map((subCat) => (
                <Button
                  key={subCat.value}
                  variant={selectedSubCategory === subCat.value ? 'primary' : 'outline'}
                  onClick={() => setSelectedSubCategory(subCat.value)}
                  className="text-sm"
                >
                  {subCat.label}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryFilters;