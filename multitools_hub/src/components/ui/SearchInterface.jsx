import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const SearchInterface = ({ 
  placeholder = "Search tools...", 
  showFilters = false, 
  autoFocus = false,
  className = '' 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: 'all',
    type: 'all',
    difficulty: 'all'
  });
  const [recentSearches, setRecentSearches] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'image', label: 'Image Tools' },
    { value: 'seo', label: 'SEO Tools' },
    { value: 'text', label: 'Text Tools' },
    { value: 'developer', label: 'Developer Tools' },
    { value: 'calculator', label: 'Calculator Tools' },
  ];

  const toolTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'converter', label: 'Converters' },
    { value: 'generator', label: 'Generators' },
    { value: 'analyzer', label: 'Analyzers' },
    { value: 'formatter', label: 'Formatters' },
  ];

  const popularSearches = [
    'Image Converter', 'SEO Analyzer', 'Text Formatter', 'JSON Validator',
    'Color Picker', 'QR Generator', 'Password Generator', 'Unit Converter'
  ];

  const toolSuggestions = [
    { name: 'PNG to JPG Converter', category: 'Image Tools', path: '/individual-tool-interface?tool=png-to-jpg' },
    { name: 'Meta Tag Generator', category: 'SEO Tools', path: '/individual-tool-interface?tool=meta-tag-generator' },
    { name: 'JSON Formatter', category: 'Developer Tools', path: '/individual-tool-interface?tool=json-formatter' },
    { name: 'Word Counter', category: 'Text Tools', path: '/individual-tool-interface?tool=word-counter' },
    { name: 'Base64 Encoder', category: 'Developer Tools', path: '/individual-tool-interface?tool=base64-encoder' },
    { name: 'Color Palette Generator', category: 'Image Tools', path: '/individual-tool-interface?tool=color-palette' },
    { name: 'Keyword Density Checker', category: 'SEO Tools', path: '/individual-tool-interface?tool=keyword-density' },
    { name: 'Lorem Ipsum Generator', category: 'Text Tools', path: '/individual-tool-interface?tool=lorem-ipsum' },
  ];

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const query = urlParams.get('q');
    if (query) {
      setSearchQuery(query);
    }

    // Load recent searches from localStorage
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, [location]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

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
    // Save to recent searches
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));

    // Build search URL with filters
    const params = new URLSearchParams();
    params.set('q', query);
    
    if (selectedFilters.category !== 'all') {
      params.set('category', selectedFilters.category);
    }
    if (selectedFilters.type !== 'all') {
      params.set('type', selectedFilters.type);
    }
    if (selectedFilters.difficulty !== 'all') {
      params.set('difficulty', selectedFilters.difficulty);
    }

    navigate(`/search-results?${params.toString()}`);
    setIsExpanded(false);
  };

  const handleSuggestionClick = (suggestion) => {
    navigate(suggestion.path);
    setIsExpanded(false);
  };

  const handleRecentSearchClick = (query) => {
    setSearchQuery(query);
    performSearch(query);
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  return (
    <div className={`relative ${className}`} ref={searchRef}>
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted z-10"
          />
          <Input
            ref={inputRef}
            type="search"
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            className="pl-10 pr-12 py-3 w-full border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1"
            >
              <Icon name="X" size={16} />
            </Button>
          )}
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="flex flex-wrap gap-2 mt-3">
            <select
              value={selectedFilters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="px-3 py-1 text-sm border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
            
            <select
              value={selectedFilters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="px-3 py-1 text-sm border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {toolTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
        )}
      </form>

      {/* Search Dropdown */}
      {isExpanded && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-border rounded-lg shadow-soft-lg z-dropdown animate-slide-down max-h-96 overflow-y-auto">
          {/* Suggestions */}
          {suggestions.length > 0 && (
            <div className="p-4 border-b border-border">
              <div className="text-sm font-medium text-text-muted mb-2">Suggestions</div>
              <div className="space-y-1">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="flex items-center justify-between w-full px-3 py-2 text-left hover:bg-secondary-50 rounded-md transition-micro group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-50 rounded-md flex items-center justify-center group-hover:bg-primary-100 transition-micro">
                        <Icon name="Tool" size={16} className="text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-text-primary">
                          {suggestion.name}
                        </div>
                        <div className="text-xs text-text-muted">
                          {suggestion.category}
                        </div>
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
              <div className="flex items-center justify-between mb-2">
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
                    className="flex items-center space-x-2 w-full px-3 py-2 text-left hover:bg-secondary-50 rounded-md transition-micro"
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
              <div className="text-sm font-medium text-text-muted mb-2">Popular searches</div>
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
              <div className="text-sm text-text-muted">
                No tools found for "{searchQuery}"
              </div>
              <Button
                type="submit"
                variant="primary"
                className="mt-3"
                onClick={handleSearchSubmit}
              >
                Search anyway
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchInterface;