import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Breadcrumb = ({ category }) => {
  const breadcrumbItems = [
    { label: 'Home', path: '/homepage-tool-discovery-hub' },
    { label: `${category} Tools`, path: null }
  ];

  return (
    <nav className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center space-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <Icon name="ChevronRight" size={14} className="text-text-muted mx-2" />
              )}
              
              {item.path ? (
                <Link
                  to={item.path}
                  className="text-text-secondary hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-text-primary font-medium">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;