import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AdSpace = ({ position, size = 'medium' }) => {
  const adContent = {
    header: {
      title: "Boost Your Productivity",
      description: "Upgrade to Pro for unlimited access to all premium tools",
      cta: "Upgrade Now",
      icon: "Zap"
    },
    sidebar: {
      title: "Featured Tool",
      description: "Try our new AI-powered image enhancer",
      cta: "Try Free",
      icon: "Sparkles"
    },
    footer: {
      title: "Join 50,000+ Users",
      description: "Get the latest tools and updates delivered to your inbox",
      cta: "Subscribe",
      icon: "Mail"
    },
    between: {
      title: "Need Custom Tools?",
      description: "Contact us for enterprise solutions and custom integrations",
      cta: "Contact Sales",
      icon: "MessageCircle"
    }
  };

  const sizeClasses = {
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8'
  };

  const content = adContent[position] || adContent.between;

  return (
    <div className={`bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200 rounded-lg ${sizeClasses[size]} text-center`}>
      <div className="max-w-md mx-auto">
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name={content.icon} size={24} className="text-primary" />
        </div>
        
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          {content.title}
        </h3>
        
        <p className="text-sm text-text-secondary mb-4">
          {content.description}
        </p>
        
        <Button
          variant="primary"
          className="px-6 py-2"
          iconName="ArrowRight"
          iconPosition="right"
        >
          {content.cta}
        </Button>
        
        <div className="mt-3 text-xs text-text-muted">
          Advertisement
        </div>
      </div>
    </div>
  );
};

export default AdSpace;