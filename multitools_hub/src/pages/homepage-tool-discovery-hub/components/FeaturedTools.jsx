import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedTools = ({ featuredTools, onToolClick }) => {
  return (
    <section className="py-12 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
            Featured Tools
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Most popular and frequently used tools by our community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <div
              key={tool.id}
              className="bg-surface border border-border rounded-xl p-6 hover:shadow-soft-lg transition-all duration-300 group cursor-pointer"
              onClick={() => onToolClick(tool)}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center">
                  <Icon name={tool.icon} size={28} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-primary group-hover:text-primary transition-micro">
                    {tool.name}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={14}
                          className={i < tool.rating ? "text-warning fill-current" : "text-secondary-300"}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-text-muted">({tool.reviews})</span>
                  </div>
                </div>
              </div>

              <p className="text-text-secondary mb-4">
                {tool.description}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-text-muted">
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={14} />
                    <span>{tool.usageCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} />
                    <span>~{tool.avgTime}</span>
                  </div>
                </div>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-accent-50 text-accent border border-accent-200">
                  Popular
                </span>
              </div>

              <Button
                variant="primary"
                className="w-full justify-center group-hover:shadow-sm"
                iconName="Play"
                iconPosition="left"
              >
                Try Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTools;