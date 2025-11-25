import React from 'react';
import '../App.css'; 

const RegisterPage = () => {
  return (
    <div className="login-page-wrapper">
      
      <div className="login-card-container">
        
        <div className="login-header">
          <h1 className="login-title">Register</h1>
          <p className="login-subtitle">Register a new account</p>
        </div>

        <form className="login-form">
          
          <div className="form-group">
            <input 
              type="text" 
              placeholder="Full Name" 
              className="form-input"
            />
          </div>

          <div className="form-group">
            <input 
              type="email" 
              placeholder="Email" 
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <input 
              type="password" 
              placeholder="Password" 
              className="form-input"
            />
          </div>

          <button type="submit" className="login-btn">
            Register
          </button>
        </form>

        <div className="login-footer-link">
          Sudah punya akun? Masuk <a href="/">disini</a> !
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;