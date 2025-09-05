import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';


const CategoryNavigation = ({ isVisible = true, className = '' }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  const categories = [
    {
      name: 'Image Tools',
      path: '/tool-category-listing?category=image',
      icon: 'Image',
      description: 'Convert, resize, and optimize images',
      tools: [
        { name: 'PNG Converter', path: '/individual-tool-interface?tool=png-converter' },
        { name: 'Image Resizer', path: '/individual-tool-interface?tool=image-resizer' },
        { name: 'Image Compressor', path: '/individual-tool-interface?tool=image-compressor' },
        { name: 'Background Remover', path: '/individual-tool-interface?tool=background-remover' },
      ]
    },
    {
      name: 'SEO Tools',
      path: '/tool-category-listing?category=seo',
      icon: 'TrendingUp',
      description: 'Analyze and optimize your website',
      tools: [
        { name: 'Meta Tag Generator', path: '/individual-tool-interface?tool=meta-tag-generator' },
        { name: 'Keyword Analyzer', path: '/individual-tool-interface?tool=keyword-analyzer' },
        { name: 'Sitemap Generator', path: '/individual-tool-interface?tool=sitemap-generator' },
        { name: 'Page Speed Test', path: '/individual-tool-interface?tool=page-speed-test' },
      ]
    },
    {
      name: 'Text Tools',
      path: '/tool-category-listing?category=text',
      icon: 'Type',
      description: 'Format and manipulate text content',
      tools: [
        { name: 'Text Formatter', path: '/individual-tool-interface?tool=text-formatter' },
        { name: 'Word Counter', path: '/individual-tool-interface?tool=word-counter' },
        { name: 'Case Converter', path: '/individual-tool-interface?tool=case-converter' },
        { name: 'Lorem Generator', path: '/individual-tool-interface?tool=lorem-generator' },
      ]
    },
    {
      name: 'Developer Tools',
      path: '/tool-category-listing?category=developer',
      icon: 'Code',
      description: 'Essential tools for developers',
      tools: [
        { name: 'JSON Formatter', path: '/individual-tool-interface?tool=json-formatter' },
        { name: 'Base64 Encoder', path: '/individual-tool-interface?tool=base64-encoder' },
        { name: 'URL Encoder', path: '/individual-tool-interface?tool=url-encoder' },
        { name: 'Hash Generator', path: '/individual-tool-interface?tool=hash-generator' },
      ]
    },
    {
      name: 'Calculator Tools',
      path: '/tool-category-listing?category=calculator',
      icon: 'Calculator',
      description: 'Mathematical and unit calculators',
      tools: [
        { name: 'Unit Converter', path: '/individual-tool-interface?tool=unit-converter' },
        { name: 'Percentage Calculator', path: '/individual-tool-interface?tool=percentage-calculator' },
        { name: 'Age Calculator', path: '/individual-tool-interface?tool=age-calculator' },
        { name: 'BMI Calculator', path: '/individual-tool-interface?tool=bmi-calculator' },
      ]
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
        setActiveCategory(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryHover = (category) => {
    setActiveCategory(category);
    setIsDropdownOpen(true);
  };

  const handleCategoryLeave = () => {
    setTimeout(() => {
      if (!dropdownRef.current?.matches(':hover')) {
        setIsDropdownOpen(false);
        setActiveCategory(null);
      }
    }, 100);
  };

  const isActivePath = (path) => {
    return location.pathname === path || location.search.includes(path.split('?')[1]);
  };

  if (!isVisible) return null;

  return (
    <div className={`relative ${className}`}>
      {/* Desktop Category Navigation */}
      <nav className="hidden lg:flex items-center space-x-1 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 py-3">
            {categories.map((category) => (
              <div
                key={category.name}
                className="relative"
                onMouseEnter={() => handleCategoryHover(category)}
                onMouseLeave={handleCategoryLeave}
              >
                <Link
                  to={category.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-micro hover:bg-secondary-50 ${
                    isActivePath(category.path)
                      ? 'text-primary bg-primary-50' :'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon name={category.icon} size={16} />
                  <span>{category.name}</span>
                  <Icon name="ChevronDown" size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Dropdown */}
        {isDropdownOpen && activeCategory && (
          <div
            ref={dropdownRef}
            className="absolute top-full left-0 right-0 bg-surface border-b border-border shadow-soft-lg z-dropdown animate-slide-down"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => {
              setIsDropdownOpen(false);
              setActiveCategory(null);
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                  <div className="flex items-center space-x-2 mb-3">
                    <Icon name={activeCategory.icon} size={20} className="text-primary" />
                    <h3 className="text-lg font-semibold text-text-primary">
                      {activeCategory.name}
                    </h3>
                  </div>
                  <p className="text-sm text-text-secondary mb-4">
                    {activeCategory.description}
                  </p>
                  <Link
                    to={activeCategory.path}
                    className="inline-flex items-center space-x-1 text-sm font-medium text-primary hover:text-primary-700 transition-micro"
                  >
                    <span>View all tools</span>
                    <Icon name="ArrowRight" size={14} />
                  </Link>
                </div>
                <div className="lg:col-span-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeCategory.tools.map((tool) => (
                      <Link
                        key={tool.name}
                        to={tool.path}
                        className="flex items-center space-x-2 p-3 rounded-md hover:bg-secondary-50 transition-micro group"
                      >
                        <div className="w-8 h-8 bg-primary-50 rounded-md flex items-center justify-center group-hover:bg-primary-100 transition-micro">
                          <Icon name="Tool" size={16} className="text-primary" />
                        </div>
                        <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary">
                          {tool.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Category Navigation */}
      <nav className="lg:hidden bg-surface border-b border-border overflow-x-auto">
        <div className="flex space-x-1 px-4 py-3 min-w-max">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-micro ${
                isActivePath(category.path)
                  ? 'text-primary bg-primary-50 border border-primary-200' :'text-text-secondary bg-secondary-50 hover:text-text-primary hover:bg-secondary-100'
              }`}
            >
              <Icon name={category.icon} size={16} />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default CategoryNavigation;