import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FavoriteToolsCard = ({ favoriteTools, onRemoveFavorite }) => {
  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Favorite Tools</h2>
        <Link to="/user-dashboard?tab=favorites">
          <Button variant="ghost" iconName="Heart" iconPosition="left">
            View All
          </Button>
        </Link>
      </div>
      
      {favoriteTools.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Heart" size={24} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No Favorite Tools</h3>
          <p className="text-text-muted mb-4">
            Mark tools as favorites to quickly access them from here
          </p>
          <Link to="/tool-category-listing">
            <Button variant="primary" iconName="Search" iconPosition="left">
              Browse Tools
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {favoriteTools.slice(0, 6).map((tool) => (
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
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center space-x-1">
                        <Icon name="TrendingUp" size={12} className="text-accent" />
                        <span className="text-xs text-text-muted">{tool.usageCount} uses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
              
              <Button
                variant="ghost"
                onClick={() => onRemoveFavorite(tool.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                title="Remove from favorites"
              >
                <Icon name="Heart" size={16} className="text-error fill-current" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoriteToolsCard;