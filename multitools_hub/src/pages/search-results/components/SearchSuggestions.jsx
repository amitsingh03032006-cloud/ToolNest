import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchSuggestions = ({ 
  searchQuery, 
  onSuggestionClick, 
  onSearchAgain,
  className = '' 
}) => {
  const suggestions = [
    {
      type: 'spelling',
      text: 'Did you mean:',
      options: ['image converter', 'text formatter', 'seo analyzer']
    },
    {
      type: 'related',
      text: 'Related searches:',
      options: ['png to jpg', 'image resizer', 'photo editor', 'background remover']
    },
    {
      type: 'popular',
      text: 'Popular tools:',
      options: ['QR Generator', 'Password Generator', 'Color Picker', 'JSON Formatter']
    }
  ];

  const popularCategories = [
    { name: 'Image Tools', icon: 'Image', count: 25 },
    { name: 'Text Tools', icon: 'Type', count: 22 },
    { name: 'SEO Tools', icon: 'TrendingUp', count: 18 },
    { name: 'Developer Tools', icon: 'Code', count: 20 }
  ];

  const recentlyAdded = [
    { name: 'WebP Converter', category: 'Image Tools', isNew: true },
    { name: 'AI Text Generator', category: 'Text Tools', isNew: true },
    { name: 'Schema Markup Generator', category: 'SEO Tools', isNew: true }
  ];

  return (
    <div className={`bg-surface ${className}`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* No Results Message */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="Search" size={32} className="text-text-muted" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-3">
            No results found for "{searchQuery}"
          </h2>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            We couldn't find any tools matching your search. Try adjusting your search terms or explore our suggestions below.
          </p>
          <Button
            variant="primary"
            onClick={onSearchAgain}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Search Again
          </Button>
        </div>

        {/* Search Suggestions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {suggestions.map((suggestion, index) => (
            <div key={index} className="bg-surface border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                {suggestion.text}
              </h3>
              <div className="space-y-2">
                {suggestion.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    onClick={() => onSuggestionClick(option)}
                    className="flex items-center w-full p-3 text-left hover:bg-secondary-50 rounded-md transition-micro group"
                  >
                    <Icon 
                      name={suggestion.type === 'spelling' ? 'Edit3' : 
                            suggestion.type === 'related' ? 'Link' : 'Star'} 
                      size={16} 
                      className="text-text-muted group-hover:text-primary mr-3" 
                    />
                    <span className="text-text-secondary group-hover:text-text-primary">
                      {option}
                    </span>
                    <Icon 
                      name="ArrowRight" 
                      size={14} 
                      className="ml-auto text-text-muted group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" 
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Popular Categories */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-text-primary mb-6 text-center">
            Browse by Category
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {popularCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick(category.name.toLowerCase())}
                className="flex flex-col items-center p-6 bg-surface border border-border rounded-lg hover:shadow-soft-md hover:border-primary transition-all group"
              >
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-micro">
                  <Icon 
                    name={category.icon} 
                    size={24} 
                    className="text-primary" 
                  />
                </div>
                <h4 className="text-sm font-semibold text-text-primary mb-1">
                  {category.name}
                </h4>
                <p className="text-xs text-text-muted">
                  {category.count} tools
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Recently Added Tools */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-text-primary mb-6 text-center">
            Recently Added Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentlyAdded.map((tool, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick(tool.name)}
                className="flex items-center p-4 bg-surface border border-border rounded-lg hover:shadow-soft-md hover:border-primary transition-all group"
              >
                <div className="w-12 h-12 bg-accent-50 rounded-lg flex items-center justify-center mr-4 group-hover:bg-accent-100 transition-micro">
                  <Icon name="Sparkles" size={20} className="text-accent" />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-semibold text-text-primary">
                      {tool.name}
                    </h4>
                    {tool.isNew && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent-50 text-accent-700">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-muted">
                    {tool.category}
                  </p>
                </div>
                <Icon 
                  name="ArrowRight" 
                  size={16} 
                  className="text-text-muted group-hover:text-primary" 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="text-center bg-secondary-50 rounded-lg p-8">
          <Icon name="HelpCircle" size={32} className="text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Still can't find what you're looking for?
          </h3>
          <p className="text-text-secondary mb-6">
            Try browsing our complete tool collection or contact our support team for assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="primary"
              onClick={() => onSuggestionClick('all tools')}
              iconName="Grid3X3"
              iconPosition="left"
            >
              Browse All Tools
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.href = 'mailto:support@multitoolshub.com'}
              iconName="Mail"
              iconPosition="left"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchSuggestions;