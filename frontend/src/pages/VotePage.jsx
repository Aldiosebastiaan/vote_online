import React, { useState, useEffect } from 'react';
// Kita gunakan service api yang sudah dibuat sebelumnya agar lebih rapi
import { getVentures, submitVote } from '../services/api'; 
import backgroundImage from '../assets/main_background.png'; 

const VotePage = () => {
  // State form disesuaikan dengan kebutuhan Backend (fullname, nim, kodeKelas, ventureId)
  const [formData, setFormData] = useState({
    fullname: '',
    nim: '',
    kodeKelas: '',
    ventureId: ''
  });

  // State untuk menampung data Venture dari Database
  const [ventures, setVentures] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState('');

  // 1. AMBIL DATA VENTURE DARI DATABASE SAAT HALAMAN DIBUKA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getVentures(); // Panggil API backend
        setVentures(data);
      } catch (error) {
        console.error("Gagal load data", error);
        setMessage("Gagal memuat daftar venture.");
        setStatus('error');
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    setMessage('');

    try {
      // Panggil API submitVote dari services/api.js
      const response = await submitVote(formData);
      
      setStatus('success');
      setMessage(response.message || 'Vote Berhasil! Terima kasih.');
      
      // Reset form setelah sukses
      setFormData({ fullname: '', nim: '', kodeKelas: '', ventureId: '' });
      
    } catch (error) {
      setStatus('error');
      // Tampilkan pesan error dari backend (misal: "NIM sudah memilih!")
      const errorMsg = error.response?.data?.message || 'Gagal terhubung ke server.';
      setMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat font-sans"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="bg-white rounded-[35px] shadow-2xl w-full max-w-[320px] sm:max-w-[340px] p-5 sm:p-6 relative mt-20 md:mt-35">
        
        {/* HEADER SECTION */}
        <div className="flex justify-center items-start mb-4 relative">
          <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold text-center uppercase leading-tight" 
              style={{ fontFamily: 'Garet, sans-serif', color: '#104C92' }}>
            VOTE VENTURE <br /> FAVORITMU!
          </h1>
          
          <div className="absolute right-0 -top-5 sm:right-1 sm:-top-6 transform scale-90 sm:scale-100">
             <svg width="30" height="40" viewBox="0 0 35 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0H35V45L17.5 35L0 45V0Z" fill="white" stroke="#104C92" strokeWidth="2"/>
                <path d="M17.5 8L20.5 14H27L22 18L24 24L17.5 20L11 24L13 18L8 14H14.5L17.5 8Z" stroke="#104C92" strokeWidth="1.5" fill="none"/>
             </svg>
          </div>
        </div>

        {/* NOTIFICATION AREA */}
        {status && (
          <div className={`mb-3 p-2 rounded-lg text-xs font-medium text-center ${
            status === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {message}
          </div>
        )}

        {/* FORM SECTION */}
        <form onSubmit={handleSubmit} className="space-y-3">
          
          {/* Input Nama (name diganti jadi fullname sesuai DB) */}
          <div>
            <label className="block text-xs sm:text-sm font-bold mb-1" 
                   style={{ fontFamily: 'Poppins, sans-serif', color: '#000000' }}>
              Nama Lengkap :
            </label>
            <input 
              type="text" 
              name="fullname" 
              value={formData.fullname} 
              onChange={handleChange} 
              required 
              className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#104C92] transition-all"
            />
          </div>

          {/* Input NIM */}
          <div>
            <label className="block text-xs sm:text-sm font-bold mb-1" 
                   style={{ fontFamily: 'Poppins, sans-serif', color: '#000000' }}>
              NIM :
            </label>
            <input 
              type="text" 
              name="nim" 
              value={formData.nim} 
              onChange={handleChange} 
              required 
              className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#104C92] transition-all"
            />
          </div>

          {/* Input Kode Kelas */}
          <div>
            <label className="block text-xs sm:text-sm font-bold mb-1" 
                   style={{ fontFamily: 'Poppins, sans-serif', color: '#000000' }}>
              Kode Kelas :
            </label>
            <input 
              type="text" 
              name="kodeKelas" 
              value={formData.kodeKelas} 
              onChange={handleChange} 
              required 
              className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#104C92] transition-all"
            />
          </div>

          {/* Dropdown Venture (name diganti jadi ventureId sesuai DB) */}
          <div>
            <label className="block text-xs sm:text-sm font-bold mb-1" 
                   style={{ fontFamily: 'Poppins, sans-serif', color: '#000000' }}>
              Pilih Venture :
            </label>
            <div className="relative">
              <select 
                name="ventureId" 
                value={formData.ventureId} 
                onChange={handleChange} 
                required 
                className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-400 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-[#104C92]"
              >
                <option value="" disabled>-- Pilih Venture --</option>
                {/* LOOPING DATA DARI DATABASE */}
                {ventures.map((ven) => (
                  <option key={ven.id} value={ven.id}>
                    {ven.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
                <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="pt-1"></div>

          <button 
            type="submit" 
            disabled={loading} 
            style={{ backgroundColor: '#104C92', fontFamily: 'Poppins, sans-serif' }}
            className={`w-full py-2.5 px-6 rounded-lg text-white font-bold text-sm shadow-md transition-all hover:bg-blue-900 active:scale-95 ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Memproses...' : 'Kirim Vote'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VotePage;