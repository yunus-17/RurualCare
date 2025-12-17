import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  AlertTriangle,
  Heart,
  Truck,
  Shield,
  Users,
  Star,
  Navigation
} from 'lucide-react';
import './Emergency.css';

const Emergency = () => {
  const [nearbyHospitals, setNearbyHospitals] = useState([
    {
      id: 1,
      name: 'அப்போல்லோ மருத்துவமனை',
      address: '21, கிரோட் ரோடு, சென்னை - 600006',
      phone: '044-2829 3333',
      distance: '2.5 km',
      rating: 4.8,
      emergency: true,
      specialties: ['இதயவியல்', 'நரம்பியல்', 'அவசர சிகிச்சை']
    },
    {
      id: 2,
      name: 'ஃபோர்டிஸ் மருத்துவமனை',
      address: 'சென்னை - 600035',
      phone: '044-4200 7000',
      distance: '3.2 km',
      rating: 4.6,
      emergency: true,
      specialties: ['எலும்பியல்', 'குழந்தை மருத்துவம்', 'அவசர சிகிச்சை']
    },
    {
      id: 3,
      name: 'சர்வதேச மருத்துவமனை',
      address: 'சென்னை - 600020',
      phone: '044-4227 7000',
      distance: '4.1 km',
      rating: 4.5,
      emergency: true,
      specialties: ['மகளிர் மருத்துவம்', 'கண் மருத்துவம்', 'அவசர சிகிச்சை']
    }
  ]);

  const emergencyNumbers = [
    {
      name: 'அவசரகால சேவை',
      number: '108',
      description: 'அம்புலன்ஸ் மற்றும் அவசர சிகிச்சை',
      icon: Truck,
      color: 'red'
    },
    {
      name: 'போலீஸ்',
      number: '100',
      description: 'அவசரகால போலீஸ் சேவை',
      icon: Shield,
      color: 'blue'
    },
    {
      name: 'தீயணைப்பு',
      number: '101',
      description: 'தீயணைப்பு சேவை',
      icon: AlertTriangle,
      color: 'orange'
    }
  ];

  const emergencyTips = [
    {
      id: 1,
      title: 'அவசரகாலத்தில் அமைதியாக',
      description: 'அவசரகாலத்தில் அமைதியாக இருந்து, நிலைமையை மதிப்பிடுங்கள்',
      icon: Shield
    },
    {
      id: 2,
      title: '108 அழைத்து உங்கள்',
      description: '108 அழைத்து உங்கள் இருப்பிடத்தை தெளிவாக சொல்லுங்கள்',
      icon: Phone
    },
    {
      id: 3,
      title: 'நோயாளியின் அடிப்படை',
      description: 'நோயாளியின் அடிப்படை உயிர்ச்சத்துகளை சரிபார்க்கவும்',
      icon: Heart
    }
  ];

  const handleCallEmergency = (number) => {
    window.open(`tel:${number}`);
  };

  const handleGetDirections = (hospital) => {
    const address = encodeURIComponent(hospital.address);
    window.open(`https://maps.google.com/?q=${address}`);
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('Location:', position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  return (
    <div className="emergency-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <span className="tamil-title">அவசரகால சேவைகள்</span>
            <span className="page-title-en">Emergency Services</span>
          </h1>
          <p className="page-description">
            <span className="tamil-text">
              அவசரகாலத்தில் உங்களுக்கு உதவும் மருத்துவ சேவைகள்
            </span>
            <span className="page-description-en">
              Medical services to help you in emergencies
            </span>
          </p>
        </div>

        {/* Emergency Numbers */}
        <div className="emergency-numbers-section">
          <h2 className="section-title">
            <span className="tamil-title">அவசரகால தொடர்பு எண்கள்</span>
          </h2>
          <div className="emergency-numbers-grid">
            {emergencyNumbers.map((emergency) => {
              const Icon = emergency.icon;
              return (
                <div key={emergency.number} className={`emergency-number-card ${emergency.color}`}>
                  <div className="emergency-icon">
                    <Icon size={32} />
                  </div>
                  <div className="emergency-info">
                    <h3 className="emergency-name tamil-text">{emergency.name}</h3>
                    <div className="emergency-number">{emergency.number}</div>
                    <p className="emergency-description tamil-text">{emergency.description}</p>
                  </div>
                  <button
                    className="emergency-call-btn"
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

        {/* Quick Actions */}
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
              onClick={handleGetLocation}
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
              <h3 className="tamil-text">அருகிலுள்ள மருத்துவமனை</h3>
              <p className="tamil-text">அருகிலுள்ள மருத்துவமனை</p>
            </button>
          </div>
        </div>

        {/* Nearby Hospitals */}
        <div className="hospitals-section">
          <h2 className="section-title">
            <span className="tamil-title">அருகிலுள்ள மருத்துவமனைகள்</span>
          </h2>
          <div className="hospitals-grid">
            {nearbyHospitals.map((hospital) => (
              <div key={hospital.id} className="hospital-card">
                <div className="hospital-header">
                  <div className="hospital-info">
                    <h3 className="hospital-name">{hospital.name}</h3>
                    <div className="hospital-rating">
                      <Star size={16} />
                      <span>{hospital.rating}</span>
                    </div>
                  </div>
                  <div className="hospital-distance">
                    <MapPin size={16} />
                    <span>{hospital.distance}</span>
                  </div>
                </div>
                
                <div className="hospital-details">
                  <div className="hospital-address">
                    <MapPin size={16} />
                    <span>{hospital.address}</span>
                  </div>
                  
                  <div className="hospital-phone">
                    <Phone size={16} />
                    <span>{hospital.phone}</span>
                  </div>
                  
                  <div className="hospital-specialties">
                    <h4 className="tamil-text">சிறப்புகள்:</h4>
                    <div className="specialties-list">
                      {hospital.specialties.map((specialty, index) => (
                        <span key={index} className="specialty-tag">
                          {specialty}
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
        </div>

        {/* Emergency Tips */}
        <div className="emergency-tips-section">
          <h2 className="section-title">
            <span className="tamil-title">அவசரகால குறிப்புகள்</span>
          </h2>
          <div className="emergency-tips-grid">
            {emergencyTips.map((tip) => {
              const Icon = tip.icon;
              return (
                <div key={tip.id} className="emergency-tip-card">
                  <div className="tip-number">{tip.id}</div>
                  <div className="tip-icon">
                    <Icon size={24} />
                  </div>
                  <div className="tip-content">
                    <h3 className="tip-title tamil-text">{tip.title}</h3>
                    <p className="tip-description tamil-text">{tip.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency Checklist */}
        <div className="emergency-checklist-section">
          <h2 className="section-title">
            <span className="tamil-title">அவசரகால தயாரிப்பு</span>
          </h2>
          <div className="checklist-container">
            <div className="checklist-grid">
              <div className="checklist-item">
                <input type="checkbox" id="medicines" />
                <label htmlFor="medicines" className="tamil-text">
                  முக்கிய மருந்துகள் தயார்
                </label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="documents" />
                <label htmlFor="documents" className="tamil-text">
                  மருத்துவ பதிவுகள் தயார்
                </label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="contacts" />
                <label htmlFor="contacts" className="tamil-text">
                  அவசரகால தொடர்பு எண்கள் தயார்
                </label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="location" />
                <label htmlFor="location" className="tamil-text">
                  அருகிலுள்ள மருத்துவமனைகள் தெரிந்திருக்க
                </label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="insurance" />
                <label htmlFor="insurance" className="tamil-text">
                  காப்பீட்டு ஆவணங்கள் தயார்
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
