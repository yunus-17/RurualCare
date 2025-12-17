import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Eye, EyeOff, Mail, Phone, ArrowRight } from 'lucide-react';
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    userType: 'patient'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signup } = useAuth();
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

    if (formData.password !== formData.confirmPassword) {
      setError('கடவுச்சொற்கள் பொருந்தவில்லை');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்');
      setLoading(false);
      return;
    }

    try {
      await signup({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        userType: formData.userType
      });
      navigate('/');
    } catch (err) {
      setError('பதிவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.');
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
              <span className="tamil-title">பதிவு</span>
              <span className="auth-title-en">Sign Up</span>
            </h1>
            <p className="auth-description">
              <span className="tamil-text">புதிய கணக்கு உருவாக்குங்கள்</span>
              <span className="auth-description-en">Create a new account</span>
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
                <span className="form-label-en">User Type</span>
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
                  நோயாளி / Patient
                </option>
                <option value="doctor">
                  மருத்துவர் / Doctor
                </option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="name" className="form-label">
                <span className="tamil-text">முழு பெயர்</span>
                <span className="form-label-en">Full Name</span>
              </label>
              <div className="input-group">
                <User className="input-icon" />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="உங்கள் பெயர்"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <span className="tamil-text">மின்னஞ்சல்</span>
                <span className="form-label-en">Email Address</span>
              </label>
              <div className="input-group">
                <Mail className="input-icon" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                <span className="tamil-text">தொலைபேசி எண்</span>
                <span className="form-label-en">Phone Number</span>
              </label>
              <div className="input-group">
                <Phone className="input-icon" />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="+91 9876543210"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <span className="tamil-text">கடவுச்சொல்</span>
                <span className="form-label-en">Password</span>
              </label>
              <div className="input-group">
                <Lock className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="••••••••"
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

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">
                <span className="tamil-text">கடவுச்சொல் உறுதிப்படுத்தவும்</span>
                <span className="form-label-en">Confirm Password</span>
              </label>
              <div className="input-group">
                <Lock className="input-icon" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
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
                <>
                  <span className="tamil-text">பதிவு செய்யுங்கள்</span>
                  <span className="btn-text-en">Sign Up</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">
              <span className="tamil-text">ஏற்கனவே கணக்கு உள்ளதா?</span>
              <span className="auth-footer-text-en">Already have an account?</span>
            </p>
            <Link to="/login" className="auth-link">
              <span className="tamil-text">உள்நுழையுங்கள்</span>
              <span className="auth-link-text-en">Sign in</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
