import React, { createContext, useContext, useState, useEffect } from 'react';
import { geolocationService } from '../services/geolocationService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    // Check for stored location
    const storedLocation = geolocationService.getStoredLocation();
    if (storedLocation && geolocationService.isLocationRecent(storedLocation)) {
      setUserLocation(storedLocation);
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password, userType) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userData = {
      id: Date.now(),
      email,
      userType, // 'patient', 'doctor', 'admin'
      name: email.split('@')[0],
      avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=2563eb&color=fff`
    };
    
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return userData;
  };

  const signup = async (userData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser = {
      id: Date.now(),
      ...userData,
      avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=2563eb&color=fff`
    };
    
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    setUserLocation(null);
    localStorage.removeItem('user');
    geolocationService.clearStoredLocation();
  };

  const requestLocationPermission = async () => {
    try {
      const location = await geolocationService.getCurrentLocation();
      setUserLocation(location);
      geolocationService.storeLocation(location);
      return location;
    } catch (error) {
      console.error('Location permission error:', error);
      throw error;
    }
  };

  const updateUserLocation = (location) => {
    setUserLocation(location);
    geolocationService.storeLocation(location);
  };

  const value = {
    user,
    userLocation,
    login,
    signup,
    logout,
    loading,
    requestLocationPermission,
    updateUserLocation
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
