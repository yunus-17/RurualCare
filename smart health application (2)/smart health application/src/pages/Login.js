import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'patient'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(formData.email, formData.password, formData.userType);
      navigate('/');
    } catch (err) {
      setError('உள்நுழைவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">
              <span className="tamil-title">உள்நுழைவு</span>
            </h1>
            <p className="auth-description">
              <span className="tamil-text">உங்கள் கணக்கில் உள்நுழையுங்கள்</span>
            </p>
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="userType" className="form-label">
                <span className="tamil-text">பயனர் வகை</span>
              </label>
              <select
                id="userType"
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                className="form-input"
                required
              >
                <option value="patient">
                  நோயாளி
                </option>
                <option value="doctor">
                  மருத்துவர்
                </option>
                <option value="admin">
                  நிர்வாகி
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <span className="tamil-text">மின்னஞ்சல்</span>
              </label>
              <div className="input-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="உங்கள் மின்னஞ்சல் முகவரி"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <span className="tamil-text">கடவுச்சொல்</span>
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="உங்கள் கடவுச்சொல்"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg auth-submit"
              disabled={loading}
            >
              {loading ? (
                <div className="spinner"></div>
              ) : (
                <span className="tamil-text">உள்நுழையுங்கள்</span>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">
              <span className="tamil-text">கணக்கு இல்லையா?</span>
            </p>
            <Link to="/signup" className="auth-link">
              <span className="tamil-text">பதிவு செய்யுங்கள்</span>
            </Link>
          </div>

          <div className="demo-credentials">
            <h3 className="demo-title">
              <span className="tamil-text">டெமோ கணக்குகள்</span>
            </h3>
            <div className="demo-grid">
              <div className="demo-card">
                <h4 className="tamil-text">நோயாளி</h4>
                <p>patient@demo.com</p>
                <p>password123</p>
              </div>
              <div className="demo-card">
                <h4 className="tamil-text">மருத்துவர்</h4>
                <p>doctor@demo.com</p>
                <p>password123</p>
              </div>
              <div className="demo-card">
                <h4 className="tamil-text">நிர்வாகி</h4>
                <p>admin@demo.com</p>
                <p>password123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
