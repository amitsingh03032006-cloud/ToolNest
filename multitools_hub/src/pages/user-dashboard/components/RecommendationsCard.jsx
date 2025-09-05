import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationsCard = ({ recommendations, onAddToFavorites, onDismiss }) => {
  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Recommended for You</h2>
        <div className="flex items-center space-x-1 text-sm text-text-muted">
          <Icon name="Sparkles" size={16} />
          <span>Based on your usage</span>
        </div>
      </div>
      
      {recommendations.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Lightbulb" size={24} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No Recommendations</h3>
          <p className="text-text-muted mb-4">
            Use more tools to get personalized recommendations
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations.map((tool) => (
            <div key={tool.id} className="flex items-center space-x-4 p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-micro group">
              <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-micro">
                <Icon name={tool.icon} size={24} className="text-primary" />
              </div>
              
              <div className="flex-1 min-w-0">
                <Link
                  to={tool.path}
                  className="block hover:text-primary transition-micro"
                >
                  <h3 className="font-medium text-text-primary truncate">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-text-muted truncate">
                    {tool.description}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs bg-accent-50 text-accent-700 px-2 py-1 rounded-full">
                      {tool.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={12} className="text-text-muted" />
                      <span className="text-xs text-text-muted">{tool.popularity}% use this</span>
                    </div>
                  </div>
                </Link>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  onClick={() => onAddToFavorites(tool)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2"
                  title="Add to favorites"
                >
                  <Icon name="Heart" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => onDismiss(tool.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2"
                  title="Dismiss recommendation"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecommendationsCard;