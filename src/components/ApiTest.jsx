import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ApiTest = () => {
  const [testResults, setTestResults] = useState({});
  const [loading, setLoading] = useState(false);

  const testApiConnection = async () => {
    setLoading(true);
    const results = {};

    // Test 1: Basic API endpoint
    try {
      const response = await fetch('https://farm-blush-seven.vercel.app/', {
        method: 'GET',
        mode: 'cors',
        credentials: 'include'
      });
      results.basic = {
        status: response.status,
        ok: response.ok,
        success: response.ok
      };
    } catch (error) {
      results.basic = {
        success: false,
        error: error.message
      };
    }

    // Test 2: API health endpoint
    try {
      const response = await fetch('https://farm-blush-seven.vercel.app/api/health', {
        method: 'GET',
        mode: 'cors',
        credentials: 'include'
      });
      results.health = {
        status: response.status,
        ok: response.ok,
        success: response.ok
      };
    } catch (error) {
      results.health = {
        success: false,
        error: error.message
      };
    }

    // Test 3: Products endpoint
    try {
      const response = await fetch('https://farm-blush-seven.vercel.app/api/products/all', {
        method: 'GET',
        mode: 'cors',
        credentials: 'include'
      });
      results.products = {
        status: response.status,
        ok: response.ok,
        success: response.ok
      };
    } catch (error) {
      results.products = {
        success: false,
        error: error.message
      };
    }

    setTestResults(results);
    setLoading(false);

    // Show toast based on results
    const allSuccess = Object.values(results).every(result => result.success);
    if (allSuccess) {
      toast.success('✅ All API tests passed!');
    } else {
      toast.error('❌ Some API tests failed. Check the results below.');
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">API Connection Test</h2>
      
      <button
        onClick={testApiConnection}
        disabled={loading}
        className="mb-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Testing...' : 'Test API Connection'}
      </button>

      {Object.keys(testResults).length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Test Results:</h3>
          
          {Object.entries(testResults).map(([test, result]) => (
            <div key={test} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium capitalize">{test} Test</span>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  result.success 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {result.success ? '✅ PASS' : '❌ FAIL'}
                </span>
              </div>
              
              {result.status && (
                <p className="text-sm text-gray-600">Status: {result.status}</p>
              )}
              
              {result.error && (
                <p className="text-sm text-red-600">Error: {result.error}</p>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-700 mb-2">Troubleshooting Tips:</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• If all tests fail: Check your internet connection</li>
          <li>• If some tests pass: The API server is working, but some endpoints may have issues</li>
          <li>• If you see CORS errors: The development server needs to be restarted</li>
          <li>• Try refreshing the page and running the test again</li>
        </ul>
      </div>
    </div>
  );
};

export default ApiTest;
