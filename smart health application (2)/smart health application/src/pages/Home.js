import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  MessageCircle, 
  Phone, 
  Heart, 
  Activity,
  Users,
  Shield,
  Clock,
  Star
} from 'lucide-react';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: MessageCircle,
      title: 'AI மருத்துவ உதவியாளர்',
      description: 'உடனடி மருத்துவ ஆலோசனை மற்றும் கேள்வி-பதில்',
      link: '/chatbot',
      color: 'blue'
    },
    {
      icon: Phone,
      title: 'அவசர சேவை',
      description: 'அவசரகாலத்தில் உடனடி உதவி பெறுங்கள்',
      link: '/emergency',
      color: 'red'
    },
    {
      icon: Heart,
      title: 'இரத்த மற்றும் உறுப்பு தானம்',
      description: 'இரத்த தானம் மற்றும் உடல் உறுப்புத் தானம்',
      link: '/donation',
      color: 'green'
    },
    {
      icon: Activity,
      title: 'ஆரோக்கிய வழிகாட்டுதல்',
      description: 'ஆரோக்கியமான வாழ்க்கைக்கான வழிகாட்டுதல்',
      link: '/wellness',
      color: 'blue'
    }
  ];

  const stats = [
    { icon: Users, number: '1Cr+', label: 'நோயாளிகள்' },
    { icon: Shield, number: '500+', label: 'மருத்துவர்கள்' },
    { icon: MessageCircle, number: '1L+', label: 'AI ஆலோசனைகள்' },
    { icon: Star, number: '4.8/5', label: 'பயனர் மதிப்பீடு' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                <span className="tamil-title">ஸ்மார்ட் ஹெல்த் கேர்</span>
                <span className="hero-subtitle">Smart Health Care</span>
              </h1>
              <p className="hero-description">
                <span className="tamil-text">
                  நோயாளிகளுக்கும் மருத்துவர்களுக்கும் இடையே எளிய ஆன்லைன் மருத்துவ ஆதரவு வழங்குதல்
                </span>
              </p>
              <div className="hero-highlights">
                <div className="highlight-item">
                  <Shield size={20} />
                  <span className="tamil-text">பாதுகாப்பான</span>
                </div>
                <div className="highlight-item">
                  <Clock size={20} />
                  <span className="tamil-text">விரைவான</span>
                </div>
                <div className="highlight-item">
                  <Users size={20} />
                  <span className="tamil-text">நம்பகமான</span>
                </div>
              </div>
              <div className="hero-buttons">
                {!user && (
                  <>
                    <Link to="/signup" className="btn btn-primary btn-lg">
                      <span className="tamil-text">பதிவு செய்யுங்கள்</span>
                    </Link>
                    <Link to="/login" className="btn btn-outline btn-lg">
                      <span className="tamil-text">உள்நுழைவு</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-visual">
                <div className="floating-cards">
                  <div className="floating-card card-1">
                    <Heart size={20} />
                    <span className="tamil-text">ஆரோக்கியம்</span>
                  </div>
                  
                  <div className="floating-card card-3">
                    <Star size={20} />
                    <span className="tamil-text">தரம்</span>
                  </div>
                </div>
                <div className="hero-main-card">
                  <div className="card-icon">
                    <Activity size={40} />
                  </div>
                  <h3 className="tamil-title">ஆரோக்கியமான வாழ்க்கை</h3>
                  <p className="tamil-text">உங்கள் ஆரோக்கியத்தை மேம்படுத்துங்கள்</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stats-grid">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="stat-card">
                  <div className="stat-icon">
                    <Icon size={32} />
                  </div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">
                    <span className="tamil-text">{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="tamil-title">முக்கியமான அம்சங்கள்</span>
            </h2>
            <p className="section-description">
              <span className="tamil-text">
                நோயாளிகளுக்கும் மருத்துவர்களுக்கும் இடையே எளிய ஆன்லைன் மருத்துவ ஆதரவு
              </span>
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link key={index} to={feature.link} className={`feature-card ${feature.color}`}>
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="feature-title">
                    <span className="tamil-text">{feature.title}</span>
                  </h3>
                  <p className="feature-description">
                    <span className="tamil-text">{feature.description}</span>
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency CTA Section */}
      <section className="emergency-section">
        <div className="emergency-container">
          <div className="emergency-card">
            <div className="emergency-content">
              <div className="emergency-icon">
                <Phone size={48} />
              </div>
              <div className="emergency-text">
                <h3 className="tamil-title">அவசரகாலத்தில் உதவி தேவையா?</h3>
                <p className="tamil-text">உடனடி மருத்துவ உதவிக்கு 108 அழைக்கவும்</p>
              </div>
            </div>
            <Link to="/emergency" className="btn btn-secondary btn-lg">
              <Phone size={20} />
              <span className="tamil-text">அவசர சேவை</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="quick-access-section">
        <div className="quick-access-container">
          <h2 className="section-title">
            <span className="tamil-title">விரைவான அணுகல்</span>
          </h2>
          <div className="quick-access-grid">
            <Link to="hatbot" className="quick-access-card">
              <MessageCircle size={24} />
              <span className="tamil-text">AI ஆலோசனை</span>
            </Link>
            <Link to="/wellness" className="quick-access-card">
              <Activity size={24} />
              <span className="tamil-text">நல ஆலோசனை</span>
            </Link>
            <Link to="/donation" className="quick-access-card">
              <Heart size={24} />
              <span className="tamil-text">தானம்</span>
            </Link>
            <Link to="/emergency" className="quick-access-card">
              <Phone size={24} />
              <span className="tamil-text">அவசர சேவை</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
