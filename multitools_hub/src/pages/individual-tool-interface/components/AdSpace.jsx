import React from 'react';
import Icon from '../../../components/AppIcon';

const AdSpace = ({ position = 'sidebar', className = '' }) => {
  const adContent = {
    sidebar: {
      title: 'Boost Your Productivity',
      description: 'Discover premium tools and features to streamline your workflow',
      cta: 'Learn More',
      size: 'w-full h-64'
    },
    banner: {
      title: 'Professional Tools Suite',
      description: 'Unlock advanced features with our premium subscription',
      cta: 'Upgrade Now',
      size: 'w-full h-24'
    },
    inline: {
      title: 'Need More Tools?',
      description: 'Access 100+ professional tools',
      cta: 'Explore',
      size: 'w-full h-32'
    }
  };

  const ad = adContent[position] || adContent.sidebar;

  return (
    <div className={`${ad.size} ${className}`}>
      <div className="bg-gradient-to-br from-primary-50 to-accent-50 border border-border rounded-lg p-4 h-full flex flex-col justify-center items-center text-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-2 left-2">
            <Icon name="Zap" size={24} />
          </div>
          <div className="absolute top-4 right-4">
            <Icon name="Star" size={20} />
          </div>
          <div className="absolute bottom-4 left-4">
            <Icon name="Sparkles" size={18} />
          </div>
          <div className="absolute bottom-2 right-2">
            <Icon name="TrendingUp" size={22} />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="Rocket" size={24} className="text-white" />
          </div>
          
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            {ad.title}
          </h3>
          
          <p className="text-sm text-text-secondary mb-4 max-w-xs">
            {ad.description}
          </p>
          
          <button className="inline-flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-700 transition-micro text-sm font-medium">
            <span>{ad.cta}</span>
            <Icon name="ArrowRight" size={16} />
          </button>
        </div>

        {/* Ad Label */}
        <div className="absolute top-2 right-2 bg-secondary-100 text-text-muted text-xs px-2 py-1 rounded">
          Ad
        </div>
      </div>
    </div>
  );
};

export default AdSpace;