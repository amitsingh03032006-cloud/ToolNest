import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileHistoryCard = ({ fileHistory, onDownload, onDelete }) => {
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getFileIcon = (type) => {
    const iconMap = {
      'image': 'Image',
      'pdf': 'FileText',
      'zip': 'Archive',
      'json': 'Code',
      'csv': 'Table',
      'txt': 'FileText',
      'default': 'File'
    };
    return iconMap[type] || iconMap.default;
  };

  const getDaysRemaining = (timestamp) => {
    const expiryDate = new Date(timestamp);
    expiryDate.setDate(expiryDate.getDate() + 30);
    const now = new Date();
    const diff = expiryDate - now;
    const days = Math.ceil(diff / 86400000);
    return Math.max(0, days);
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">File History</h2>
        <div className="text-sm text-text-muted">
          Files expire after 30 days
        </div>
      </div>
      
      {fileHistory.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="FolderOpen" size={24} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No File History</h3>
          <p className="text-text-muted mb-4">
            Files from tools that process uploads will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {fileHistory.slice(0, 8).map((file) => {
            const daysRemaining = getDaysRemaining(file.timestamp);
            const isExpiring = daysRemaining <= 3;
            
            return (
              <div key={file.id} className="flex items-center space-x-3 p-3 hover:bg-secondary-50 rounded-lg transition-micro group">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Icon name={getFileIcon(file.type)} size={20} className="text-primary" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary truncate">
                    {file.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-text-muted">
                    <span>{file.toolName}</span>
                    <span>•</span>
                    <span>{formatFileSize(file.size)}</span>
                    <span>•</span>
                    <span>{formatTimeAgo(file.timestamp)}</span>
                  </div>
                  {isExpiring && (
                    <div className="flex items-center space-x-1 mt-1">
                      <Icon name="AlertTriangle" size={12} className="text-warning" />
                      <span className="text-xs text-warning">
                        Expires in {daysRemaining} day{daysRemaining !== 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    onClick={() => onDownload(file)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2"
                    title="Download file"
                  >
                    <Icon name="Download" size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => onDelete(file.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-error hover:text-error-700"
                    title="Delete file"
                  >
                    <Icon name="Trash2" size={16} />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FileHistoryCard;