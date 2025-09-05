import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import CategoryNavigation from '../../components/ui/CategoryNavigation';
import SearchInterface from '../../components/ui/SearchInterface';
import SearchFilters from './components/SearchFilters';
import SearchResultCard from './components/SearchResultCard';
import SearchSuggestions from './components/SearchSuggestions';
import VoiceSearch from './components/VoiceSearch';
import RecentSearches from './components/RecentSearches';
import SearchStats from './components/SearchStats';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: 'all',
    popularity: 'all',
    type: 'all'
  });
  const [recentSearches, setRecentSearches] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [searchTime, setSearchTime] = useState(null);
  const [sortBy, setSortBy] = useState('relevance');

  // Mock search results data
  const mockResults = [
    {
      id: 1,
      name: 'PNG to JPG Converter',
      slug: 'png-to-jpg-converter',
      category: 'image',
      description: 'Convert PNG images to JPG format quickly and easily. Supports batch conversion and maintains image quality.',
      features: ['Batch conversion', 'Quality control', 'Fast processing', 'No watermarks'],
      usageCount: 15420,
      rating: 4.8,
      relevanceScore: 95,
      isFavorite: false,
      isNew: false,
      lastUpdated: '2 days ago',
      hasQuickPreview: true
    },
    {
      id: 2,
      name: 'Image Resizer',
      slug: 'image-resizer',
      category: 'image',
      description: 'Resize images to any dimension while maintaining aspect ratio. Perfect for social media, web, and print.',
      features: ['Aspect ratio lock', 'Custom dimensions', 'Multiple formats'],
      usageCount: 12350,
      rating: 4.7,
      relevanceScore: 88,
      isFavorite: true,
      isNew: false,
      lastUpdated: '1 week ago',
      hasQuickPreview: false
    },
    {
      id: 3,
      name: 'SEO Meta Tag Generator',
      slug: 'seo-meta-tag-generator',
      category: 'seo',
      description: 'Generate optimized meta tags for better search engine visibility. Includes title, description, and keywords.',
      features: ['SEO optimization', 'Preview mode', 'Multiple formats', 'Best practices'],
      usageCount: 8920,
      rating: 4.9,
      relevanceScore: 82,
      isFavorite: false,
      isNew: true,
      lastUpdated: '3 days ago',
      hasQuickPreview: true
    },
    {
      id: 4,
      name: 'JSON Formatter',
      slug: 'json-formatter',
      category: 'developer',
      description: 'Format, validate, and beautify JSON data. Includes syntax highlighting and error detection.',
      features: ['Syntax highlighting', 'Error detection', 'Minify/Beautify', 'Copy to clipboard'],
      usageCount: 18750,
      rating: 4.6,
      relevanceScore: 79,
      isFavorite: false,
      isNew: false,
      lastUpdated: '5 days ago',
      hasQuickPreview: true
    },
    {
      id: 5,
      name: 'Word Counter',
      slug: 'word-counter',
      category: 'text',
      description: 'Count words, characters, paragraphs, and reading time. Perfect for writers and content creators.',
      features: ['Real-time counting', 'Reading time', 'Character analysis', 'Export results'],
      usageCount: 22100,
      rating: 4.5,
      relevanceScore: 75,
      isFavorite: true,
      isNew: false,
      lastUpdated: '1 week ago',
      hasQuickPreview: false
    },
    {
      id: 6,
      name: 'Password Generator',
      slug: 'password-generator',
      category: 'security',
      description: 'Generate secure passwords with customizable length and character sets. Includes strength meter.',
      features: ['Customizable length', 'Character options', 'Strength meter', 'Copy to clipboard'],
      usageCount: 31200,
      rating: 4.8,
      relevanceScore: 72,
      isFavorite: false,
      isNew: false,
      lastUpdated: '4 days ago',
      hasQuickPreview: true
    }
  ];

  useEffect(() => {
    // Parse URL parameters
    const urlParams = new URLSearchParams(location.search);
    const query = urlParams.get('q') || '';
    const category = urlParams.get('category') || 'all';
    const type = urlParams.get('type') || 'all';
    const popularity = urlParams.get('popularity') || 'all';

    setSearchQuery(query);
    setSelectedFilters({ category, type, popularity });

    // Load recent searches
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }

    // Perform search if query exists
    if (query) {
      performSearch(query, { category, type, popularity });
    }
  }, [location]);

  const performSearch = async (query, filters = selectedFilters) => {
    setIsLoading(true);
    const startTime = Date.now();

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));

    // Filter results based on query and filters
    let filteredResults = mockResults;

    if (query) {
      filteredResults = mockResults.filter(tool =>
        tool.name.toLowerCase().includes(query.toLowerCase()) ||
        tool.description.toLowerCase().includes(query.toLowerCase()) ||
        tool.features.some(feature => feature.toLowerCase().includes(query.toLowerCase()))
      );
    }

    if (filters.category !== 'all') {
      filteredResults = filteredResults.filter(tool => tool.category === filters.category);
    }

    if (filters.popularity === 'popular') {
      filteredResults = filteredResults.filter(tool => tool.usageCount > 15000);
    } else if (filters.popularity === 'new') {
      filteredResults = filteredResults.filter(tool => tool.isNew);
    }

    // Sort results
    if (sortBy === 'relevance') {
      filteredResults.sort((a, b) => b.relevanceScore - a.relevanceScore);
    } else if (sortBy === 'popularity') {
      filteredResults.sort((a, b) => b.usageCount - a.usageCount);
    } else if (sortBy === 'rating') {
      filteredResults.sort((a, b) => b.rating - a.rating);
    }

    setSearchResults(filteredResults);
    setSearchTime(Date.now() - startTime);
    setIsLoading(false);

    // Save to recent searches
    if (query && query.trim()) {
      const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
  };

  const handleSearchSubmit = (query) => {
    const params = new URLSearchParams();
    params.set('q', query);
    
    if (selectedFilters.category !== 'all') {
      params.set('category', selectedFilters.category);
    }
    if (selectedFilters.type !== 'all') {
      params.set('type', selectedFilters.type);
    }
    if (selectedFilters.popularity !== 'all') {
      params.set('popularity', selectedFilters.popularity);
    }

    navigate(`/search-results?${params.toString()}`);
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...selectedFilters, [filterType]: value };
    setSelectedFilters(newFilters);

    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (newFilters.category !== 'all') params.set('category', newFilters.category);
    if (newFilters.type !== 'all') params.set('type', newFilters.type);
    if (newFilters.popularity !== 'all') params.set('popularity', newFilters.popularity);

    navigate(`/search-results?${params.toString()}`);
  };

  const handleClearFilters = () => {
    const newFilters = { category: 'all', popularity: 'all', type: 'all' };
    setSelectedFilters(newFilters);
    
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    navigate(`/search-results?${params.toString()}`);
  };

  const handleFavoriteToggle = (toolId) => {
    setSearchResults(prev => prev.map(tool => 
      tool.id === toolId ? { ...tool, isFavorite: !tool.isFavorite } : tool
    ));
  };

  const handleVoiceResult = (transcript) => {
    setSearchQuery(transcript);
    handleSearchSubmit(transcript);
  };

  const handleVoiceError = (error) => {
    console.error('Voice search error:', error);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    handleSearchSubmit(suggestion);
  };

  const handleRecentSearchClick = (search) => {
    setSearchQuery(search);
    handleSearchSubmit(search);
  };

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    performSearch(searchQuery, selectedFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader />
      <CategoryNavigation />
      
      <div className="pt-header">
        {/* Search Header */}
        <div className="bg-surface border-b border-border sticky top-header z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <SearchInterface
                  placeholder="Search for tools..."
                  showFilters={false}
                  autoFocus={!searchQuery}
                  className="max-w-2xl"
                />
              </div>
              
              <VoiceSearch
                onVoiceResult={handleVoiceResult}
                onError={handleVoiceError}
                className="group"
              />
              
              <Button
                variant="ghost"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden"
              >
                <Icon name="Filter" size={20} />
              </Button>
            </div>
          </div>
        </div>

        {/* Recent Searches */}
        <RecentSearches
          searches={recentSearches}
          onSearchClick={handleRecentSearchClick}
          onClearAll={handleClearRecentSearches}
        />

        {/* Search Stats */}
        {searchQuery && (
          <SearchStats
            resultCount={searchResults.length}
            searchTime={searchTime}
            searchQuery={searchQuery}
            appliedFilters={selectedFilters}
          />
        )}

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex">
            {/* Desktop Filters Sidebar */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-32 h-[calc(100vh-8rem)]">
                <SearchFilters
                  selectedFilters={selectedFilters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                />
              </div>
            </div>

            {/* Results Content */}
            <div className="flex-1 lg:pl-8">
              {/* Mobile Filters */}
              {showMobileFilters && (
                <div className="lg:hidden mb-6">
                  <SearchFilters
                    selectedFilters={selectedFilters}
                    onFilterChange={handleFilterChange}
                    onClearFilters={handleClearFilters}
                    isMobile={true}
                  />
                </div>
              )}

              {/* Sort Options */}
              {searchResults.length > 0 && (
                <div className="flex items-center justify-between mb-6 py-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-text-muted">Sort by:</span>
                    <div className="flex space-x-2">
                      {[
                        { value: 'relevance', label: 'Relevance' },
                        { value: 'popularity', label: 'Popularity' },
                        { value: 'rating', label: 'Rating' }
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleSortChange(option.value)}
                          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-micro ${
                            sortBy === option.value
                              ? 'bg-primary text-white' :'bg-secondary-50 text-text-secondary hover:bg-secondary-100'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Loading State */}
              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                    <span className="text-text-secondary">Searching tools...</span>
                  </div>
                </div>
              )}

              {/* Search Results */}
              {!isLoading && searchResults.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-12">
                  {searchResults.map((tool) => (
                    <SearchResultCard
                      key={tool.id}
                      tool={tool}
                      searchQuery={searchQuery}
                      onFavoriteToggle={handleFavoriteToggle}
                    />
                  ))}
                </div>
              )}

              {/* No Results */}
              {!isLoading && searchQuery && searchResults.length === 0 && (
                <SearchSuggestions
                  searchQuery={searchQuery}
                  onSuggestionClick={handleSuggestionClick}
                  onSearchAgain={() => setSearchQuery('')}
                />
              )}

              {/* Empty State - No Search Query */}
              {!isLoading && !searchQuery && (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon name="Search" size={32} className="text-text-muted" />
                  </div>
                  <h2 className="text-2xl font-bold text-text-primary mb-3">
                    Search MultiTools Hub
                  </h2>
                  <p className="text-text-secondary mb-8 max-w-md mx-auto">
                    Find the perfect tool for your needs. Search by name, category, or functionality.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {['Image Converter', 'SEO Tools', 'Text Formatter', 'JSON Validator', 'Password Generator'].map((term) => (
                      <button
                        key={term}
                        onClick={() => handleSuggestionClick(term)}
                        className="px-4 py-2 bg-secondary-50 text-text-secondary hover:bg-secondary-100 hover:text-text-primary rounded-full text-sm transition-micro"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Ad Space */}
        <div className="bg-secondary-50 border-t border-border mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-surface border border-border rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Zap" size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                Boost Your Productivity
              </h3>
              <p className="text-text-secondary mb-4">
                Discover premium features and advanced tools to supercharge your workflow.
              </p>
              <Button variant="primary">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;