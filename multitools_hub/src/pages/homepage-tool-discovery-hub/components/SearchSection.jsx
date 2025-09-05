import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchSection = ({ onSearch, searchQuery, setSearchQuery }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const searchRef = useRef(null);

  const popularSearches = [
    'Image Converter', 'SEO Analyzer', 'Text Formatter', 'JSON Validator',
    'Color Picker', 'QR Generator', 'Password Generator', 'Unit Converter'
  ];

  const toolSuggestions = [
    { name: 'PNG to JPG Converter', category: 'Image Tools', icon: 'Image' },
    { name: 'Meta Tag Generator', category: 'SEO Tools', icon: 'TrendingUp' },
    { name: 'JSON Formatter', category: 'Developer Tools', icon: 'Code' },
    { name: 'Word Counter', category: 'Text Tools', icon: 'Type' },
    { name: 'Base64 Encoder', category: 'Developer Tools', icon: 'Code' },
    { name: 'Color Palette Generator', category: 'Image Tools', icon: 'Palette' },
    { name: 'Keyword Density Checker', category: 'SEO Tools', icon: 'TrendingUp' },
    { name: 'Lorem Ipsum Generator', category: 'Text Tools', icon: 'Type' },
  ];

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = toolSuggestions.filter(tool =>
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 6));
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      performSearch(searchQuery.trim());
    }
  };

  const performSearch = (query) => {
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
    
    onSearch(query);
    setIsExpanded(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion.name);
    performSearch(suggestion.name);
  };

  const handleRecentSearchClick = (query) => {
    setSearchQuery(query);
    performSearch(query);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  return (
    <div className="bg-surface py-6 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="relative">
              <Icon 
                name="Search" 
                size={20} 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted z-10"
              />
              <Input
                type="search"
                placeholder="Search from 100+ tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsExpanded(true)}
                className="pl-12 pr-12 py-4 w-full text-lg border-2 border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary"
              />
              {searchQuery && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2"
                >
                  <Icon name="X" size={16} />
                </Button>
              )}
            </div>
          </form>

          {/* Search Dropdown */}
          {isExpanded && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-soft-lg z-dropdown animate-slide-down max-h-96 overflow-y-auto">
              {/* Suggestions */}
              {suggestions.length > 0 && (
                <div className="p-4 border-b border-border">
                  <div className="text-sm font-medium text-text-muted mb-3">Suggestions</div>
                  <div className="space-y-2">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="flex items-center space-x-3 w-full px-3 py-2 text-left hover:bg-secondary-50 rounded-lg transition-micro group"
                      >
                        <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-micro">
                          <Icon name={suggestion.icon} size={16} className="text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-text-primary">
                            {suggestion.name}
                          </div>
                          <div className="text-xs text-text-muted">
                            {suggestion.category}
                          </div>
                        </div>
                        <Icon name="ArrowRight" size={14} className="text-text-muted group-hover:text-text-primary" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="p-4 border-b border-border">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-sm font-medium text-text-muted">Recent searches</div>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={clearRecentSearches}
                      className="text-xs text-text-muted hover:text-text-primary"
                    >
                      Clear
                    </Button>
                  </div>
                  <div className="space-y-1">
                    {recentSearches.map((search, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleRecentSearchClick(search)}
                        className="flex items-center space-x-2 w-full px-3 py-2 text-left hover:bg-secondary-50 rounded-lg transition-micro"
                      >
                        <Icon name="Clock" size={14} className="text-text-muted" />
                        <span className="text-sm text-text-secondary">{search}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Searches */}
              {!searchQuery && (
                <div className="p-4">
                  <div className="text-sm font-medium text-text-muted mb-3">Popular searches</div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((search, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => {
                          setSearchQuery(search);
                          performSearch(search);
                        }}
                        className="px-3 py-1 text-sm bg-secondary-50 text-text-secondary hover:bg-secondary-100 hover:text-text-primary rounded-full transition-micro"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* No Results */}
              {searchQuery && suggestions.length === 0 && (
                <div className="p-4 text-center">
                  <Icon name="Search" size={24} className="text-text-muted mx-auto mb-2" />
                  <div className="text-sm text-text-muted mb-3">
                    No tools found for "{searchQuery}"
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    onClick={handleSearchSubmit}
                  >
                    Search anyway
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchSection;