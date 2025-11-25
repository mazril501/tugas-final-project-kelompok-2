import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("userName");
  const [jabatan, setJabatan] = useState("userJabatan");
  const [email, setEmail] = useState("user@example.com");

  const handleLogout = () => {
    navigate('/'); 
  };

  return (
    <div className="dashboard-wrapper">
      
      <nav className="dashboard-navbar">
        <div className="nav-left">
          <div className="nav-logo-box"></div> 
          <span>Selamat Datang, {username} !</span>
        </div>
        <div className="nav-right">
          <span 
            className="nav-link" 
            onClick={() => navigate('/dashboard')}
          >
            Reimbursement
          </span>
          <span 
            className="nav-link active-link" 
            onClick={() => navigate('/profile')}
          >
            Profile
          </span>
        </div>
      </nav>

      <div className="profile-content-container">
        
        <div className="profile-top-header">
          
          <div className="profile-avatar-left">
            <div className="avatar-wrapper">
              <svg className="avatar-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" fill="#0F172A"/>
                <path d="M20.59 22C20.59 18.13 17.46 15 13.6 15H10.4C6.54 15 3.41 18.13 3.41 22" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <button className="edit-avatar-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </button>
            </div>
            <p className="profile-id-text">ID : XXXXXXXXXXXXXXX</p>
          </div>

          <h2 className="profile-heading-center">Profile</h2>

        </div>

        <form className="profile-form">
          <div className="profile-form-group">
            <label>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="profile-input" 
            />
          </div>
          
          <div className="profile-form-group">
            <label>Jabatan</label>
            <input 
              type="text" 
              value={jabatan} 
              onChange={(e) => setJabatan(e.target.value)} 
              className="profile-input" 
            />
          </div>
          
          <div className="profile-form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="profile-input" 
            />
          </div>
        </form>

        <button className="logout-button-red" onClick={handleLogout}>
          Log Out
        </button>

      </div>
    </div>
  );
};

export default ProfilePage;