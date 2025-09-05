import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentToolsCard = ({ recentTools }) => {
  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Recent Tools</h2>
        <Link to="/user-dashboard?tab=history">
          <Button variant="ghost" iconName="History" iconPosition="left">
            View All
          </Button>
        </Link>
      </div>
      
      {recentTools.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Clock" size={24} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No Recent Activity</h3>
          <p className="text-text-muted mb-4">
            Start using tools to see your recent activity here
          </p>
          <Link to="/homepage-tool-discovery-hub">
            <Button variant="primary" iconName="Search" iconPosition="left">
              Explore Tools
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {recentTools.slice(0, 5).map((tool) => (
            <div key={`${tool.id}-${tool.timestamp}`} className="flex items-center space-x-3 p-3 hover:bg-secondary-50 rounded-lg transition-micro group">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-micro">
                <Icon name={tool.icon} size={20} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  to={tool.path}
                  className="block hover:text-primary transition-micro"
                >
                  <h3 className="font-medium text-text-primary truncate">
                    {tool.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-text-muted">
                    <span>{tool.category}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(tool.timestamp)}</span>
                  </div>
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                {tool.hasFile && (
                  <Button
                    variant="ghost"
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1"
                    title="Download result"
                  >
                    <Icon name="Download" size={16} />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1"
                  title="Use again"
                >
                  <Icon name="RotateCcw" size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentToolsCard;