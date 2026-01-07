import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Pages
import VotePage from './pages/VotePage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Route untuk Halaman Vote (User Biasa) */}
        <Route path="/" element={<VotePage />} />
        
        {/* Route untuk Halaman Admin (Rekap) */}
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}

export default App;