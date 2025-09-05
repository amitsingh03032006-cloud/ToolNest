import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = ({ onSearchClick }) => {
  return (
    <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Your Ultimate
            <span className="text-primary"> Multi-Tool </span>
            Hub
          </h1>
          <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
            Access 100+ powerful utilities for image processing, SEO optimization, text manipulation, calculations, and development tasks - all in one place.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              variant="primary"
              onClick={onSearchClick}
              iconName="Search"
              iconPosition="left"
              className="px-8 py-3"
            >
              Explore Tools
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/tool-category-listing'}
              iconName="Grid3X3"
              iconPosition="left"
              className="px-8 py-3"
            >
              Browse Categories
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="Image" size={24} className="text-primary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">25+</div>
              <div className="text-sm text-text-muted">Image Tools</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="TrendingUp" size={24} className="text-accent" />
              </div>
              <div className="text-2xl font-bold text-text-primary">20+</div>
              <div className="text-sm text-text-muted">SEO Tools</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="Type" size={24} className="text-warning" />
              </div>
              <div className="text-2xl font-bold text-text-primary">30+</div>
              <div className="text-sm text-text-muted">Text Tools</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="Calculator" size={24} className="text-secondary" />
              </div>
              <div className="text-2xl font-bold text-text-primary">25+</div>
              <div className="text-sm text-text-muted">Calculators</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;