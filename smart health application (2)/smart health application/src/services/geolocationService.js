// Geolocation Service
export const geolocationService = {
  // Get user's current location
  getCurrentLocation: () => {
    return new Promise((resolve, reject) => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
          };
          resolve(location);
        },
        (error) => {
          let errorMessage = 'Unable to retrieve your location.';
          
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied by user.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information is unavailable.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out.';
              break;
            default:
              errorMessage = 'An unknown error occurred while retrieving location.';
              break;
          }
          
          reject(new Error(errorMessage));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  },

  // Calculate distance between two coordinates using Haversine formula
  calculateDistance: (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return Math.round(distance * 10) / 10; // Round to 1 decimal place
  },

  // Get location from browser storage
  getStoredLocation: () => {
    try {
      if (typeof localStorage === 'undefined') return null;
      const stored = localStorage.getItem('userLocation');
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error retrieving stored location:', error);
      return null;
    }
  },

  // Store location in browser storage
  storeLocation: (location) => {
    try {
      if (typeof localStorage === 'undefined') return false;
      localStorage.setItem('userLocation', JSON.stringify(location));
      return true;
    } catch (error) {
      console.error('Error storing location:', error);
      return false;
    }
  },

  // Clear stored location
  clearStoredLocation: () => {
    try {
      if (typeof localStorage === 'undefined') return false;
      localStorage.removeItem('userLocation');
      return true;
    } catch (error) {
      console.error('Error clearing stored location:', error);
      return false;
    }
  },

  // Check if location is recent (within 1 hour)
  isLocationRecent: (location) => {
    if (!location || !location.timestamp) return false;
    const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
    return (Date.now() - location.timestamp) < oneHour;
  }
};
