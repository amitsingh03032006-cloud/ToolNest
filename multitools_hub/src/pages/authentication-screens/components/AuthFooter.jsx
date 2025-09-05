import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const AuthFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Icon name="Wrench" size={14} color="white" />
              </div>
              <span className="font-semibold text-text-primary">MultiTools Hub</span>
            </div>
            <p className="text-sm text-text-secondary mb-4">
              Your one-stop destination for 100+ essential web tools. 
              Convert, optimize, and create with ease.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-xs text-success">
                <Icon name="Shield" size={12} />
                <span>SSL Protected</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-primary">
                <Icon name="Zap" size={12} />
                <span>Fast & Secure</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link 
                to="/homepage-tool-discovery-hub" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                Home
              </Link>
              <Link 
                to="/tool-category-listing" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                All Tools
              </Link>
              <Link 
                to="/search-results" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                Search Tools
              </Link>
              <a 
                href="#" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                Help Center
              </a>
            </div>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Legal & Support</h3>
            <div className="space-y-2">
              <a 
                href="#" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                Terms of Service
              </a>
              <a 
                href="#" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                Cookie Policy
              </a>
              <a 
                href="#" 
                className="block text-sm text-text-secondary hover:text-text-primary transition-micro"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="text-sm text-text-muted">
              © {currentYear} MultiTools Hub. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <div className="flex items-center space-x-1 text-xs text-text-muted">
                <Icon name="Globe" size={12} />
                <span>English (US)</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-text-muted">
                <Icon name="DollarSign" size={12} />
                <span>USD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AuthFooter;