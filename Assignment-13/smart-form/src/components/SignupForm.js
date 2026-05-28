import React, { useState, useEffect } from 'react';
import { Mail, Lock, User, CheckCircle2, AlertCircle, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './SignupForm.css';

const SignupForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Password strength checks
  const strengthChecks = [
    { label: 'Minimum 8 characters', regex: /.{8,}/ },
    { label: 'At least one uppercase letter', regex: /[A-Z]/ },
    { label: 'At least one number', regex: /[0-9]/ },
    { label: 'At least one special character', regex: /[^A-Za-z0-9]/ }
  ];

  const getPasswordStrength = (password) => {
    let score = 0;
    strengthChecks.forEach(check => {
      if (check.regex.test(password)) score++;
    });
    return score;
  };

  const passwordScore = getPasswordStrength(formData.password);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (passwordScore < 4) {
      newErrors.password = 'Please meet all password requirements';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  useEffect(() => {
    // Only validate fields that have been touched
    const currentErrors = validate();
    const touchedErrors = Object.keys(currentErrors).reduce((acc, key) => {
      if (touched[key]) acc[key] = currentErrors[key];
      return acc;
    }, {});
    setErrors(touchedErrors);
  }, [formData, touched]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allErrors = validate();
    setErrors(allErrors);
    
    // Mark all as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    if (Object.keys(allErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  if (isSuccess) {
    return (
      <div className="success-container glass-panel">
        <CheckCircle2 className="success-icon" size={64} />
        <h2>Welcome Aboard!</h2>
        <p>Your account has been successfully created.</p>
        <button className="btn-primary" onClick={() => setIsSuccess(false)}>
          Continue to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="form-container glass-panel">
      <div className="form-header">
        <h2>Create Account</h2>
        <p>Join us today and unlock premium features</p>
      </div>

      <form onSubmit={handleSubmit} className="signup-form" noValidate>
        <div className="input-group">
          <label>Full Name</label>
          <div className={`input-wrapper ${errors.name ? 'error' : ''}`}>
            <User className="input-icon" size={20} />
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {errors.name && <span className="error-text"><AlertCircle size={14}/> {errors.name}</span>}
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <div className={`input-wrapper ${errors.email ? 'error' : ''}`}>
            <Mail className="input-icon" size={20} />
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {errors.email && <span className="error-text"><AlertCircle size={14}/> {errors.email}</span>}
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className={`input-wrapper ${errors.password ? 'error' : ''}`}>
            <Lock className="input-icon" size={20} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <button 
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          <div className="password-strength-container">
            <div className="strength-bars">
              {[1, 2, 3, 4].map((level) => (
                <div 
                  key={level} 
                  className={`strength-bar ${passwordScore >= level ? 'active' : ''} score-${passwordScore}`}
                />
              ))}
            </div>
            <div className="strength-requirements">
              {strengthChecks.map((check, idx) => {
                const isPassed = check.regex.test(formData.password);
                return (
                  <div key={idx} className={`requirement ${isPassed ? 'passed' : ''}`}>
                    {isPassed ? <CheckCircle2 size={14} /> : <div className="dot" />}
                    <span>{check.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <div className={`input-wrapper ${errors.confirmPassword ? 'error' : ''}`}>
            <Lock className="input-icon" size={20} />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {errors.confirmPassword && <span className="error-text"><AlertCircle size={14}/> {errors.confirmPassword}</span>}
        </div>

        <button type="submit" className="btn-primary submit-btn" disabled={isSubmitting}>
          {isSubmitting ? (
            <span className="loader"></span>
          ) : (
            <>Create Account <ArrowRight size={20} /></>
          )}
        </button>
        
        <p className="login-prompt">
          Already have an account? <a href="#login">Log in</a>
        </p>
      </form>
    </div>
  );
};

export default SignupForm;
