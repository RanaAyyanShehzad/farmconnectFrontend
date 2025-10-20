// API Configuration and Error Handling
const API_BASE_URL = process.env.NODE_ENV === 'development' 
  ? "/api"  // Use local proxy in development
  : "https://farm-blush-seven.vercel.app/api";  // Use direct URL in production

// Create a centralized API client with proper error handling
class ApiClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const defaultOptions = {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    };

    const config = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      
      // Handle different response types
      if (!response.ok) {
        let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (parseError) {
          // If response is not JSON, use status text
          console.warn("Could not parse error response as JSON:", parseError);
        }
        
        throw new Error(errorMessage);
      }

      // Check if response has content
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      } else {
        return await response.text();
      }
    } catch (error) {
      // Enhanced error handling for different types of failures
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error("Network error: Unable to connect to server. Please check your internet connection and try again.");
      }
      
      if (error.message.includes('Failed to fetch')) {
        throw new Error("Connection failed: The server is not responding. Please try again later.");
      }
      
      // Re-throw with original message if it's already a meaningful error
      throw error;
    }
  }

  // GET request
  async get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: "GET" });
  }

  // POST request
  async post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // PUT request
  async put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  // DELETE request
  async delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: "DELETE" });
  }
}

// Create API client instances for different roles
export const farmerApi = new ApiClient(`${API_BASE_URL}/farmers`);
export const buyerApi = new ApiClient(`${API_BASE_URL}/buyers`);
export const supplierApi = new ApiClient(`${API_BASE_URL}/suppliers`);
export const productApi = new ApiClient(`${API_BASE_URL}/products`);
export const orderApi = new ApiClient(`${API_BASE_URL}/v1/order`);
export const cartApi = new ApiClient(`${API_BASE_URL}/cart`);
export const wishlistApi = new ApiClient(`${API_BASE_URL}/wishlist`);

// Generic API client
export const api = new ApiClient();

// Utility function to handle API errors consistently
export const handleApiError = (error, defaultMessage = "An error occurred") => {
  console.error("API Error:", error);
  
  if (error.message.includes("Network error") || error.message.includes("Connection failed")) {
    return "Unable to connect to the server. Please check your internet connection.";
  }
  
  if (error.message.includes("401")) {
    return "Authentication failed. Please log in again.";
  }
  
  if (error.message.includes("403")) {
    return "Access denied. You don't have permission to perform this action.";
  }
  
  if (error.message.includes("404")) {
    return "The requested resource was not found.";
  }
  
  if (error.message.includes("500")) {
    return "Server error. Please try again later.";
  }
  
  return error.message || defaultMessage;
};

export default api;
