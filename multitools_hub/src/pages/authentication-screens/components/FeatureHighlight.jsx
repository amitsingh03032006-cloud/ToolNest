import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureHighlight = () => {
  const features = [
    {
      icon: 'Zap',
      title: 'Lightning Fast',
      description: 'Process files and data instantly with our optimized tools'
    },
    {
      icon: 'Shield',
      title: 'Secure & Private',
      description: 'Your data is processed locally and never stored on our servers'
    },
    {
      icon: 'Smartphone',
      title: 'Mobile Friendly',
      description: 'Access all tools seamlessly across desktop, tablet, and mobile'
    },
    {
      icon: 'Star',
      title: 'Premium Features',
      description: 'Unlock advanced tools and unlimited usage with your account'
    }
  ];

  return (
    <div className="bg-secondary-50 rounded-lg p-6">
      <div className="text-center mb-6">
        <h2 className="text-lg font-semibold text-text-primary mb-2">
          Why Choose MultiTools Hub?
        </h2>
        <p className="text-sm text-text-secondary">
          Join thousands of users who trust our platform for their daily tasks
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary-50 rounded-md flex items-center justify-center flex-shrink-0">
              <Icon name={feature.icon} size={16} className="text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-text-secondary">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-center space-x-6 text-xs text-text-muted">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={12} />
            <span>10,000+ Users</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Tool" size={12} />
            <span>100+ Tools</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span>24/7 Available</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureHighlight;