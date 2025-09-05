import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ToolCollectionsCard = ({ collections, onCreateCollection, onDeleteCollection, onAddToCollection }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');

  const handleCreateCollection = () => {
    if (newCollectionName.trim()) {
      onCreateCollection(newCollectionName.trim());
      setNewCollectionName('');
      setIsCreating(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCreateCollection();
    } else if (e.key === 'Escape') {
      setIsCreating(false);
      setNewCollectionName('');
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Tool Collections</h2>
        <Button
          variant="ghost"
          onClick={() => setIsCreating(true)}
          iconName="Plus"
          iconPosition="left"
        >
          New Collection
        </Button>
      </div>

      {/* Create Collection Form */}
      {isCreating && (
        <div className="mb-4 p-4 bg-secondary-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Input
              type="text"
              placeholder="Collection name..."
              value={newCollectionName}
              onChange={(e) => setNewCollectionName(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1"
              autoFocus
            />
            <Button
              variant="primary"
              onClick={handleCreateCollection}
              disabled={!newCollectionName.trim()}
            >
              Create
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setIsCreating(false);
                setNewCollectionName('');
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
      
      {collections.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="FolderPlus" size={24} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No Collections</h3>
          <p className="text-text-muted mb-4">
            Create collections to organize your favorite tools
          </p>
          <Button
            variant="primary"
            onClick={() => setIsCreating(true)}
            iconName="Plus"
            iconPosition="left"
          >
            Create Collection
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {collections.map((collection) => (
            <div key={collection.id} className="group relative">
              <div className="p-4 bg-secondary-50 hover:bg-secondary-100 rounded-lg transition-micro">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                    <Icon name="Folder" size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-text-primary truncate">
                      {collection.name}
                    </h3>
                    <p className="text-sm text-text-muted">
                      {collection.tools.length} tool{collection.tools.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                
                {/* Tool Preview */}
                {collection.tools.length > 0 && (
                  <div className="space-y-2">
                    {collection.tools.slice(0, 3).map((tool) => (
                      <Link
                        key={tool.id}
                        to={tool.path}
                        className="flex items-center space-x-2 text-sm text-text-secondary hover:text-text-primary transition-micro"
                      >
                        <Icon name={tool.icon} size={14} />
                        <span className="truncate">{tool.name}</span>
                      </Link>
                    ))}
                    {collection.tools.length > 3 && (
                      <div className="text-xs text-text-muted">
                        +{collection.tools.length - 3} more tools
                      </div>
                    )}
                  </div>
                )}
                
                {collection.tools.length === 0 && (
                  <div className="text-sm text-text-muted italic">
                    No tools in this collection
                  </div>
                )}
              </div>
              
              <Button
                variant="ghost"
                onClick={() => onDeleteCollection(collection.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-error hover:text-error-700"
                title="Delete collection"
              >
                <Icon name="Trash2" size={16} />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ToolCollectionsCard;