import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const ToolHeader = ({ tool, category }) => {
  if (!tool) return null;

  const breadcrumbs = [
    { label: 'Home', path: '/homepage-tool-discovery-hub' },
    { label: category?.name || 'Tools', path: `/tool-category-listing?category=${category?.id || 'all'}` },
    { label: tool.name, path: null }
  ];

  return (
    <div className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm mb-4">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {crumb.path ? (
                <Link
                  to={crumb.path}
                  className="text-text-muted hover:text-text-primary transition-micro"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-text-primary font-medium">{crumb.label}</span>
              )}
              {index < breadcrumbs.length - 1 && (
                <Icon name="ChevronRight" size={16} className="text-text-muted" />
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Tool Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start space-x-4 mb-4 lg:mb-0">
            <div className="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Icon name={tool.icon} size={32} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
                {tool.name}
              </h1>
              <p className="text-text-secondary text-base lg:text-lg leading-relaxed">
                {tool.description}
              </p>
              <div className="flex items-center space-x-4 mt-3">
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={16} className="text-text-muted" />
                  <span className="text-sm text-text-muted">
                    {tool.usageCount?.toLocaleString() || '0'} uses
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={16} className="text-warning fill-current" />
                  <span className="text-sm text-text-muted">
                    {tool.rating || '4.8'} rating
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={16} className="text-text-muted" />
                  <span className="text-sm text-text-muted">
                    {tool.processingTime || 'Instant'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-secondary-50 rounded-lg transition-micro">
              <Icon name="Heart" size={16} />
              <span>Save</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-secondary-50 rounded-lg transition-micro">
              <Icon name="Share2" size={16} />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolHeader;