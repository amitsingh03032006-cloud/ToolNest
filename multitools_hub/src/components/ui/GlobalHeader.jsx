import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const GlobalHeader = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const location = useLocation();
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  const categories = [
    { name: 'Image Tools', path: '/tool-category-listing?category=image', icon: 'Image' },
    { name: 'SEO Tools', path: '/tool-category-listing?category=seo', icon: 'TrendingUp' },
    { name: 'Text Tools', path: '/tool-category-listing?category=text', icon: 'Type' },
    { name: 'Developer Tools', path: '/tool-category-listing?category=developer', icon: 'Code' },
    { name: 'Calculator Tools', path: '/tool-category-listing?category=calculator', icon: 'Calculator' },
  ];

  const navigationItems = [
    { name: 'Home', path: '/homepage-tool-discovery-hub', icon: 'Home' },
    { name: 'Categories', path: '/tool-category-listing', icon: 'Grid3X3' },
    { name: 'Search', path: '/search-results', icon: 'Search' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchExpanded(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search-results?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleAuthAction = () => {
    if (isAuthenticated) {
      setIsAuthenticated(false);
    } else {
      window.location.href = '/authentication-screens';
    }
  };

  const isActivePath = (path) => {
    if (path === '/homepage-tool-discovery-hub') {
      return location.pathname === '/' || location.pathname === path;
    }
    return location.pathname === path || location.pathname.startsWith(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-surface border-b border-border z-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-header">
          {/* Logo */}
          <div className="flex items-center">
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
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-micro hover:bg-secondary-50 ${
                  isActivePath(item.path)
                    ? 'text-primary bg-primary-50' :'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon name={item.icon} size={16} />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8 hidden md:block" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="relative">
                <Icon 
                  name="Search" 
                  size={20} 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted"
                />
                <Input
                  type="search"
                  placeholder="Search tools..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="pl-10 pr-4 py-2 w-full border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  onFocus={() => setIsSearchExpanded(true)}
                />
              </div>
              
              {isSearchExpanded && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-border rounded-md shadow-soft-lg animate-slide-down">
                  <div className="p-4">
                    <div className="text-sm text-text-muted mb-2">Popular searches</div>
                    <div className="space-y-1">
                      {['Image Converter', 'SEO Analyzer', 'Text Formatter', 'Color Picker'].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => {
                            setSearchQuery(term);
                            setIsSearchExpanded(false);
                          }}
                          className="block w-full text-left px-2 py-1 text-sm text-text-secondary hover:bg-secondary-50 rounded"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {/* Mobile Search */}
            <Button
              variant="ghost"
              className="md:hidden"
              onClick={() => window.location.href = '/search-results'}
            >
              <Icon name="Search" size={20} />
            </Button>

            {/* User Account */}
            <div className="relative" ref={userMenuRef}>
              <Button
                variant="ghost"
                onClick={toggleUserMenu}
                className="flex items-center space-x-2"
              >
                <Icon name={isAuthenticated ? "User" : "LogIn"} size={20} />
                <span className="hidden sm:inline">
                  {isAuthenticated ? "Account" : "Sign In"}
                </span>
                <Icon name="ChevronDown" size={16} />
              </Button>

              {isUserMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-surface border border-border rounded-md shadow-soft-lg animate-slide-down">
                  {isAuthenticated ? (
                    <div className="py-1">
                      <Link
                        to="/user-dashboard"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Icon name="LayoutDashboard" size={16} />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        to="/user-dashboard?tab=favorites"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Icon name="Heart" size={16} />
                        <span>Favorites</span>
                      </Link>
                      <Link
                        to="/user-dashboard?tab=history"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Icon name="History" size={16} />
                        <span>History</span>
                      </Link>
                      <hr className="my-1 border-border" />
                      <button
                        onClick={handleAuthAction}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50"
                      >
                        <Icon name="LogOut" size={16} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  ) : (
                    <div className="py-1">
                      <button
                        onClick={handleAuthAction}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50"
                      >
                        <Icon name="LogIn" size={16} />
                        <span>Sign In</span>
                      </button>
                      <Link
                        to="/authentication-screens?mode=register"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Icon name="UserPlus" size={16} />
                        <span>Sign Up</span>
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              className="lg:hidden"
              onClick={toggleMobileMenu}
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-header bg-black bg-opacity-50 z-overlay lg:hidden">
          <div className="bg-surface h-full overflow-y-auto">
            <div className="p-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="mb-6">
                <div className="relative">
                  <Icon 
                    name="Search" 
                    size={20} 
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted"
                  />
                  <Input
                    type="search"
                    placeholder="Search tools..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="pl-10 pr-4 py-3 w-full border border-border rounded-md"
                  />
                </div>
              </form>

              {/* Mobile Navigation */}
              <nav className="space-y-2 mb-6">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-md text-base font-medium transition-micro ${
                      isActivePath(item.path)
                        ? 'text-primary bg-primary-50' :'text-text-secondary hover:text-text-primary hover:bg-secondary-50'
                    }`}
                  >
                    <Icon name={item.icon} size={20} />
                    <span>{item.name}</span>
                  </Link>
                ))}
              </nav>

              {/* Mobile Categories */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-text-muted uppercase tracking-wide mb-3">
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <Link
                      key={category.name}
                      to={category.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center space-x-3 px-4 py-3 rounded-md text-base text-text-secondary hover:text-text-primary hover:bg-secondary-50 transition-micro"
                    >
                      <Icon name={category.icon} size={20} />
                      <span>{category.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default GlobalHeader;