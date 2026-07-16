import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  BarChart3, 
  BookOpen, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Search, 
  Mail, 
  Bell, 
  ShieldCheck,
  CheckCircle,
  Database
} from 'lucide-react';

import DashboardPanel from './components/DashboardPanel';
import AnggotaPanel from './components/AnggotaPanel';
import SessionsPanel from './components/SessionsPanel';
import MateriPanel from './components/MateriPanel';
import LaporanPanel from './components/LaporanPanel';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [systemAlert, setSystemAlert] = useState<string | null>(null);

  // Global triggers to switch tab and open modal inside panels
  const handleAddSessionTrigger = () => {
    setActiveTab('sessions');
  };

  const handleAddMemberTrigger = () => {
    setActiveTab('anggota');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-sm text-slate-700">
      
      {/* 1. LEFT SIDEBAR NAVIGATION (High Density Dark Theme) */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0 hidden md:flex">
        
        <div className="p-6 space-y-6">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-display font-bold text-lg shadow-sm shadow-blue-500/20">
              D
            </div>
            <span className="font-display font-bold text-lg text-white tracking-tight">Donezo Admin</span>
          </div>

          {/* MENU list */}
          <div className="space-y-5">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block px-3">Menu Utama</span>
              <ul className="mt-2 space-y-1">
                <li>
                  <button 
                    onClick={() => setActiveTab('dashboard')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer relative ${
                      activeTab === 'dashboard' 
                        ? 'bg-blue-600 text-white border-r-4 border-blue-400' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <LayoutDashboard size={16} />
                    <span>Dashboard</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('sessions')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer relative ${
                      activeTab === 'sessions' 
                        ? 'bg-blue-600 text-white border-r-4 border-blue-400' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Calendar size={16} />
                    <span className="flex-1 text-left">Sesi Pelatihan</span>
                    <span className="px-1.5 py-0.5 bg-blue-500 text-white font-mono text-[9px] font-bold rounded">
                      12+
                    </span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('anggota')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer relative ${
                      activeTab === 'anggota' 
                        ? 'bg-blue-600 text-white border-r-4 border-blue-400' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Users size={16} />
                    <span>Data Anggota</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('materi')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer relative ${
                      activeTab === 'materi' 
                        ? 'bg-blue-600 text-white border-r-4 border-blue-400' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <BookOpen size={16} />
                    <span>Materi & Pelatih</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('laporan')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer relative ${
                      activeTab === 'laporan' 
                        ? 'bg-blue-600 text-white border-r-4 border-blue-400' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <BarChart3 size={16} />
                    <span>Laporan & Target</span>
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block px-3">General</span>
              <ul className="mt-2 space-y-1">
                <li>
                  <button 
                    onClick={() => alert('Fitur pengaturan akun terproteksi keamanan PostgreSQL.')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-xs text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg font-medium transition-colors cursor-pointer"
                  >
                    <Settings size={16} />
                    <span>Pengaturan</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('help')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer relative ${
                      activeTab === 'help' 
                        ? 'bg-blue-600 text-white border-r-4 border-blue-400' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <HelpCircle size={16} />
                    <span>Bantuan (ERD Info)</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      if(window.confirm('Keluar dari sistem pelatihan?')) {
                        alert('Anda telah keluar. Sistem disetel ke status Standby.');
                      }
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-xs text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg font-medium transition-colors cursor-pointer"
                  >
                    <LogOut size={16} />
                    <span>Keluar</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Card - Database Active Connection Status Indicator (Slate style) */}
        <div className="p-4 m-4 bg-slate-800 border border-slate-700 text-white rounded-xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-5">
            <Database size={70} />
          </div>
          <div className="relative space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-blue-400" />
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Status Database</span>
            </div>
            <div>
              <h4 className="text-xs font-semibold">PostgreSQL Mode</h4>
              <p className="text-[9px] text-slate-400 leading-normal">Berjalan lancar secara lokal (JSON Engine fallback sesuai preferensi Cloud SQL non-aktif).</p>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] bg-slate-900/80 border border-slate-700 px-2 py-0.5 rounded w-fit text-blue-300 font-medium">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
              <span className="font-mono">100% ONLINE</span>
            </div>
          </div>
        </div>

      </aside>

      {/* 2. MAIN APPLICATION WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* TOP HEADER (Donezo style adapted to High Density) */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-8 shrink-0">
          
          {/* Left search bar */}
          <div className="relative w-80 max-w-full hidden sm:block">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari tugas, modul, atau jadwal..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={() => {
                if (activeTab !== 'anggota') {
                  setActiveTab('anggota');
                }
              }}
              className="w-full pl-9 pr-12 py-1.5 border border-slate-200 bg-slate-50 focus:bg-white rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[9px] font-semibold text-slate-400 font-mono border border-slate-200 bg-white px-1.5 py-0.5 rounded">
              ⌘ F
            </span>
          </div>

          <div className="block sm:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-display font-bold">
              D
            </div>
            <span className="font-display font-bold text-base text-slate-900">Donezo</span>
          </div>

          {/* Right user profile & notifications bar */}
          <div className="flex items-center gap-4">
            {/* Quick-switch mobile drawer trigger */}
            <select 
              value={activeTab} 
              onChange={(e) => setActiveTab(e.target.value)}
              className="block md:hidden border border-slate-200 rounded-lg px-2.5 py-1 text-xs bg-slate-50 focus:outline-none text-slate-700 font-medium cursor-pointer"
            >
              <option value="dashboard">Dashboard</option>
              <option value="sessions">Sesi Pelatihan</option>
              <option value="anggota">Data Anggota</option>
              <option value="materi">Materi & Pelatih</option>
              <option value="laporan">Laporan & Target</option>
              <option value="help">Bantuan (ERD)</option>
            </select>

            <button 
              onClick={() => alert('Kotak surat pelatihan kosong.')}
              className="p-1.5 text-slate-400 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 rounded-lg transition-colors relative cursor-pointer"
              title="Pesan Masuk"
            >
              <Mail size={16} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
            </button>

            <button 
              onClick={() => alert('Notifikasi: Seluruh sistem pelatihan sinkron dengan skema ERD ddiagram.io.')}
              className="p-1.5 text-slate-400 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 rounded-lg transition-colors relative cursor-pointer"
              title="Notifikasi"
            >
              <Bell size={16} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></span>
            </button>

            {/* User Profile Info from High Density Mockup */}
            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                TM
              </div>
              <div className="hidden lg:block text-left">
                <h4 className="text-xs font-semibold text-slate-800">Totok Michael</h4>
                <p className="text-[9px] text-slate-400">tmichael20@gmail.com</p>
              </div>
            </div>

          </div>

        </header>

        {/* 3. DYNAMIC CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          
          {activeTab === 'dashboard' && (
            <DashboardPanel 
              onNavigate={setActiveTab} 
              onAddSessionClick={handleAddSessionTrigger}
              onAddMemberClick={handleAddMemberTrigger}
            />
          )}

          {activeTab === 'anggota' && (
            <AnggotaPanel />
          )}

          {activeTab === 'sessions' && (
            <SessionsPanel />
          )}

          {activeTab === 'materi' && (
            <MateriPanel />
          )}

          {activeTab === 'laporan' && (
            <LaporanPanel />
          )}

          {activeTab === 'help' && (
            <div className="space-y-6 max-w-4xl text-slate-700">
              <div>
                <h1 className="text-2xl font-display font-bold text-slate-900">Bantuan & Informasi Skema Database (ERD)</h1>
                <p className="text-sm text-slate-500 mt-1">Sistem ini diimplementasikan secara full-stack mengikuti diagram ERD yang Anda kirimkan.</p>
              </div>

              {/* ERD Table Mapping Breakdown */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Database size={18} className="text-blue-600" />
                  <span>Daftar Relasi Tabel PostgreSQL terpetakan</span>
                </h2>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <span className="font-mono font-bold text-blue-600 w-44 shrink-0">1. anggota</span>
                    <span className="text-slate-600 flex-1">
                      Entitas utama yang menyimpan rekap peserta latihan, terhubung dengan <strong className="text-slate-900">ketua_anggota_id</strong> (pemimpin), <strong className="text-slate-900">circle_id</strong> (lingkaran pembinaan), dan <strong className="text-slate-900">materi_id</strong> (silabus kurikulum aktif).
                    </span>
                  </div>

                  <div className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <span className="font-mono font-bold text-blue-600 w-44 shrink-0">2. sesi_pelatihan</span>
                    <span className="text-slate-600 flex-1">
                      Menjadwalkan waktu, tanggal, dan tempat training untuk materi tertentu. Mengkalkulasikan akumulasi jumlah kehadiran Laki-laki (<strong className="text-slate-900">l</strong>) dan Perempuan (<strong className="text-slate-900">p</strong>).
                    </span>
                  </div>

                  <div className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <span className="font-mono font-bold text-blue-600 w-44 shrink-0">3. absensi_master & detail_absensi</span>
                    <span className="text-slate-600 flex-1">
                      Mendokumentasikan jam datang serta keterangan kehadiran (<strong className="text-slate-900">Hadir, Sakit, Izin, Alpa</strong>) per anggota di setiap sesi training yang berjalan.
                    </span>
                  </div>

                  <div className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <span className="font-mono font-bold text-blue-600 w-44 shrink-0">4. target & ths</span>
                    <span className="text-slate-600 flex-1">
                      Menyimpan kuota target capaian kaderisasi L/P oleh Kor Koordinator Ketua (<strong className="text-gray-900">kor_ketua</strong>) serta membandingkannya dengan realisasi (<strong className="text-slate-900">hasil vs sisa</strong>).
                    </span>
                  </div>

                  <div className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <span className="font-mono font-bold text-blue-600 w-44 shrink-0">5. laporan_jml_sesi</span>
                    <span className="text-slate-600 flex-1">
                      Menyimpan rekap intensitas kedalaman sesi training per anggota (dilambangkan field <strong className="text-slate-900">a11, a12, a13, i1, aa, smpr, merek, i2</strong>).
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 p-5 rounded-xl flex items-start gap-3">
                <CheckCircle className="text-blue-600 mt-0.5" size={18} />
                <div>
                  <h3 className="font-bold text-blue-900 text-sm">Arsitektur Siap Migrasi</h3>
                  <p className="text-xs text-blue-800 mt-1 leading-relaxed">
                    Sistem ini disinkronkan secara internal menggunakan Express RESTful API sehingga sangat mudah untuk beralih menggunakan server eksternal PostgreSQL kapan pun Anda membutuhkan. Semua panggilan model divalidasi dengan TypeScript ketat.
                  </p>
                </div>
              </div>
            </div>
          )}

        </main>

      </div>

    </div>
  );
}
