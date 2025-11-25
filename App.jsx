import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./auth/LoginPage.jsx"; 
import RegisterPage from "./auth/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import AddReimbursementPage from "./pages/AddReimbursementPage.jsx";
import ReviewReimbursementPage from "./pages/ReviewReimbursementPage.jsx"; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
      
        <Route path="/register" element={<RegisterPage />} />
        
        <Route path="/dashboard" element={<DashboardPage />} />
        
        <Route path="/profile" element={<ProfilePage />} />
        
        <Route path="/add-reimbursement" element={<AddReimbursementPage />} />
        
        <Route path="/review-reimbursement" element={<ReviewReimbursementPage />} />
      </Routes>
    </Router>
  );
}

export default App;