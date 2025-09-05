import React, { useState, useEffect } from 'react';
import ToolCard from './ToolCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ToolGrid = ({ tools, activeCategory, searchQuery, onToolClick, onFavoriteToggle }) => {
  const [displayedTools, setDisplayedTools] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const toolsPerPage = 12;

  useEffect(() => {
    setIsLoading(true);
    setCurrentPage(1);
    
    // Filter tools based on category and search
    let filteredTools = tools;
    
    if (activeCategory !== 'all') {
      filteredTools = tools.filter(tool => tool.categoryId === activeCategory);
    }
    
    if (searchQuery) {
      filteredTools = filteredTools.filter(tool =>
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Simulate loading delay
    setTimeout(() => {
      const initialTools = filteredTools.slice(0, toolsPerPage);
      setDisplayedTools(initialTools);
      setHasMore(filteredTools.length > toolsPerPage);
      setIsLoading(false);
    }, 300);
  }, [tools, activeCategory, searchQuery]);

  const loadMoreTools = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      let filteredTools = tools;
      
      if (activeCategory !== 'all') {
        filteredTools = tools.filter(tool => tool.categoryId === activeCategory);
      }
      
      if (searchQuery) {
        filteredTools = filteredTools.filter(tool =>
          tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      const nextPage = currentPage + 1;
      const newTools = filteredTools.slice(0, nextPage * toolsPerPage);
      
      setDisplayedTools(newTools);
      setCurrentPage(nextPage);
      setHasMore(newTools.length < filteredTools.length);
      setIsLoading(false);
    }, 300);
  };

  const SkeletonCard = () => (
    <div className="bg-surface border border-border rounded-lg p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-secondary-200 rounded-lg"></div>
        <div className="w-5 h-5 bg-secondary-200 rounded-full"></div>
      </div>
      <div className="h-6 bg-secondary-200 rounded mb-2"></div>
      <div className="h-4 bg-secondary-200 rounded mb-4"></div>
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 w-20 bg-secondary-200 rounded-full"></div>
        <div className="h-4 w-12 bg-secondary-200 rounded"></div>
      </div>
      <div className="h-8 bg-secondary-200 rounded"></div>
    </div>
  );

  if (displayedTools.length === 0 && !isLoading) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={32} className="text-text-muted" />
        </div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          No tools found
        </h3>
        <p className="text-text-secondary mb-6">
          {searchQuery 
            ? `No tools match "${searchQuery}". Try different keywords.`
            : "No tools available in this category."
          }
        </p>
        <Button
          variant="primary"
          onClick={() => window.location.href = '/tool-category-listing'}
          iconName="Grid3X3"
          iconPosition="left"
        >
          Browse All Categories
        </Button>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayedTools.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            onToolClick={onToolClick}
            onFavoriteToggle={onFavoriteToggle}
          />
        ))}
        
        {isLoading && (
          <>
            {[...Array(8)].map((_, index) => (
              <SkeletonCard key={`skeleton-${index}`} />
            ))}
          </>
        )}
      </div>

      {hasMore && !isLoading && (
        <div className="text-center mt-8">
          <Button
            variant="outline"
            onClick={loadMoreTools}
            iconName="ChevronDown"
            iconPosition="right"
            className="px-8 py-3"
          >
            Load More Tools
          </Button>
        </div>
      )}

      {isLoading && displayedTools.length > 0 && (
        <div className="text-center mt-8">
          <div className="inline-flex items-center space-x-2 text-text-muted">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span>Loading more tools...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolGrid;