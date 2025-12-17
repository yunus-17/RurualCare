import React, { useState } from 'react';
import { MapPin, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './LocationPermission.css';

const LocationPermission = ({ onLocationGranted, onLocationDenied, showSkip = true }) => {
  const [isRequesting, setIsRequesting] = useState(false);
  const [error, setError] = useState(null);
  const { requestLocationPermission } = useAuth();

  const handleRequestLocation = async () => {
    setIsRequesting(true);
    setError(null);

    try {
      const location = await requestLocationPermission();
      onLocationGranted && onLocationGranted(location);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsRequesting(false);
    }
  };

  const handleSkip = () => {
    onLocationDenied && onLocationDenied();
  };

  return (
    <div className="location-permission-modal">
      <div className="location-permission-content">
        <div className="location-permission-header">
          <div className="location-icon">
            <MapPin size={48} />
          </div>
          <h3 className="location-title tamil-text">
            உங்கள் இருப்பிடத்தை அனுமதிக்கவும்
          </h3>
          <p className="location-subtitle tamil-text">
            அருகிலுள்ள மருத்துவமனைகளைக் காட்ட, உங்கள் இருப்பிடத்தை அனுமதிக்கவும்
          </p>
        </div>

        <div className="location-benefits">
          <div className="benefit-item">
            <CheckCircle size={20} className="benefit-icon" />
            <span className="tamil-text">அருகிலுள்ள மருத்துவமனைகளைக் காட்ட</span>
          </div>
          <div className="benefit-item">
            <CheckCircle size={20} className="benefit-icon" />
            <span className="tamil-text">விரைவான அவசர சேவை</span>
          </div>
          <div className="benefit-item">
            <CheckCircle size={20} className="benefit-icon" />
            <span className="tamil-text">துல்லியமான தூர கணக்கீடு</span>
          </div>
        </div>

        {error && (
          <div className="location-error">
            <AlertCircle size={20} />
            <span className="tamil-text">{error}</span>
          </div>
        )}

        <div className="location-actions">
          <button
            className="btn btn-primary btn-lg"
            onClick={handleRequestLocation}
            disabled={isRequesting}
          >
            {isRequesting ? (
              <>
                <div className="spinner"></div>
                <span className="tamil-text">பெறுகிறது...</span>
              </>
            ) : (
              <>
                <MapPin size={20} />
                <span className="tamil-text">இருப்பிடத்தை அனுமதி</span>
              </>
            )}
          </button>

          {showSkip && (
            <button
              className="btn btn-outline btn-lg"
              onClick={handleSkip}
              disabled={isRequesting}
            >
              <X size={20} />
              <span className="tamil-text">தவிர்க்கவும்</span>
            </button>
          )}
        </div>

        <div className="location-privacy">
          <p className="privacy-text tamil-text">
            உங்கள் இருப்பிடம் பாதுகாப்பாக சேமிக்கப்படுகிறது மற்றும் மருத்துவ சேவைகளுக்கு மட்டுமே பயன்படுத்தப்படுகிறது.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationPermission;
