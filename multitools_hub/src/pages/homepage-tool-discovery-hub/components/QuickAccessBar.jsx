import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickAccessBar = ({ quickAccessTools, onToolClick }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-20 md:hidden">
      <div className="flex items-center justify-around py-2 px-4">
        {quickAccessTools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onToolClick(tool)}
            className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-secondary-50 transition-micro min-w-0"
          >
            <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
              <Icon name={tool.icon} size={16} className="text-primary" />
            </div>
            <span className="text-xs text-text-secondary font-medium truncate max-w-16">
              {tool.shortName || tool.name}
            </span>
          </button>
        ))}
        <button
          onClick={() => window.location.href = '/tool-category-listing'}
          className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-secondary-50 transition-micro"
        >
          <div className="w-8 h-8 bg-secondary-100 rounded-lg flex items-center justify-center">
            <Icon name="Grid3X3" size={16} className="text-text-muted" />
          </div>
          <span className="text-xs text-text-secondary font-medium">More</span>
        </button>
      </div>
    </div>
  );
};

export default QuickAccessBar;