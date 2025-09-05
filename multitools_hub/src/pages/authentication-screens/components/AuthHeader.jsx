import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const AuthHeader = () => {
  return (
    <header className="w-full bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/homepage-tool-discovery-hub" 
            className="flex items-center space-x-2 hover:opacity-80 transition-micro"
          >
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Wrench" size={20} color="white" />
            </div>
            <span className="text-xl font-heading font-semibold text-text-primary">
              MultiTools Hub
            </span>
          </Link>

          {/* Trust Indicators */}
          <div className="hidden sm:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <Icon name="Shield" size={16} className="text-success" />
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <Icon name="Users" size={16} className="text-primary" />
              <span>10,000+ Users</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AuthHeader;