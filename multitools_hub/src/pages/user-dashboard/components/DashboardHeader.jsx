import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DashboardHeader = ({ user, onSettingsClick }) => {
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <span className="text-xl font-semibold text-white">
                  {getInitials(user.name)}
                </span>
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">
                Welcome back, {user.name.split(' ')[0]}!
              </h1>
              <p className="text-text-muted">
                {user.email} • {user.plan} Plan
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <div className="hidden sm:flex items-center space-x-4 text-sm">
              <div className="text-center">
                <div className="font-semibold text-text-primary">{user.toolsUsed}</div>
                <div className="text-text-muted">Tools Used</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-text-primary">{user.favoriteTools}</div>
                <div className="text-text-muted">Favorites</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-text-primary">{user.collections}</div>
                <div className="text-text-muted">Collections</div>
              </div>
            </div>
            
            <Button
              variant="outline"
              onClick={onSettingsClick}
              iconName="Settings"
              iconPosition="left"
              className="hidden sm:flex"
            >
              Settings
            </Button>
            
            <Button
              variant="ghost"
              onClick={onSettingsClick}
              className="sm:hidden"
            >
              <Icon name="Settings" size={20} />
            </Button>
          </div>
        </div>
        
        {/* Mobile Stats */}
        <div className="grid grid-cols-3 gap-4 mt-4 sm:hidden">
          <div className="text-center p-3 bg-secondary-50 rounded-lg">
            <div className="font-semibold text-text-primary">{user.toolsUsed}</div>
            <div className="text-xs text-text-muted">Tools Used</div>
          </div>
          <div className="text-center p-3 bg-secondary-50 rounded-lg">
            <div className="font-semibold text-text-primary">{user.favoriteTools}</div>
            <div className="text-xs text-text-muted">Favorites</div>
          </div>
          <div className="text-center p-3 bg-secondary-50 rounded-lg">
            <div className="font-semibold text-text-primary">{user.collections}</div>
            <div className="text-xs text-text-muted">Collections</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;