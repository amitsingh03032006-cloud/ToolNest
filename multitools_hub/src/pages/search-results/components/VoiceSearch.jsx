import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceSearch = ({ onVoiceResult, onError, className = '' }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [confidence, setConfidence] = useState(0);
  const recognitionRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      
      // Configure recognition
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';
      recognitionRef.current.maxAlternatives = 1;

      // Event handlers
      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript('');
        setConfidence(0);
      };

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          const confidence = event.results[i][0].confidence;

          if (event.results[i].isFinal) {
            finalTranscript += transcript;
            setConfidence(confidence);
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript || interimTranscript);

        if (finalTranscript) {
          onVoiceResult(finalTranscript.trim());
          setIsListening(false);
        }
      };

      recognitionRef.current.onerror = (event) => {
        setIsListening(false);
        const errorMessage = getErrorMessage(event.error);
        onError(errorMessage);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [onVoiceResult, onError]);

  const getErrorMessage = (error) => {
    switch (error) {
      case 'no-speech':
        return 'No speech detected. Please try again.';
      case 'audio-capture':
        return 'Microphone not accessible. Please check permissions.';
      case 'not-allowed':
        return 'Microphone access denied. Please enable microphone permissions.';
      case 'network':
        return 'Network error. Please check your connection.';
      default:
        return 'Voice recognition error. Please try again.';
    }
  };

  const startListening = () => {
    if (!isSupported) {
      onError('Voice search is not supported in this browser.');
      return;
    }

    if (isListening) {
      stopListening();
      return;
    }

    try {
      recognitionRef.current.start();
      
      // Auto-stop after 10 seconds
      timeoutRef.current = setTimeout(() => {
        if (isListening) {
          stopListening();
        }
      }, 10000);
    } catch (error) {
      onError('Failed to start voice recognition.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsListening(false);
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className={`relative ${className}`}>
      <Button
        variant={isListening ? "danger" : "ghost"}
        onClick={startListening}
        className={`p-3 rounded-full transition-all ${
          isListening 
            ? 'bg-red-500 text-white shadow-lg animate-pulse' 
            : 'hover:bg-secondary-50'
        }`}
        title={isListening ? 'Stop listening' : 'Start voice search'}
      >
        <Icon 
          name={isListening ? "MicOff" : "Mic"} 
          size={20} 
          className={isListening ? 'text-white' : 'text-text-muted'} 
        />
      </Button>

      {/* Voice Recognition Feedback */}
      {isListening && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-surface border border-border rounded-lg shadow-soft-lg p-4 min-w-64 z-dropdown animate-slide-down">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-text-primary">
                Listening...
              </span>
            </div>
            
            {transcript && (
              <div className="mb-3">
                <div className="text-sm text-text-secondary mb-1">
                  You said:
                </div>
                <div className="text-sm font-medium text-text-primary bg-secondary-50 rounded-md p-2">
                  "{transcript}"
                </div>
                {confidence > 0 && (
                  <div className="text-xs text-text-muted mt-1">
                    Confidence: {Math.round(confidence * 100)}%
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-center space-x-2">
              <Button
                variant="ghost"
                onClick={stopListening}
                className="text-sm"
              >
                Cancel
              </Button>
            </div>
          </div>

          {/* Visual Sound Waves */}
          <div className="flex items-center justify-center space-x-1 mt-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-primary rounded-full animate-pulse"
                style={{
                  height: `${Math.random() * 20 + 10}px`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: '0.5s'
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Instructions Tooltip */}
      {!isListening && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-text-primary text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Click to start voice search
        </div>
      )}
    </div>
  );
};

export default VoiceSearch;