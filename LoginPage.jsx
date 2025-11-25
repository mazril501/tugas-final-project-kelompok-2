import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import '../App.css'; 

const LoginPage = () => {
  const navigate = useNavigate(); 

  const handleLogin = (e) => {
    e.preventDefault(); 
    
    console.log("Login Berhasil!");
    navigate('/dashboard'); 
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-card-container">
        
        <div className="login-header">
          <h1 className="login-title">Login</h1>
          <p className="login-subtitle">Log in to your account</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <input 
              type="email" 
              placeholder="Email" 
              className="form-input"
              required 
            />
          </div>
          
          <div className="form-group">
            <input 
              type="password" 
              placeholder="Password" 
              className="form-input"
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="login-footer-link">
          Belum punya akun? Daftar <a href="/register">disini</a> !
        </div>

      </div>
    </div>
  );
};

export default LoginPage;