import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Menu, 
  X, 
  User, 
  LogOut, 
  Phone, 
  Heart, 
  Activity,
  Shield
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navigationItems = [
    { path: '/', label: 'முகப்பு', labelEn: 'Home', icon: User },
    { path: '/emergency', label: 'அவசர சேவை', labelEn: 'Emergency', icon: Phone },
    { path: '/donation', label: 'அங்க தானம்', labelEn: 'Donation', icon: Heart },
    { path: '/wellness', label: 'நல ஆலோசனை', labelEn: 'Wellness', icon: Activity },
  ];

  // Add admin link if user is admin
  if (user?.userType === 'admin') {
    navigationItems.push({
      path: '/admin',
      label: 'நிர்வாகம்',
      labelEn: 'Admin',
      icon: Shield
    });
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="brand-logo">
            <Activity className="logo-icon" />
            <span className="brand-text">
              <span className="tamil-text">ஸ்மார்ட் ஹெல்த் கேர்</span>
              <span className="brand-text-en">Smart Health Care</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-nav desktop-nav">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span className="nav-text">
                  <span className="tamil-text">{item.label}</span>
                  <span className="nav-text-en">{item.labelEn}</span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* User Menu */}
        <div className="navbar-user">
          {user ? (
            <div className="user-menu">
              <button
                className="user-button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <img src={user.avatar} alt={user.name} className="user-avatar" />
                <span className="user-name">{user.name}</span>
              </button>
              
              {isProfileOpen && (
                <div className="user-dropdown">
                  <div className="user-info">
                    <img src={user.avatar} alt={user.name} className="dropdown-avatar" />
                    <div>
                      <div className="user-name-dropdown">{user.name}</div>
                      <div className="user-type">{user.userType}</div>
                    </div>
                  </div>
                  <button className="dropdown-item" onClick={handleLogout}>
                    <LogOut size={16} />
                    <span className="tamil-text">வெளியேறு</span>
                    <span className="dropdown-text-en">Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline btn-sm">
                <span className="tamil-text">உள்நுழைவு</span>
                <span className="btn-text-en">Login</span>
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                <span className="tamil-text">பதிவு</span>
                <span className="btn-text-en">Signup</span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-nav">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                <Icon size={20} />
                <span className="mobile-nav-text">
                  <span className="tamil-text">{item.label}</span>
                  <span className="mobile-nav-text-en">{item.labelEn}</span>
                </span>
              </Link>
            );
          })}
          
          {!user && (
            <div className="mobile-auth-buttons">
              <Link 
                to="/login" 
                className="btn btn-outline btn-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="tamil-text">உள்நுழைவு</span>
                <span className="btn-text-en">Login</span>
              </Link>
              <Link 
                to="/signup" 
                className="btn btn-primary btn-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="tamil-text">பதிவு</span>
                <span className="btn-text-en">Signup</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
