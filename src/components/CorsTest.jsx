import React, { useState } from 'react';
import { toast } from 'react-toastify';

const CorsTest = () => {
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(false);

  const testCorsConnection = async () => {
    setLoading(true);
    const testResults = {};

    // Test 1: Direct API call (should fail due to CORS)
    try {
      const response = await fetch('https://farm-blush-seven.vercel.app/api/farmers/me', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      testResults.direct = {
        success: response.ok,
        status: response.status,
        message: 'Direct API call succeeded (unexpected)'
      };
    } catch (error) {
      testResults.direct = {
        success: false,
        error: error.message,
        message: 'Direct API call failed (expected due to CORS)'
      };
    }

    // Test 2: Proxy API call (should work)
    try {
      const response = await fetch('/api/farmers/me', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      testResults.proxy = {
        success: response.ok,
        status: response.status,
        message: 'Proxy API call succeeded'
      };
    } catch (error) {
      testResults.proxy = {
        success: false,
        error: error.message,
        message: 'Proxy API call failed'
      };
    }

    // Test 3: Basic API endpoint through proxy
    try {
      const response = await fetch('/api/', {
        method: 'GET',
        credentials: 'include'
      });
      testResults.basic = {
        success: response.ok,
        status: response.status,
        message: 'Basic API endpoint through proxy'
      };
    } catch (error) {
      testResults.basic = {
        success: false,
        error: error.message,
        message: 'Basic API endpoint failed'
      };
    }

    setResults(testResults);
    setLoading(false);

    // Show results
    if (testResults.proxy?.success) {
      toast.success('✅ Proxy is working! CORS issue resolved.');
    } else {
      toast.error('❌ Proxy is not working. Check server configuration.');
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">CORS Connection Test</h2>
      <p className="text-gray-600 mb-6">
        This test will help identify if the CORS issue is resolved by using the Vite proxy.
      </p>
      
      <button
        onClick={testCorsConnection}
        disabled={loading}
        className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Testing CORS...' : 'Test CORS Connection'}
      </button>

      {Object.keys(results).length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Test Results:</h3>
          
          {Object.entries(results).map(([test, result]) => (
            <div key={test} className={`p-4 border rounded-lg ${
              result.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
            }`}>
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
              
              <p className="text-sm text-gray-600 mb-1">{result.message}</p>
              
              {result.status && (
                <p className="text-sm text-gray-500">Status: {result.status}</p>
              )}
              
              {result.error && (
                <p className="text-sm text-red-600">Error: {result.error}</p>
              )}
            </div>
          ))}

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Expected Results:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• <strong>Direct Test:</strong> Should FAIL (CORS blocked)</li>
              <li>• <strong>Proxy Test:</strong> Should PASS (CORS resolved)</li>
              <li>• <strong>Basic Test:</strong> Should PASS (API accessible)</li>
            </ul>
          </div>

          {results.proxy?.success && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">🎉 CORS Issue Resolved!</h4>
              <p className="text-sm text-green-700">
                The proxy is working correctly. Your app should now be able to make API calls without CORS errors.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CorsTest;
