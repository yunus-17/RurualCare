import React, { useState, useEffect, useCallback } from 'react';
import { 
  Phone, 
  MapPin, 
  AlertTriangle,
  Truck,
  Shield,
  Users,
  Star,
  Navigation,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { hospitalsService } from '../services/hospitalsService';
import LocationPermission from '../components/LocationPermission';
import './Emergency.css';

const Emergency = () => {
  const { userLocation: authUserLocation, requestLocationPermission } = useAuth();
  const [nearbyHospitals, setNearbyHospitals] = useState([]);
  const [showLocationPermission, setShowLocationPermission] = useState(false);
  const [isLoadingHospitals, setIsLoadingHospitals] = useState(false);

  const loadNearbyHospitals = useCallback(() => {
    if (authUserLocation) {
      setIsLoadingHospitals(true);
      try {
        const hospitals = hospitalsService.getNearbyHospitals(
          authUserLocation.latitude,
          authUserLocation.longitude,
          50 // 50km radius
        );
        setNearbyHospitals(hospitals.slice(0, 5)); // Show top 5 nearest
      } catch (error) {
        console.error('Error loading nearby hospitals:', error);
        // Fallback to all hospitals if location-based search fails
        setNearbyHospitals(hospitalsService.getAllHospitals().slice(0, 5));
      } finally {
        setIsLoadingHospitals(false);
      }
    } else {
      // Show all hospitals if no location available
      setNearbyHospitals(hospitalsService.getAllHospitals().slice(0, 5));
    }
  }, [authUserLocation]);

  // Load nearby hospitals when component mounts or location changes
  useEffect(() => {
    loadNearbyHospitals();
  }, [loadNearbyHospitals]);

  const handleLocationGranted = (location) => {
    setShowLocationPermission(false);
    loadNearbyHospitals();
  };

  const handleLocationDenied = () => {
    setShowLocationPermission(false);
    // Show all hospitals without location-based filtering
    setNearbyHospitals(hospitalsService.getAllHospitals().slice(0, 5));
  };

  const handleRequestLocation = () => {
    setShowLocationPermission(true);
  };

  const handleRefreshLocation = async () => {
    try {
      await requestLocationPermission();
      loadNearbyHospitals();
    } catch (error) {
      console.error('Error refreshing location:', error);
    }
  };

  const emergencyNumbers = [
    {
      name: 'அவசரகால சேவை',
      number: '108',
      description: 'அம்புலன்ஸ் மற்றும் அவசர சிகிச்சை',
      icon: Truck,
      color: 'red'
    },
    {
      name: 'காவல்துறை',
      number: '100',
      description: 'காவல்துறை அவசர சேவை',
      icon: Shield,
      color: 'blue'
    },
    {
      name: 'தீயணைப்பு சேவை',
      number: '101',
      description: 'தீயணைப்பு மற்றும் மீட்பு சேவை',
      icon: AlertTriangle,
      color: 'orange'
    },
    {
      name: 'மகளிர் உதவி',
      number: '1091',
      description: 'மகளிர் உதவி மற்றும் பாதுகாப்பு',
      icon: Users,
      color: 'purple'
    }
  ];

  const emergencyTips = [
    'அவசரகாலத்தில் அமைதியாக இருங்கள்',
    '108 அழைத்து உங்கள் இருப்பிடத்தை தெளிவாக சொல்லுங்கள்',
    'நோயாளியின் அடிப்படை வாழ்க்கை அறிகுறிகளை சரிபார்க்கவும்',
    'முக்கிய மருந்துகள் மற்றும் மருத்துவ பதிவுகளை தயார் வைக்கவும்',
    'அருகிலுள்ள மருத்துவமனையின் வழியை தெரிந்து வைக்கவும்'
  ];

  const handleCallEmergency = (number) => {
    window.open(`tel:${number}`);
  };

  const handleGetDirections = (hospital) => {
    const address = encodeURIComponent(hospital.address);
    window.open(`https://maps.google.com/?q=${address}`);
  };


  return (
    <div className="emergency-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <span className="tamil-title">அவசர சேவை</span>
          </h1>
          <p className="page-description">
            <span className="tamil-text">அவசரகாலத்தில் உடனடி உதவி பெறுங்கள்</span>
          </p>
        </div>

        {/* Emergency Numbers */}
        <div className="emergency-numbers-section">
          <h2 className="section-title">
            <span className="tamil-title">அவசரகால எண்கள்</span>
          </h2>
          <div className="emergency-numbers-grid">
            {emergencyNumbers.map((emergency, index) => {
              const Icon = emergency.icon;
              return (
                <div key={index} className={`emergency-number-card ${emergency.color}`}>
                  <div className="emergency-icon">
                    <Icon size={32} />
                  </div>
                  <div className="emergency-info">
                    <h3 className="emergency-name">{emergency.name}</h3>
                    <p className="emergency-description">{emergency.description}</p>
                    <div className="emergency-number">{emergency.number}</div>
                  </div>
                  <button
                    className="call-button"
                    onClick={() => handleCallEmergency(emergency.number)}
                  >
                    <Phone size={20} />
                    <span className="tamil-text">அழைக்கவும்</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Emergency Actions */}
        <div className="quick-actions-section">
          <h2 className="section-title">
            <span className="tamil-title">விரைவான செயல்கள்</span>
          </h2>
          <div className="quick-actions-grid">
            <button
              className="quick-action-card primary"
              onClick={() => handleCallEmergency('108')}
            >
              <Truck size={48} />
              <h3 className="tamil-text">108 அழைப்பு</h3>
              <p className="tamil-text">அவசரகால சேவை</p>
            </button>
            
            <button
              className="quick-action-card secondary"
              onClick={handleRequestLocation}
            >
              <MapPin size={48} />
              <h3 className="tamil-text">இருப்பிடம் கண்டறியவும்</h3>
              <p className="tamil-text">உங்கள் இருப்பிடத்தை கண்டறியவும்</p>
            </button>
            
            <button
              className="quick-action-card tertiary"
              onClick={() => window.open('https://maps.google.com/?q=emergency+hospital')}
            >
              <Navigation size={48} />
              <h3 className="tamil-text">மருத்துவமனை வழி</h3>
              <p className="tamil-text">அருகிலுள்ள மருத்துவமனை</p>
            </button>
          </div>
        </div>

        {/* Nearby Hospitals */}
        <div className="hospitals-section">
          <div className="hospitals-header">
            <h2 className="section-title">
              <span className="tamil-title">அருகிலுள்ள மருத்துவமனைகள்</span>
            </h2>
            <div className="hospitals-actions">
              {!authUserLocation && (
                <button
                  className="btn btn-outline btn-sm"
                  onClick={handleRequestLocation}
                >
                  <MapPin size={16} />
                  <span className="tamil-text">இருப்பிடம்</span>
                </button>
              )}
              {authUserLocation && (
                <button
                  className="btn btn-outline btn-sm"
                  onClick={handleRefreshLocation}
                  disabled={isLoadingHospitals}
                >
                  <RefreshCw size={16} className={isLoadingHospitals ? 'spinning' : ''} />
                  <span className="tamil-text">புதுப்பிக்க</span>
                </button>
              )}
            </div>
          </div>
          
          {isLoadingHospitals ? (
            <div className="loading-hospitals">
              <div className="spinner"></div>
              <span className="tamil-text">மருத்துவமனைகளைப் பெறுகிறது...</span>
            </div>
          ) : (
            <div className="hospitals-grid">
              {nearbyHospitals.map((hospital) => (
                <div key={hospital.id} className="hospital-card">
                  <div className="hospital-header">
                    <div className="hospital-info">
                      <h3 className="hospital-name tamil-text">{hospital.tamilName}</h3>
                      <div className="hospital-rating">
                        <Star size={16} />
                        <span>{hospital.rating}</span>
                      </div>
                    </div>
                    <div className="hospital-distance">
                      <MapPin size={16} />
                      <span>{hospital.distance} km</span>
                    </div>
                  </div>
                  
                  <div className="hospital-details">
                    <div className="hospital-address">
                      <MapPin size={16} />
                      <span className="tamil-text">{hospital.tamilAddress}</span>
                    </div>
                    
                    <div className="hospital-phone">
                      <Phone size={16} />
                      <span>{hospital.phone}</span>
                    </div>
                    
                    <div className="hospital-specialties">
                      <h4 className="tamil-text">சிறப்புகள்:</h4>
                      <div className="specialties-list">
                        {hospital.specialties.map((specialty, index) => (
                          <span key={index} className="specialty-tag tamil-text">
                            {specialty.tamil}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="hospital-actions">
                    <button
                      className="action-button call"
                      onClick={() => handleCallEmergency(hospital.phone)}
                    >
                      <Phone size={16} />
                      <span className="tamil-text">அழைக்கவும்</span>
                    </button>
                    <button
                      className="action-button directions"
                      onClick={() => handleGetDirections(hospital)}
                    >
                      <Navigation size={16} />
                      <span className="tamil-text">வழி</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Emergency Tips */}
        <div className="emergency-tips-section">
          <h2 className="section-title">
            <span className="tamil-title">அவசரகால குறிப்புகள்</span>
          </h2>
          <div className="tips-grid">
            {emergencyTips.map((tip, index) => (
              <div key={index} className="tip-card">
                <div className="tip-number">{index + 1}</div>
                <p className="tamil-text">{tip}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
      
      {/* Location Permission Modal */}
      {showLocationPermission && (
        <LocationPermission
          onLocationGranted={handleLocationGranted}
          onLocationDenied={handleLocationDenied}
          showSkip={true}
        />
      )}
    </div>
  );
};

export default Emergency;
