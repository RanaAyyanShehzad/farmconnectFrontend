import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const NetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOfflineMessage, setShowOfflineMessage] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowOfflineMessage(false);
      toast.success('Connection restored!');
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOfflineMessage(true);
      toast.error('You are offline. Please check your internet connection.');
    };

    // Test API connectivity
    const testApiConnection = async () => {
      try {
        const response = await fetch('https://farm-blush-seven.vercel.app', {
          method: 'GET',
          mode: 'no-cors', // This will always succeed but won't give us response data
        });
        // If we get here, the request was made (even if it failed)
        setIsOnline(true);
        setShowOfflineMessage(false);
      } catch (error) {
        setIsOnline(false);
        setShowOfflineMessage(true);
      }
    };

    // Listen for online/offline events
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Test API connection periodically
    const interval = setInterval(testApiConnection, 30000); // Test every 30 seconds

    // Initial test
    testApiConnection();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, []);

  if (!isOnline || showOfflineMessage) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white p-3 text-center">
        <div className="flex items-center justify-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <span className="font-medium">
            {isOnline ? 'API Connection Failed' : 'You are offline'}
          </span>
          <span className="text-sm">
            {isOnline 
              ? 'Unable to connect to server. Please check your connection and try again.'
              : 'Please check your internet connection and try again.'
            }
          </span>
        </div>
      </div>
    );
  }

  return null;
};

export default NetworkStatus;
