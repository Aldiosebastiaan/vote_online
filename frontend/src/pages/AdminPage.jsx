import React, { useState, useEffect } from 'react';
import { getVoteRecap } from '../services/api';
import * as XLSX from 'xlsx'; // <--- 1. Import Library Excel

const AdminPage = () => {
  const [votes, setVotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await getVoteRecap();
      setVotes(data);
    } catch (error) {
      alert("Gagal mengambil data admin");
    } finally {
      setLoading(false);
    }
  };

  // --- LOGIKA EXPORT KE EXCEL ---
  const handleExport = () => {
    // 1. Format data agar rapi di Excel (Ganti nama kolom)
    const dataToExport = votes.map((row, index) => ({
      "No": index + 1,
      "Waktu Vote": new Date(row.voted_at).toLocaleString('id-ID'),
      "Nama Lengkap": row.fullname,
      "NIM": row.nim,
      "Kode Kelas": row.kode_kelas,
      "Pilihan Venture": row.venture_name
    }));

    // 2. Buat Worksheet
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);

    // 3. Atur lebar kolom (Optional, biar cantik)
    const columnWidths = [
      { wch: 5 },  // No
      { wch: 20 }, // Waktu
      { wch: 25 }, // Nama
      { wch: 15 }, // NIM
      { wch: 15 }, // Kelas
      { wch: 30 }  // Venture
    ];
    worksheet['!cols'] = columnWidths;

    // 4. Buat Workbook dan Download
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Rekap Hasil Vote");
    XLSX.writeFile(workbook, `Rekap_Vote_Venture_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  // --- LOGIKA PAGINATION ---
  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = votes.slice(indexOfFirstEntry, indexOfLastEntry);
  const totalPages = Math.ceil(votes.length / entriesPerPage);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
        
        {/* HEADER */}
        <div className="bg-[#104C92] p-6 text-white flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm opacity-80">Rekapitulasi Hasil Voting Real-time</p>
          </div>
          
          <div className="flex gap-3">
             {/* Tombol Export Excel */}
             <button 
              onClick={handleExport}
              disabled={votes.length === 0}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow flex items-center gap-2 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              📊 Export Excel
            </button>
            
            <div className="bg-white text-[#104C92] px-4 py-2 rounded font-bold shadow">
              Total: {votes.length} Suara
            </div>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="p-5 border-b flex justify-between items-center bg-gray-50">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold">Show</span>
            <select 
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-500"
              value={entriesPerPage}
              onChange={(e) => {
                setEntriesPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value={votes.length}>All</option>
            </select>
            <span className="text-sm font-semibold">entries</span>
          </div>
          
          <button 
            onClick={fetchData} 
            className="text-sm text-blue-600 hover:underline flex items-center gap-1"
          >
            🔄 Refresh Data
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-sm uppercase tracking-wider">
                <th className="p-4 border-b">No</th>
                <th className="p-4 border-b">Waktu Vote</th>
                <th className="p-4 border-b">Nama Lengkap</th>
                <th className="p-4 border-b">NIM</th>
                <th className="p-4 border-b">Kode Kelas</th>
                <th className="p-4 border-b">Pilihan Venture</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">Memuat data...</td>
                </tr>
              ) : currentEntries.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">Belum ada data vote masuk.</td>
                </tr>
              ) : (
                currentEntries.map((row, index) => (
                  <tr key={row.id} className="hover:bg-blue-50 border-b last:border-0 transition-colors">
                    <td className="p-4 font-medium text-gray-500">
                      {indexOfFirstEntry + index + 1}
                    </td>
                    <td className="p-4 text-gray-600">
                      {formatDate(row.voted_at)}
                    </td>
                    <td className="p-4 font-bold text-gray-800">
                      {row.fullname}
                    </td>
                    <td className="p-4 font-mono text-blue-600">
                      {row.nim}
                    </td>
                    <td className="p-4">
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs font-semibold text-gray-600 border border-gray-300">
                        {row.kode_kelas}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                        {row.venture_name}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION FOOTER */}
        <div className="p-5 bg-gray-50 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-sm text-gray-600">
            Showing {votes.length === 0 ? 0 : indexOfFirstEntry + 1} to {Math.min(indexOfLastEntry, votes.length)} of {votes.length} entries
          </span>

          <div className="flex space-x-1">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded bg-white text-sm disabled:opacity-50 hover:bg-gray-100"
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border rounded text-sm ${
                  currentPage === i + 1 
                    ? 'bg-[#104C92] text-white border-[#104C92]' 
                    : 'bg-white hover:bg-gray-100'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-3 py-1 border rounded bg-white text-sm disabled:opacity-50 hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminPage;