import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Heart, 
  Users, 
  MapPin, 
  Phone, 
  Calendar,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import './Donation.css';

const Donation = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState([
    {
      id: 1,
      type: 'blood',
      date: '2024-01-10',
      location: 'சென்னை இரத்த தானம் மையம்',
      status: 'completed',
      notes: 'O+ இரத்த குழு'
    },
    {
      id: 2,
      type: 'organ',
      date: '2024-01-15',
      location: 'அப்போல்லோ மருத்துவமனை',
      status: 'registered',
      notes: 'கண் தானம் பதிவு'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingDonation, setEditingDonation] = useState(null);
  const [formData, setFormData] = useState({
    type: 'blood',
    date: '',
    location: '',
    notes: ''
  });

  const donationTypes = [
    {
      value: 'blood',
      label: 'இரத்த தானம்',
      labelEn: 'Blood Donation',
      description: 'இரத்த தானம் செய்வதன் மூலம் உயிர்களை காப்பாற்றுங்கள்',
      icon: Heart,
      color: 'red'
    },
    {
      value: 'organ',
      label: 'உடல் உறுப்புத் தானம்',
      labelEn: 'Organ Donation',
      description: 'உடல் உறுப்புகளை தானம் செய்வதன் மூலம் பிறருக்கு வாழ்க்கை அளியுங்கள்',
      icon: Users,
      color: 'green'
    },
    {
      value: 'platelet',
      label: 'பிளேட்லெட் தானம்',
      labelEn: 'Platelet Donation',
      description: 'பிளேட்லெட் தானம் செய்வதன் மூலம் கேன்சர் நோயாளிகளுக்கு உதவுங்கள்',
      icon: Heart,
      color: 'blue'
    }
  ];

  const donationCenters = [
    {
      name: 'சென்னை இரத்த தானம் மையம்',
      address: 'சென்னை - 600006',
      phone: '044-2829 3333',
      type: 'blood',
      timings: '9:00 AM - 5:00 PM'
    },
    {
      name: 'அப்போல்லோ மருத்துவமனை',
      address: 'சென்னை - 600006',
      phone: '044-2829 3333',
      type: 'organ',
      timings: '24/7'
    },
    {
      name: 'ஃபோர்டிஸ் மருத்துவமனை',
      address: 'சென்னை - 600035',
      phone: '044-4200 7000',
      type: 'blood',
      timings: '8:00 AM - 6:00 PM'
    }
  ];

  const bloodDonationTips = [
    'தானம் செய்வதற்கு முன் போதுமான தண்ணீர் குடியுங்கள்',
    'உடல் நலம் நல்ல நிலையில் இருக்கும்போது மட்டுமே தானம் செய்யுங்கள்',
    'தானம் செய்த பிறகு ஓய்வு எடுக்கவும்',
    'உணவு சாப்பிடாமல் தானம் செய்ய வேண்டாம்',
    'முக்கிய மருந்துகள் எடுத்துக்கொண்டால் மருத்துவரிடம் கேளுங்கள்'
  ];

  const organDonationInfo = [
    'உடல் உறுப்புத் தானம் பதிவு செய்யுங்கள்',
    'உங்கள் குடும்பத்தினரிடம் உங்கள் விருப்பத்தை தெரிவிக்கவும்',
    'உடல் உறுப்புத் தானம் சட்டப்பூர்வமானது',
    'தானம் செய்யும் உறுப்புகள்: கண்கள், இதயம், சிறுநீரகம், கல்லீரல்',
    'ஒரு தானம் 8 வாழ்க்கைகளை காப்பாற்ற முடியும்'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingDonation) {
      setDonations(donations.map(donation => 
        donation.id === editingDonation.id 
          ? { ...donation, ...formData, status: 'registered' }
          : donation
      ));
    } else {
      const newDonation = {
        id: Date.now(),
        ...formData,
        status: 'registered'
      };
      setDonations([...donations, newDonation]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      type: 'blood',
      date: '',
      location: '',
      notes: ''
    });
    setShowForm(false);
    setEditingDonation(null);
  };

  const handleEdit = (donation) => {
    setFormData(donation);
    setEditingDonation(donation);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDonations(donations.filter(donation => donation.id !== id));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="status-icon completed" />;
      case 'registered':
        return <Clock className="status-icon pending" />;
      default:
        return <AlertCircle className="status-icon" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'முடிந்தது';
      case 'registered':
        return 'பதிவு செய்யப்பட்டது';
      default:
        return 'தெரியவில்லை';
    }
  };

  if (!user) {
    return (
      <div className="donation-page">
        <div className="container">
          <div className="auth-required">
            <h2 className="tamil-title">உள்நுழைவு தேவை</h2>
            <p className="tamil-text">தானம் பதிவு செய்ய உள்நுழைய வேண்டும்</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="donation-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            <span className="tamil-title">அங்க தானம்</span>
            <span className="page-title-en">Organ & Blood Donation</span>
          </h1>
          <p className="page-description">
            <span className="tamil-text">இரத்த தானம் மற்றும் உடல் உறுப்புத் தானம்</span>
            <span className="page-description-en">Blood and organ donation registration</span>
          </p>
        </div>

        {/* Donation Types */}
        <div className="donation-types-section">
          <h2 className="section-title">
            <span className="tamil-title">தானம் வகைகள்</span>
            <span className="section-title-en">Donation Types</span>
          </h2>
          <div className="donation-types-grid">
            {donationTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div key={type.value} className={`donation-type-card ${type.color}`}>
                  <div className="type-icon">
                    <Icon size={48} />
                  </div>
                  <h3 className="type-title">
                    <span className="tamil-text">{type.label}</span>
                    <span className="type-title-en">{type.labelEn}</span>
                  </h3>
                  <p className="type-description">
                    <span className="tamil-text">{type.description}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Donation Form */}
        {showForm && (
          <div className="donation-form-section">
            <div className="form-header">
              <h3 className="tamil-title">
                {editingDonation ? 'தானம் திருத்தம்' : 'புதிய தானம் பதிவு'}
              </h3>
              <button 
                className="close-button"
                onClick={resetForm}
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="donation-form">
              <div className="form-group">
                <label className="form-label">
                  <span className="tamil-text">தானம் வகை</span>
                  <span className="form-label-en">Donation Type</span>
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                >
                  {donationTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label} - {type.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="tamil-text">தேதி</span>
                  <span className="form-label-en">Date</span>
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="tamil-text">இடம்</span>
                  <span className="form-label-en">Location</span>
                </label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                >
                  <option value="">இடத்தைத் தேர்ந்தெடுக்கவும்</option>
                  {donationCenters.map(center => (
                    <option key={center.name} value={center.name}>
                      {center.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="tamil-text">குறிப்புகள்</span>
                  <span className="form-label-en">Notes</span>
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  placeholder="கூடுதல் குறிப்புகள் (விருப்பமானது)"
                  rows="3"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={resetForm}>
                  <span className="tamil-text">ரத்து</span>
                  <span className="btn-text-en">Cancel</span>
                </button>
                <button type="submit" className="btn btn-primary">
                  <span className="tamil-text">
                    {editingDonation ? 'புதுப்பிக்கவும்' : 'பதிவு செய்யுங்கள்'}
                  </span>
                  <span className="btn-text-en">
                    {editingDonation ? 'Update' : 'Register'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* My Donations */}
        <div className="my-donations-section">
          <div className="section-header">
            <h2 className="section-title">
              <span className="tamil-title">எனது தானங்கள்</span>
              <span className="section-title-en">My Donations</span>
            </h2>
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              <Plus size={20} />
              <span className="tamil-text">புதிய தானம்</span>
              <span className="btn-text-en">New Donation</span>
            </button>
          </div>

          {donations.length === 0 ? (
            <div className="empty-state">
              <Heart size={64} className="empty-icon" />
              <h3 className="tamil-title">தானம் பதிவுகள் இல்லை</h3>
              <p className="tamil-text">முதல் தானம் பதிவு செய்யுங்கள்</p>
            </div>
          ) : (
            <div className="donations-grid">
              {donations.map(donation => (
                <div key={donation.id} className="donation-card">
                  <div className="donation-header">
                    <div className="donation-status">
                      {getStatusIcon(donation.status)}
                      <span className="status-text">
                        {getStatusText(donation.status)}
                      </span>
                    </div>
                    <div className="donation-actions">
                      <button 
                        className="action-button edit"
                        onClick={() => handleEdit(donation)}
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        className="action-button delete"
                        onClick={() => handleDelete(donation.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="donation-content">
                    <h3 className="donation-type">
                      {donationTypes.find(type => type.value === donation.type)?.label}
                    </h3>
                    
                    <div className="donation-details">
                      <div className="detail-item">
                        <Calendar size={16} />
                        <span>{new Date(donation.date).toLocaleDateString('ta-IN')}</span>
                      </div>
                      <div className="detail-item">
                        <MapPin size={16} />
                        <span>{donation.location}</span>
                      </div>
                    </div>

                    {donation.notes && (
                      <div className="donation-notes">
                        <strong className="tamil-text">குறிப்புகள்:</strong>
                        <span>{donation.notes}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Donation Centers */}
        <div className="donation-centers-section">
          <h2 className="section-title">
            <span className="tamil-title">தானம் மையங்கள்</span>
            <span className="section-title-en">Donation Centers</span>
          </h2>
          <div className="centers-grid">
            {donationCenters.map((center, index) => (
              <div key={index} className="center-card">
                <h3 className="center-name">{center.name}</h3>
                <div className="center-details">
                  <div className="center-address">
                    <MapPin size={16} />
                    <span>{center.address}</span>
                  </div>
                  <div className="center-phone">
                    <Phone size={16} />
                    <span>{center.phone}</span>
                  </div>
                  <div className="center-timings">
                    <Clock size={16} />
                    <span>{center.timings}</span>
                  </div>
                </div>
                <button
                  className="center-call-btn"
                  onClick={() => window.open(`tel:${center.phone}`)}
                >
                  <Phone size={16} />
                  <span className="tamil-text">அழைக்கவும்</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tips and Information */}
        <div className="tips-info-section">
          <div className="tips-section">
            <h2 className="section-title">
              <span className="tamil-title">இரத்த தானம் குறிப்புகள்</span>
              <span className="section-title-en">Blood Donation Tips</span>
            </h2>
            <div className="tips-list">
              {bloodDonationTips.map((tip, index) => (
                <div key={index} className="tip-item">
                  <div className="tip-number">{index + 1}</div>
                  <p className="tamil-text">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h2 className="section-title">
              <span className="tamil-title">உடல் உறுப்புத் தானம் தகவல்</span>
              <span className="section-title-en">Organ Donation Information</span>
            </h2>
            <div className="info-list">
              {organDonationInfo.map((info, index) => (
                <div key={index} className="info-item">
                  <CheckCircle size={20} className="info-icon" />
                  <p className="tamil-text">{info}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;
