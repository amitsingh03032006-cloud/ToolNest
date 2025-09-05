import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const UserAccountMenu = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Mock user data - in real app, this would come from auth context/state
  const mockUser = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: null,
    plan: 'Free',
    toolsUsed: 24,
    favoriteTools: 8
  };

  useEffect(() => {
    // Check authentication status from localStorage or auth context
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      setUser(mockUser);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleSignIn = () => {
    navigate('/authentication-screens');
    setIsOpen(false);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userToken');
    setIsOpen(false);
    navigate('/homepage-tool-discovery-hub');
  };

  const handleMenuItemClick = () => {
    setIsOpen(false);
  };

  const menuItems = [
    {
      label: 'Dashboard',
      path: '/user-dashboard',
      icon: 'LayoutDashboard',
      description: 'View your activity and stats'
    },
    {
      label: 'Favorite Tools',
      path: '/user-dashboard?tab=favorites',
      icon: 'Heart',
      description: 'Quick access to saved tools'
    },
    {
      label: 'Usage History',
      path: '/user-dashboard?tab=history',
      icon: 'History',
      description: 'Track your tool usage'
    },
    {
      label: 'Settings',
      path: '/user-dashboard?tab=settings',
      icon: 'Settings',
      description: 'Manage your preferences'
    }
  ];

  return (
    <div className={`relative ${className}`} ref={menuRef}>
      {/* Trigger Button */}
      <Button
        variant="ghost"
        onClick={handleToggleMenu}
        className="flex items-center space-x-2 hover:bg-secondary-50 transition-micro"
      >
        {isAuthenticated && user ? (
          <>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <span className="text-sm font-medium text-white">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
              )}
            </div>
            <span className="hidden sm:inline text-sm font-medium text-text-primary">
              {user.name.split(' ')[0]}
            </span>
          </>
        ) : (
          <>
            <Icon name="User" size={20} />
            <span className="hidden sm:inline text-sm font-medium">
              Account
            </span>
          </>
        )}
        <Icon name="ChevronDown" size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-surface border border-border rounded-lg shadow-soft-lg z-dropdown animate-slide-down">
          {isAuthenticated && user ? (
            <>
              {/* User Info Header */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    {user.avatar ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-lg font-medium text-white">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-text-primary truncate">
                      {user.name}
                    </div>
                    <div className="text-xs text-text-muted truncate">
                      {user.email}
                    </div>
                    <div className="flex items-center space-x-1 mt-1">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent-50 text-accent-700">
                        {user.plan} Plan
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-border">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-text-primary">
                      {user.toolsUsed}
                    </div>
                    <div className="text-xs text-text-muted">Tools Used</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-text-primary">
                      {user.favoriteTools}
                    </div>
                    <div className="text-xs text-text-muted">Favorites</div>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={handleMenuItemClick}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-secondary-50 transition-micro group"
                  >
                    <div className="w-8 h-8 bg-secondary-50 rounded-md flex items-center justify-center group-hover:bg-secondary-100 transition-micro">
                      <Icon name={item.icon} size={16} className="text-text-secondary group-hover:text-text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-text-primary">
                        {item.label}
                      </div>
                      <div className="text-xs text-text-muted">
                        {item.description}
                      </div>
                    </div>
                    <Icon name="ArrowRight" size={14} className="text-text-muted group-hover:text-text-primary" />
                  </Link>
                ))}
              </div>

              {/* Sign Out */}
              <div className="border-t border-border p-2">
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-3 w-full px-4 py-3 hover:bg-error-50 rounded-md transition-micro group"
                >
                  <div className="w-8 h-8 bg-error-50 rounded-md flex items-center justify-center group-hover:bg-error-100 transition-micro">
                    <Icon name="LogOut" size={16} className="text-error group-hover:text-error-700" />
                  </div>
                  <span className="text-sm font-medium text-error group-hover:text-error-700">
                    Sign Out
                  </span>
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Guest User */}
              <div className="p-4">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon name="User" size={24} className="text-text-muted" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    Welcome to MultiTools Hub
                  </h3>
                  <p className="text-sm text-text-muted">
                    Sign in to save your favorite tools and track usage
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    variant="primary"
                    onClick={handleSignIn}
                    className="w-full justify-center"
                    iconName="LogIn"
                    iconPosition="left"
                  >
                    Sign In
                  </Button>
                  
                  <Link
                    to="/authentication-screens?mode=register"
                    onClick={handleMenuItemClick}
                    className="block w-full"
                  >
                    <Button
                      variant="outline"
                      className="w-full justify-center"
                      iconName="UserPlus"
                      iconPosition="left"
                    >
                      Create Account
                    </Button>
                  </Link>
                </div>

                <div className="mt-4 pt-4 border-t border-border">
                  <div className="text-xs text-text-muted text-center">
                    Free account includes access to all tools with basic features
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default UserAccountMenu;