import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import AuthHeader from './components/AuthHeader';
import AuthFooter from './components/AuthFooter';
import FeatureHighlight from './components/FeatureHighlight';

const AuthenticationScreens = () => {
  const [currentMode, setCurrentMode] = useState('login');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/homepage-tool-discovery-hub');
      return;
    }

    // Get mode from URL params
    const urlParams = new URLSearchParams(location.search);
    const mode = urlParams.get('mode');
    if (mode && ['login', 'register', 'forgot-password'].includes(mode)) {
      setCurrentMode(mode);
    }
  }, [location, navigate]);

  const handleModeChange = (mode) => {
    setCurrentMode(mode);
    const params = new URLSearchParams(location.search);
    params.set('mode', mode);
    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  const renderAuthForm = () => {
    switch (currentMode) {
      case 'register':
        return (
          <RegisterForm 
            onSwitchToLogin={() => handleModeChange('login')}
          />
        );
      case 'forgot-password':
        return (
          <ForgotPasswordForm 
            onBackToLogin={() => handleModeChange('login')}
          />
        );
      default:
        return (
          <LoginForm 
            onSwitchToRegister={() => handleModeChange('register')}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AuthHeader />
      
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Form */}
            <div className="w-full">
              <div className="bg-surface rounded-lg shadow-soft-lg p-8 sm:p-10">
                {renderAuthForm()}
              </div>
            </div>

            {/* Right Column - Features (Hidden on mobile for login/register, shown for forgot password) */}
            <div className={`w-full ${currentMode === 'forgot-password' ? 'block' : 'hidden lg:block'}`}>
              <FeatureHighlight />
              
              {/* Additional promotional content */}
              <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg p-6">
                <div className="text-center">
                  <h2 className="text-xl font-bold text-text-primary mb-3">
                    Ready to Get Started?
                  </h2>
                  <p className="text-text-secondary mb-4">
                    Access 100+ powerful tools designed to make your work easier and more efficient.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-surface rounded-lg p-4">
                      <div className="text-2xl font-bold text-primary mb-1">100+</div>
                      <div className="text-sm text-text-muted">Tools Available</div>
                    </div>
                    <div className="bg-surface rounded-lg p-4">
                      <div className="text-2xl font-bold text-success mb-1">Free</div>
                      <div className="text-sm text-text-muted">Basic Access</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust signals */}
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center space-x-6 text-sm text-text-muted">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>99.9% Uptime</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>SSL Secured</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span>GDPR Compliant</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
};

export default AuthenticationScreens;