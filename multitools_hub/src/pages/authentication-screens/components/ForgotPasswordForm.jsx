import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ForgotPasswordForm = ({ onBackToLogin }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Email is required');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsEmailSent(true);
    } catch (error) {
      setError('Failed to send reset email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Show success message or update UI
    } catch (error) {
      setError('Failed to resend email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isEmailSent) {
    return (
      <div className="w-full max-w-md mx-auto text-center">
        <div className="w-16 h-16 bg-success-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="Mail" size={24} className="text-success" />
        </div>
        
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Check Your Email
        </h1>
        
        <p className="text-text-secondary mb-6">
          We've sent a password reset link to{' '}
          <span className="font-medium text-text-primary">{email}</span>
        </p>

        <div className="bg-secondary-50 rounded-lg p-4 mb-6">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-secondary-600 flex-shrink-0 mt-0.5" />
            <div className="text-left">
              <p className="text-sm text-text-secondary mb-2">
                Didn't receive the email? Check your spam folder or try these steps:
              </p>
              <ul className="text-xs text-text-muted space-y-1">
                <li>• Wait a few minutes for the email to arrive</li>
                <li>• Check your spam/junk folder</li>
                <li>• Make sure {email} is correct</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleResendEmail}
            disabled={isLoading}
            loading={isLoading}
            className="w-full"
          >
            {isLoading ? 'Resending...' : 'Resend Email'}
          </Button>
          
          <Button
            type="button"
            variant="ghost"
            onClick={onBackToLogin}
            className="w-full"
          >
            Back to Sign In
          </Button>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-xs text-text-muted">
            Still having trouble? Contact our support team for assistance.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="KeyRound" size={24} className="text-primary" />
        </div>
        
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Forgot Password?
        </h1>
        
        <p className="text-text-secondary">
          No worries! Enter your email address and we'll send you a reset link.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-error-50 border border-error-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-error flex-shrink-0" />
            <p className="text-sm text-error">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
            Email Address
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            className={`w-full ${error ? 'border-error focus:ring-error' : ''}`}
            disabled={isLoading}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isLoading}
          loading={isLoading}
        >
          {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={onBackToLogin}
          className="inline-flex items-center space-x-1 text-sm text-primary hover:text-primary-700 transition-micro"
        >
          <Icon name="ArrowLeft" size={16} />
          <span>Back to Sign In</span>
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-border">
        <div className="bg-secondary-50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={16} className="text-secondary-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-1">
                Security Notice
              </h3>
              <p className="text-xs text-text-secondary">
                For your security, password reset links expire after 1 hour. 
                If you don't receive an email, please check your spam folder.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;