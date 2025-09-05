import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ToolInstructions = ({ tool }) => {
  const [activeSection, setActiveSection] = useState('instructions');

  const sections = [
    {
      id: 'instructions',
      title: 'How to Use',
      icon: 'BookOpen'
    },
    {
      id: 'examples',
      title: 'Examples',
      icon: 'Lightbulb'
    },
    {
      id: 'tips',
      title: 'Tips & Tricks',
      icon: 'Zap'
    }
  ];

  const getInstructions = (toolId) => {
    const instructionsMap = {
      'word-counter': [
        'Paste or type your text in the input area',
        'The tool will automatically count words, characters, and paragraphs',
        'Results update in real-time as you type',
        'Use the copy button to save results'
      ],
      'case-converter': [
        'Enter the text you want to convert',
        'Click Process to see all case variations',
        'Choose from uppercase, lowercase, title case, and more',
        'Copy the desired format to your clipboard'
      ],
      'png-converter': [
        'Click "Choose File" or drag and drop your image',
        'Supported formats: JPG, GIF, WebP, BMP',
        'Click "Convert to PNG" to start processing',
        'Download your converted PNG file'
      ],
      'bmi-calculator': [
        'Enter your height in centimeters',
        'Enter your weight in kilograms (separated by comma)',
        'Click Calculate to get your BMI',
        'View your BMI category and health recommendations'
      ]
    };
    
    return instructionsMap[toolId] || [
      'Enter your input in the designated field',
      'Configure any available options',
      'Click the process button to run the tool',
      'View and download your results'
    ];
  };

  const getExamples = (toolId) => {
    const examplesMap = {
      'word-counter': [
        {
          title: 'Blog Post Analysis',
          description: 'Analyze a 500-word blog post to ensure it meets content requirements',
          input: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...'
        },
        {
          title: 'Social Media Post',
          description: 'Check character count for Twitter posts (280 character limit)',
          input: 'Just discovered this amazing tool for counting words and characters!'
        }
      ],
      'case-converter': [
        {
          title: 'Title Formatting',
          description: 'Convert article titles to proper title case',
          input: 'the ultimate guide to web development'
        },
        {
          title: 'Code Variables',
          description: 'Convert text to different programming conventions',
          input: 'user profile settings'
        }
      ],
      'png-converter': [
        {
          title: 'Logo Conversion',
          description: 'Convert company logo from JPG to PNG for transparency',
          input: 'company-logo.jpg → company-logo.png'
        },
        {
          title: 'Web Graphics',
          description: 'Convert images for web use with transparent backgrounds',
          input: 'product-image.gif → product-image.png'
        }
      ]
    };
    
    return examplesMap[toolId] || [
      {
        title: 'Basic Usage',
        description: 'Standard use case for this tool',
        input: 'Sample input data'
      }
    ];
  };

  const getTips = (toolId) => {
    const tipsMap = {
      'word-counter': [
        'Use this tool to optimize content for SEO (aim for 300+ words)',
        'Check readability by analyzing sentence length',
        'Perfect for meeting assignment word requirements',
        'Great for social media character limits'
      ],
      'case-converter': [
        'Title case is perfect for headings and titles',
        'Use UPPERCASE for emphasis in social media',
        'Sentence case works best for body text',
        'camelCase is ideal for programming variables'
      ],
      'png-converter': [
        'PNG is best for images with transparency',
        'Use PNG for logos and graphics with sharp edges',
        'JPG is better for photographs (smaller file size)',
        'Always keep original files as backup'
      ],
      'bmi-calculator': [
        'BMI is a screening tool, not a diagnostic tool',
        'Results may vary for athletes with high muscle mass',
        'Consult healthcare providers for personalized advice',
        'Track changes over time for better insights'
      ]
    };
    
    return tipsMap[toolId] || [
      'Save frequently used inputs for quick access',
      'Double-check your input format for best results',
      'Use this tool regularly to improve efficiency',
      'Share useful results with your team'
    ];
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'instructions':
        return (
          <div className="space-y-4">
            <ol className="space-y-3">
              {getInstructions(tool.id).map((instruction, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-medium text-white">{index + 1}</span>
                  </div>
                  <span className="text-text-secondary">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        );

      case 'examples':
        return (
          <div className="space-y-6">
            {getExamples(tool.id).map((example, index) => (
              <div key={index} className="bg-secondary-50 rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-2">{example.title}</h4>
                <p className="text-sm text-text-secondary mb-3">{example.description}</p>
                <div className="bg-surface rounded border p-3">
                  <code className="text-sm text-text-primary font-mono">{example.input}</code>
                </div>
              </div>
            ))}
          </div>
        );

      case 'tips':
        return (
          <div className="space-y-3">
            {getTips(tool.id).map((tip, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Icon name="CheckCircle" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <span className="text-text-secondary">{tip}</span>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-micro ${
                  activeSection === section.id
                    ? 'bg-primary text-white' :'bg-secondary-50 text-text-secondary hover:bg-secondary-100 hover:text-text-primary'
                }`}
              >
                <Icon name={section.icon} size={16} />
                <span>{section.title}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="bg-card rounded-lg border border-border p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolInstructions;