# FarmConnect - Troubleshooting Guide

## "Failed to Fetch" Error Solutions

### 1. **Network Connection Issues**

**Problem**: "Failed to fetch" error when making API calls
**Solutions**:
- Check your internet connection
- Verify the API server is running and accessible
- Try accessing the API directly in browser: `https://farm-blush-seven.vercel.app`

### 2. **CORS (Cross-Origin Resource Sharing) Issues**

**Problem**: Browser blocks requests due to CORS policy
**Solutions**:
- The Vite configuration now includes CORS handling
- Restart your development server after changes
- Check browser console for CORS errors

### 3. **API Endpoint Issues**

**Problem**: Inconsistent API endpoints
**Solutions**:
- All API calls now use the centralized API client
- Base URL: `https://farm-blush-seven.vercel.app/api`
- Check if the API server is responding

### 4. **Authentication Issues**

**Problem**: 401/403 errors during API calls
**Solutions**:
- Clear browser cookies and localStorage
- Re-login to get fresh authentication tokens
- Check if user session has expired

### 5. **Development Server Issues**

**Problem**: Development server not properly configured
**Solutions**:
```bash
# Stop the current server
# Then restart with:
npm run dev
```

### 6. **Browser-Specific Issues**

**Problem**: Some browsers block certain requests
**Solutions**:
- Try different browsers (Chrome, Firefox, Safari)
- Disable browser extensions temporarily
- Check browser security settings

### 7. **Firewall/Proxy Issues**

**Problem**: Corporate firewall or proxy blocking requests
**Solutions**:
- Check if you're behind a corporate firewall
- Try using a different network (mobile hotspot)
- Configure proxy settings if needed

## Quick Fixes

### 1. **Restart Everything**
```bash
# Stop the development server (Ctrl+C)
# Then restart:
npm run dev
```

### 2. **Clear Browser Data**
- Clear cookies and localStorage
- Hard refresh (Ctrl+Shift+R)
- Try incognito/private mode

### 3. **Check Network Status**
- The app now shows network status at the top
- Red banner indicates connection issues
- Green means connection is working

### 4. **API Health Check**
Open browser console and run:
```javascript
fetch('https://farm-blush-seven.vercel.app/api/health')
  .then(response => console.log('API is working:', response))
  .catch(error => console.log('API error:', error));
```

## Common Error Messages and Solutions

| Error Message | Solution |
|---------------|----------|
| "Failed to fetch" | Check internet connection, restart dev server |
| "Network error" | Verify API server is running |
| "CORS error" | Check Vite configuration, restart server |
| "401 Unauthorized" | Clear cookies, re-login |
| "404 Not Found" | Check API endpoint URLs |
| "500 Server Error" | Check server logs, try again later |

## Development Environment Setup

### 1. **Environment Variables**
Create `.env` file in project root:
```env
VITE_API_BASE_URL=https://farm-blush-seven.vercel.app/api
VITE_DEV_MODE=true
```

### 2. **Vite Configuration**
The `vite.config.js` now includes:
- CORS handling
- API proxy for development
- Proper error handling

### 3. **API Client**
The new `src/utils/api.js` provides:
- Centralized API calls
- Better error handling
- Consistent request/response handling

## Testing API Connectivity

### 1. **Browser Console Test**
```javascript
// Test basic connectivity
fetch('https://farm-blush-seven.vercel.app/api/health')
  .then(response => console.log('✅ API is accessible'))
  .catch(error => console.log('❌ API error:', error));
```

### 2. **Network Tab**
- Open browser DevTools
- Go to Network tab
- Try making a request
- Check if the request appears and what status it returns

### 3. **Command Line Test**
```bash
# Test API with curl
curl -I https://farm-blush-seven.vercel.app/api/health
```

## Still Having Issues?

1. **Check the browser console** for specific error messages
2. **Check the Network tab** in DevTools to see failed requests
3. **Try a different browser** to rule out browser-specific issues
4. **Check your internet connection** and try a different network
5. **Restart your development server** completely
6. **Clear all browser data** and try again

## Contact Support

If none of these solutions work:
1. Check the browser console for specific error messages
2. Take a screenshot of the error
3. Note which browser and operating system you're using
4. Check if the issue happens on all pages or specific ones
