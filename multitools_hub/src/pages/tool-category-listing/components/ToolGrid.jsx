import React from 'react';
import ToolCard from './ToolCard';
import Icon from '../../../components/AppIcon';


const ToolGrid = ({ tools, viewMode, loading }) => {
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`grid gap-6 ${
          viewMode === 'list' ?'grid-cols-1' :'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        }`}>
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="bg-surface border border-border rounded-lg p-6 animate-pulse">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-secondary-200 rounded-lg"></div>
                <div className="w-6 h-6 bg-secondary-200 rounded"></div>
              </div>
              <div className="h-6 bg-secondary-200 rounded mb-2"></div>
              <div className="h-4 bg-secondary-200 rounded mb-1"></div>
              <div className="h-4 bg-secondary-200 rounded w-3/4 mb-4"></div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex space-x-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="w-3 h-3 bg-secondary-200 rounded"></div>
                  ))}
                </div>
                <div className="h-4 bg-secondary-200 rounded w-12"></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="h-6 bg-secondary-200 rounded w-16"></div>
                <div className="h-8 bg-secondary-200 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tools.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Search" size={24} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            No tools found
          </h3>
          <p className="text-text-secondary">
            Try adjusting your filters or browse other categories
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className={`grid gap-6 ${
        viewMode === 'list' ?'grid-cols-1' :'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      }`}>
        {tools.map((tool, index) => (
          <React.Fragment key={tool.id}>
            <ToolCard tool={tool} viewMode={viewMode} />
            
            {/* Ad placement every 8 tools */}
            {(index + 1) % 8 === 0 && (
              <div className={`${
                viewMode === 'list' ? 'col-span-1' : 'col-span-full'
              } bg-secondary-50 border border-border rounded-lg p-6 text-center`}>
                <div className="text-sm text-text-muted mb-2">Advertisement</div>
                <div className="h-24 bg-secondary-100 rounded-md flex items-center justify-center">
                  <span className="text-text-muted">Ad Space</span>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ToolGrid;