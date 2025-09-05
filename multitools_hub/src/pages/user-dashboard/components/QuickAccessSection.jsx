import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickAccessSection = ({ pinnedTools, onPinTool, onUnpinTool }) => {
  const handlePinToggle = (tool) => {
    if (tool.isPinned) {
      onUnpinTool(tool.id);
    } else {
      onPinTool(tool);
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Quick Access</h2>
        <Link to="/tool-category-listing">
          <Button variant="ghost" iconName="Plus" iconPosition="left">
            Add Tools
          </Button>
        </Link>
      </div>
      
      {pinnedTools.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Pin" size={24} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No Pinned Tools</h3>
          <p className="text-text-muted mb-4">
            Pin your favorite tools for quick access from your dashboard
          </p>
          <Link to="/tool-category-listing">
            <Button variant="primary" iconName="Plus" iconPosition="left">
              Browse Tools
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {pinnedTools.map((tool) => (
            <div key={tool.id} className="group relative">
              <Link
                to={tool.path}
                className="block p-4 bg-secondary-50 hover:bg-secondary-100 rounded-lg transition-micro"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-micro">
                    <Icon name={tool.icon} size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-text-primary truncate">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-text-muted truncate">
                      {tool.category}
                    </p>
                  </div>
                </div>
              </Link>
              
              <Button
                variant="ghost"
                onClick={() => handlePinToggle(tool)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuickAccessSection;