import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ToolInterface = ({ tool }) => {
  const [inputValue, setInputValue] = useState('');
  const [outputValue, setOutputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleProcess = async () => {
    setIsProcessing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock processing based on tool type
    if (tool.category === 'text') {
      setOutputValue(processTextTool(inputValue, tool.id));
    } else if (tool.category === 'calculator') {
      setOutputValue(processCalculatorTool(inputValue, tool.id));
    } else if (tool.category === 'image') {
      setOutputValue('Image processed successfully!');
    }
    
    setIsProcessing(false);
  };

  const processTextTool = (input, toolId) => {
    switch (toolId) {
      case 'word-counter':
        const words = input.trim().split(/\s+/).filter(word => word.length > 0);
        const chars = input.length;
        const charsNoSpaces = input.replace(/\s/g, '').length;
        return `Words: ${words.length}\nCharacters: ${chars}\nCharacters (no spaces): ${charsNoSpaces}`;
      case 'case-converter':
        return `Uppercase: ${input.toUpperCase()}\nLowercase: ${input.toLowerCase()}\nTitle Case: ${input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase())}`;
      case 'url-encoder':
        return `Encoded: ${encodeURIComponent(input)}\nDecoded: ${decodeURIComponent(input)}`;
      default:
        return `Processed: ${input}`;
    }
  };

  const processCalculatorTool = (input, toolId) => {
    const num = parseFloat(input);
    switch (toolId) {
      case 'percentage-calculator':
        return `10% of ${num}: ${(num * 0.1).toFixed(2)}\n25% of ${num}: ${(num * 0.25).toFixed(2)}\n50% of ${num}: ${(num * 0.5).toFixed(2)}`;
      case 'bmi-calculator':
        // Assuming input format: height,weight
        const [height, weight] = input.split(',').map(n => parseFloat(n.trim()));
        if (height && weight) {
          const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
          return `BMI: ${bmi}\nCategory: ${getBMICategory(bmi)}`;
        }
        return 'Please enter height (cm) and weight (kg) separated by comma';
      default:
        return `Result: ${num * 2}`;
    }
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  const handleFileUpload = (files) => {
    const file = files[0];
    if (file) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setInputValue(e.target.result);
      };
      if (file.type.startsWith('text/')) {
        reader.readAsText(file);
      } else {
        reader.readAsDataURL(file);
      }
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(outputValue);
      // Show success message (you could add a toast notification here)
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadResult = () => {
    const element = document.createElement('a');
    const file = new Blob([outputValue], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${tool.name.toLowerCase().replace(/\s+/g, '-')}-result.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const renderToolInterface = () => {
    switch (tool.category) {
      case 'image':
        return (
          <div className="space-y-6">
            {/* File Upload Area */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? 'border-primary bg-primary-50' :'border-border hover:border-primary hover:bg-primary-50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Icon name="Upload" size={48} className="text-text-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">
                Drop your image here or click to browse
              </h3>
              <p className="text-text-muted mb-4">
                Supports JPG, PNG, GIF, WebP files up to 10MB
              </p>
              <Button
                variant="primary"
                onClick={() => fileInputRef.current?.click()}
                iconName="Upload"
                iconPosition="left"
              >
                Choose File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
            </div>

            {uploadedFile && (
              <div className="bg-secondary-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Icon name="Image" size={20} className="text-primary" />
                  <div>
                    <div className="text-sm font-medium text-text-primary">
                      {uploadedFile.name}
                    </div>
                    <div className="text-xs text-text-muted">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'text':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Input Text
              </label>
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={`Enter text to ${tool.name.toLowerCase()}...`}
                className="w-full h-40 px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>
          </div>
        );

      case 'calculator':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                {tool.id === 'bmi-calculator' ? 'Height (cm), Weight (kg)' : 'Enter Value'}
              </label>
              <Input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  tool.id === 'bmi-calculator' ?'170, 70' :'Enter number...'
                }
                className="w-full"
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Input
              </label>
              <Input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter your input..."
                className="w-full"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-4">
                Input
              </h2>
              {renderToolInterface()}
              
              <div className="mt-6">
                <Button
                  variant="primary"
                  onClick={handleProcess}
                  loading={isProcessing}
                  disabled={!inputValue && !uploadedFile}
                  className="w-full"
                  iconName={isProcessing ? "Loader2" : "Play"}
                  iconPosition="left"
                >
                  {isProcessing ? 'Processing...' : `${tool.actionLabel || 'Process'}`}
                </Button>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-text-primary">
                  Output
                </h2>
                {outputValue && (
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      onClick={copyToClipboard}
                      iconName="Copy"
                      className="text-sm"
                    >
                      Copy
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={downloadResult}
                      iconName="Download"
                      className="text-sm"
                    >
                      Download
                    </Button>
                  </div>
                )}
              </div>

              {outputValue ? (
                <div className="bg-secondary-50 rounded-lg p-4">
                  <pre className="text-sm text-text-primary whitespace-pre-wrap font-mono">
                    {outputValue}
                  </pre>
                </div>
              ) : (
                <div className="bg-secondary-50 rounded-lg p-8 text-center">
                  <Icon name="FileText" size={48} className="text-text-muted mx-auto mb-4" />
                  <p className="text-text-muted">
                    Results will appear here after processing
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolInterface;