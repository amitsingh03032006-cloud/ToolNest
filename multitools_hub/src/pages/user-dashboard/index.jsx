import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import DashboardHeader from './components/DashboardHeader';
import QuickAccessSection from './components/QuickAccessSection';
import RecentToolsCard from './components/RecentToolsCard';
import FavoriteToolsCard from './components/FavoriteToolsCard';
import UsageAnalyticsCard from './components/UsageAnalyticsCard';
import FileHistoryCard from './components/FileHistoryCard';
import ToolCollectionsCard from './components/ToolCollectionsCard';
import RecommendationsCard from './components/RecommendationsCard';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'overview';

  // Mock user data
  const [user] = useState({
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: null,
    plan: "Free",
    toolsUsed: 47,
    favoriteTools: 12,
    collections: 3,
    joinedDate: "2024-01-15"
  });

  // Mock data states
  const [pinnedTools, setPinnedTools] = useState([
    {
      id: 1,
      name: "PNG to JPG Converter",
      category: "Image Tools",
      icon: "Image",
      path: "/individual-tool-interface?tool=png-to-jpg",
      isPinned: true
    },
    {
      id: 2,
      name: "JSON Formatter",
      category: "Developer Tools",
      icon: "Code",
      path: "/individual-tool-interface?tool=json-formatter",
      isPinned: true
    },
    {
      id: 3,
      name: "Word Counter",
      category: "Text Tools",
      icon: "Type",
      path: "/individual-tool-interface?tool=word-counter",
      isPinned: true
    }
  ]);

  const [recentTools] = useState([
    {
      id: 1,
      name: "Image Resizer",
      category: "Image Tools",
      icon: "Maximize",
      path: "/individual-tool-interface?tool=image-resizer",
      timestamp: new Date(Date.now() - 1800000),
      hasFile: true
    },
    {
      id: 2,
      name: "Base64 Encoder",
      category: "Developer Tools",
      icon: "Code",
      path: "/individual-tool-interface?tool=base64-encoder",
      timestamp: new Date(Date.now() - 3600000),
      hasFile: false
    },
    {
      id: 3,
      name: "QR Code Generator",
      category: "Miscellaneous",
      icon: "QrCode",
      path: "/individual-tool-interface?tool=qr-generator",
      timestamp: new Date(Date.now() - 7200000),
      hasFile: true
    },
    {
      id: 4,
      name: "Color Picker",
      category: "Image Tools",
      icon: "Palette",
      path: "/individual-tool-interface?tool=color-picker",
      timestamp: new Date(Date.now() - 10800000),
      hasFile: false
    },
    {
      id: 5,
      name: "Password Generator",
      category: "Security Tools",
      icon: "Shield",
      path: "/individual-tool-interface?tool=password-generator",
      timestamp: new Date(Date.now() - 14400000),
      hasFile: false
    }
  ]);

  const [favoriteTools, setFavoriteTools] = useState([
    {
      id: 1,
      name: "PNG to JPG Converter",
      category: "Image Tools",
      icon: "Image",
      path: "/individual-tool-interface?tool=png-to-jpg",
      usageCount: 15
    },
    {
      id: 2,
      name: "JSON Formatter",
      category: "Developer Tools",
      icon: "Code",
      path: "/individual-tool-interface?tool=json-formatter",
      usageCount: 12
    },
    {
      id: 3,
      name: "Word Counter",
      category: "Text Tools",
      icon: "Type",
      path: "/individual-tool-interface?tool=word-counter",
      usageCount: 8
    },
    {
      id: 4,
      name: "QR Code Generator",
      category: "Miscellaneous",
      icon: "QrCode",
      path: "/individual-tool-interface?tool=qr-generator",
      usageCount: 6
    },
    {
      id: 5,
      name: "Color Picker",
      category: "Image Tools",
      icon: "Palette",
      path: "/individual-tool-interface?tool=color-picker",
      usageCount: 4
    },
    {
      id: 6,
      name: "Base64 Encoder",
      category: "Developer Tools",
      icon: "Code",
      path: "/individual-tool-interface?tool=base64-encoder",
      usageCount: 3
    }
  ]);

  const [analyticsData] = useState({
    monthlyUsage: [
      { month: 'Jan', uses: 12 },
      { month: 'Feb', uses: 19 },
      { month: 'Mar', uses: 15 },
      { month: 'Apr', uses: 25 },
      { month: 'May', uses: 22 },
      { month: 'Jun', uses: 30 }
    ],
    categoryBreakdown: [
      { name: 'Image Tools', value: 18 },
      { name: 'Developer Tools', value: 15 },
      { name: 'Text Tools', value: 8 },
      { name: 'SEO Tools', value: 4 },
      { name: 'Calculator Tools', value: 2 }
    ],
    totalTimeSaved: 24,
    mostUsedTool: 'PNG Converter'
  });

  const [fileHistory, setFileHistory] = useState([
    {
      id: 1,
      name: "converted_image.jpg",
      type: "image",
      size: 245760,
      toolName: "PNG to JPG Converter",
      timestamp: new Date(Date.now() - 1800000),
      downloadUrl: "#"
    },
    {
      id: 2,
      name: "qr_code.png",
      type: "image",
      size: 12800,
      toolName: "QR Code Generator",
      timestamp: new Date(Date.now() - 7200000),
      downloadUrl: "#"
    },
    {
      id: 3,
      name: "formatted_data.json",
      type: "json",
      size: 5120,
      toolName: "JSON Formatter",
      timestamp: new Date(Date.now() - 14400000),
      downloadUrl: "#"
    },
    {
      id: 4,
      name: "resized_photo.jpg",
      type: "image",
      size: 189440,
      toolName: "Image Resizer",
      timestamp: new Date(Date.now() - 21600000),
      downloadUrl: "#"
    }
  ]);

  const [collections, setCollections] = useState([
    {
      id: 1,
      name: "Image Processing",
      tools: [
        { id: 1, name: "PNG Converter", icon: "Image", path: "/individual-tool-interface?tool=png-converter" },
        { id: 2, name: "Image Resizer", icon: "Maximize", path: "/individual-tool-interface?tool=image-resizer" },
        { id: 3, name: "Color Picker", icon: "Palette", path: "/individual-tool-interface?tool=color-picker" }
      ]
    },
    {
      id: 2,
      name: "Development",
      tools: [
        { id: 4, name: "JSON Formatter", icon: "Code", path: "/individual-tool-interface?tool=json-formatter" },
        { id: 5, name: "Base64 Encoder", icon: "Code", path: "/individual-tool-interface?tool=base64-encoder" }
      ]
    },
    {
      id: 3,
      name: "Quick Tools",
      tools: [
        { id: 6, name: "QR Generator", icon: "QrCode", path: "/individual-tool-interface?tool=qr-generator" },
        { id: 7, name: "Password Generator", icon: "Shield", path: "/individual-tool-interface?tool=password-generator" }
      ]
    }
  ]);

  const [recommendations] = useState([
    {
      id: 1,
      name: "Image Compressor",
      description: "Reduce image file sizes without losing quality",
      category: "Image Tools",
      icon: "Minimize",
      path: "/individual-tool-interface?tool=image-compressor",
      popularity: 85
    },
    {
      id: 2,
      name: "CSS Minifier",
      description: "Minify CSS code to reduce file size",
      category: "Developer Tools",
      icon: "Code",
      path: "/individual-tool-interface?tool=css-minifier",
      popularity: 72
    },
    {
      id: 3,
      name: "Meta Tag Generator",
      description: "Generate SEO-friendly meta tags for your website",
      category: "SEO Tools",
      icon: "Tag",
      path: "/individual-tool-interface?tool=meta-tag-generator",
      popularity: 68
    }
  ]);

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/authentication-screens');
    }
  }, [navigate]);

  // Handlers
  const handlePinTool = (tool) => {
    setPinnedTools(prev => [...prev, { ...tool, isPinned: true }]);
  };

  const handleUnpinTool = (toolId) => {
    setPinnedTools(prev => prev.filter(tool => tool.id !== toolId));
  };

  const handleRemoveFavorite = (toolId) => {
    setFavoriteTools(prev => prev.filter(tool => tool.id !== toolId));
  };

  const handleDownloadFile = (file) => {
    // Mock download functionality
    const link = document.createElement('a');
    link.href = file.downloadUrl;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteFile = (fileId) => {
    setFileHistory(prev => prev.filter(file => file.id !== fileId));
  };

  const handleCreateCollection = (name) => {
    const newCollection = {
      id: Date.now(),
      name,
      tools: []
    };
    setCollections(prev => [...prev, newCollection]);
  };

  const handleDeleteCollection = (collectionId) => {
    setCollections(prev => prev.filter(collection => collection.id !== collectionId));
  };

  const handleAddToFavorites = (tool) => {
    setFavoriteTools(prev => [...prev, { ...tool, usageCount: 0 }]);
  };

  const handleDismissRecommendation = (toolId) => {
    // In a real app, this would update user preferences
    console.log('Dismissed recommendation:', toolId);
  };

  const handleSettingsClick = () => {
    navigate('/user-dashboard?tab=settings');
  };

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader />
      
      <div className="pt-16">
        <DashboardHeader 
          user={user} 
          onSettingsClick={handleSettingsClick}
        />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Quick Access */}
              <QuickAccessSection
                pinnedTools={pinnedTools}
                onPinTool={handlePinTool}
                onUnpinTool={handleUnpinTool}
              />

              {/* Main Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <RecentToolsCard recentTools={recentTools} />
                <FavoriteToolsCard 
                  favoriteTools={favoriteTools}
                  onRemoveFavorite={handleRemoveFavorite}
                />
              </div>

              {/* Analytics */}
              <UsageAnalyticsCard analyticsData={analyticsData} />

              {/* Secondary Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <FileHistoryCard
                  fileHistory={fileHistory}
                  onDownload={handleDownloadFile}
                  onDelete={handleDeleteFile}
                />
                <ToolCollectionsCard
                  collections={collections}
                  onCreateCollection={handleCreateCollection}
                  onDeleteCollection={handleDeleteCollection}
                />
              </div>

              {/* Recommendations */}
              <RecommendationsCard
                recommendations={recommendations}
                onAddToFavorites={handleAddToFavorites}
                onDismiss={handleDismissRecommendation}
              />

              {/* Ad Space */}
              <div className="bg-surface rounded-lg border border-border p-8 text-center">
                <div className="bg-secondary-50 rounded-lg p-8">
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    Upgrade to Pro
                  </h3>
                  <p className="text-text-muted mb-4">
                    Get unlimited access to all tools, priority support, and advanced features
                  </p>
                  <div className="text-2xl font-bold text-primary mb-4">
                    $9.99/month
                  </div>
                  <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-micro">
                    Upgrade Now
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;