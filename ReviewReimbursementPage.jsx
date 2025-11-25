import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const ReviewReimbursementPage = () => {
  const navigate = useNavigate();
  
  const [judul, setJudul] = useState("");
  const [nominal, setNominal] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  const [keputusan, setKeputusan] = useState(null); 
  const [comment, setComment] = useState(''); 

  return (
    <div className="dashboard-wrapper">
      
      <nav className="dashboard-navbar">
        <div className="nav-left">
          <div className="nav-logo-box"></div> 
          <span>Selamat Datang, userName !</span>
        </div>
        <div className="nav-right">
          <span className="nav-link active-link" onClick={() => navigate('/dashboard')}>
            Reimbursement
          </span>
          <span className="nav-link" onClick={() => navigate('/profile')}>
            Profile
          </span>
        </div>
      </nav>

      <div className="form-page-container">
        
        <h2 className="form-page-title">Review Pengajuan</h2>

        <div className="form-layout-split">
          
          <div className="form-left-section">
            <div className="custom-input-group">
              <input 
                type="text" 
                placeholder="Judul"
                value={judul} 
                onChange={(e) => setJudul(e.target.value)} 
                className="custom-input" 
              />
            </div>
            
            <div className="custom-input-group">
              <input 
                type="text" 
                placeholder="Nominal"
                value={nominal} 
                onChange={(e) => setNominal(e.target.value)} 
                className="custom-input" 
              />
            </div>

            <div className="custom-input-group">
              <textarea 
                className="custom-textarea"
                placeholder="Keterangan"
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)} 
              ></textarea>
            </div>
          </div>

          <div className="form-right-section">
            <div className="image-upload-box no-border">
              <svg className="upload-icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H15" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 15L8.5 8.5L21 21" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M11 11L13.5 13.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="8" cy="8" r="2" fill="#0F172A"/>
                  <path d="M18 6V12" stroke="#0F172A" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M15 9H21" stroke="#0F172A" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

        </div>

        <div className="review-box-container">
          <h3 className="review-box-title">Review Pengajuan</h3>
          
          <div className="review-actions-row">
            <span className="review-label">Keputusan Pengajuan</span>
            <div className="decision-buttons-group">
              <button 
                className={`decision-btn ${keputusan === 'diterima' ? 'btn-accept-active' : ''}`}
                onClick={() => setKeputusan('diterima')}
              >
                Diterima
              </button>
              <button 
                className={`decision-btn ${keputusan === 'ditolak' ? 'btn-reject-active' : ''}`}
                onClick={() => setKeputusan('ditolak')}
              >
                Ditolak
              </button>
            </div>
          </div>

          <textarea 
            className="review-comment-area" 
            placeholder="Keterangan Review"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
        </div>

        <button 
          className="big-submit-btn" 
          onClick={() => navigate('/dashboard')}
        >
          Kembali
        </button>

      </div>
    </div>
  );
};

export default ReviewReimbursementPage;