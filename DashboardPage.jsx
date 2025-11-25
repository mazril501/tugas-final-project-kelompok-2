import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import '../App.css'; 

const DashboardPage = () => {
  const navigate = useNavigate(); 

  const dataPengajuan = [
    { id: 1, title: "Biaya Perjalanan Dinas", price: "Rp. 500.000,00", color: "green" },
    { id: 2, title: "Pembelian Alat Tulis", price: "Rp. 150.000,00", color: "red" },
    { id: 3, title: "Reimburse Makan Siang", price: "Rp. 75.000,00", color: "yellow" },
  ];

  return (
    <div className="dashboard-wrapper">
      
      <nav className="dashboard-navbar">
        <div className="nav-left">
          <div className="nav-logo-box"></div> 
          <span>Selamat Datang, userName !</span>
        </div>
        <div className="nav-right">
          <span 
            className="nav-link active-link" 
            onClick={() => navigate('/dashboard')}
          >
            Reimbursement
          </span>
          <span 
            className="nav-link" 
            onClick={() => navigate('/profile')}
          >
            Profile
          </span>
        </div>
      </nav>

      <div className="dashboard-content">
        
        <div className="dashboard-hero">
          <div className="hero-image">
            <img 
              src="https://img.freepik.com/free-vector/business-deal-concept-illustration_114360-1319.jpg?w=740" 
              alt="Ilustrasi" 
            />
          </div>
          <div className="hero-title">
            <h2>Daftar Pengajuan Reimbursement</h2>
          </div>
        </div>

        <div className="card-list">
          {dataPengajuan.map((item) => (
            <div key={item.id} className={`reimburse-card border-${item.color}`}>
              <div className="card-info">
                <span className="card-title">{item.title}</span>
              </div>
              <div className="card-price">
                {item.price}
              </div>
              <div className="card-action">
                <span 
                  className="detail-link" 
                  onClick={() => navigate('/review-reimbursement')}
                >
                  Lihat Detail
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      <button 
        className="fab-button" 
        onClick={() => navigate('/add-reimbursement')}
      >
        +
      </button>

    </div>
  );
};

export default DashboardPage;