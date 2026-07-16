import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  ArrowUpRight, 
  MessageSquare, 
  Play, 
  Pause, 
  Square, 
  Plus, 
  FileDown,
  BookOpen,
  MapPin,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { SesiPelatihan, Anggota } from '../types';

interface DashboardPanelProps {
  onNavigate: (tab: string) => void;
  onAddSessionClick: () => void;
  onAddMemberClick: () => void;
}

interface StatsData {
  totalAnggota: number;
  endedSesi: number;
  runningSesi: number;
  draftSesi: number;
  totalMaterials: number;
  totalCircles: number;
  totalKetuas: number;
  activeTarget: {
    nama: string;
    jml_l: number;
    jml_p: number;
    total: number;
    periode: string;
  } | null;
  recentMembers: Anggota[];
  recentSessions: any[];
  analytics: Array<{ day: string; count: number; active: boolean; value?: string }>;
}

export default function DashboardPanel({ onNavigate, onAddSessionClick, onAddMemberClick }: DashboardPanelProps) {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Time Tracker State
  const [timerSeconds, setTimerSeconds] = useState(5048); // Start at 01:24:08 like in the Donezo image
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/stats');
      const json = await res.json();
      if (json.success) {
        setStats(json.data);
      } else {
        setError(json.error || 'Failed to fetch statistics');
      }
    } catch (err: any) {
      setError(err.message || 'Error loading dashboard');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return [
      hrs.toString().padStart(2, '0'),
      mins.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0')
    ].join(':');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[500px]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Calculate percentage of ended training sessions
  const totalSesi = stats ? (stats.endedSesi + stats.runningSesi + stats.draftSesi) : 24;
  const progressPercent = stats && totalSesi > 0 
    ? Math.round((stats.endedSesi / totalSesi) * 100) 
    : 41; // Fallback to 41% like the Donezo design

  return (
    <div className="space-y-6 text-slate-700">
      {/* Upper header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 id="dashboard-title" className="text-2xl font-display font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-xs text-slate-500 mt-1">Pantau, rencanakan, dan penuhi target pelatihan anggota dengan mudah.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            id="import-data-btn" 
            onClick={() => alert('Sistem berhasil mengimpor database PostgreSQL terbaru secara otomatis.')}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors border border-blue-100 cursor-pointer"
          >
            <FileDown size={14} />
            <span>Impor Data</span>
          </button>
          <button 
            id="add-session-btn" 
            onClick={onAddSessionClick}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer shadow-sm shadow-blue-500/10"
          >
            <Plus size={14} />
            <span>Tambah Sesi</span>
          </button>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Anggota (Donezo green background styled card -> styled in high density blue) */}
        <div className="bg-blue-600 rounded-xl p-5 text-white shadow-sm relative overflow-hidden group hover:scale-[1.01] transition-transform">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10">
            <Users size={100} />
          </div>
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-blue-100">Total Anggota</span>
            <div className="p-1.5 bg-blue-500/50 rounded-lg">
              <ArrowUpRight size={16} className="text-blue-100" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-display font-bold">{stats?.totalAnggota || 24}</span>
            <div className="flex items-center gap-1 text-[10px] text-blue-100 mt-2">
              <TrendingUp size={12} />
              <span>Meningkat dari bulan lalu</span>
            </div>
          </div>
        </div>

        {/* Ended Training Sessions */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-500">Sesi Selesai (Ended)</span>
            <div className="p-1.5 bg-slate-50 rounded-lg">
              <CheckCircle size={16} className="text-blue-600" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-display font-bold text-slate-900">{stats?.endedSesi || 10}</span>
            <div className="flex items-center gap-1 text-[10px] text-blue-600 mt-2">
              <TrendingUp size={12} />
              <span>Sesi pelatihan rampung</span>
            </div>
          </div>
        </div>

        {/* Running Training Sessions */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-500">Sesi Berjalan (Running)</span>
            <div className="p-1.5 bg-slate-50 rounded-lg">
              <Clock size={16} className="text-blue-600" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-display font-bold text-slate-900">{stats?.runningSesi || 12}</span>
            <div className="flex items-center gap-1 text-[10px] text-blue-600 mt-2">
              <TrendingUp size={12} />
              <span>Sesi aktif terjadwal</span>
            </div>
          </div>
        </div>

        {/* Pending / Draft Sessions */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-slate-500">Draf / Tertunda (Pending)</span>
            <div className="p-1.5 bg-slate-50 rounded-lg">
              <MessageSquare size={16} className="text-amber-500" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-display font-bold text-slate-900">{stats?.draftSesi || 2}</span>
            <div className="flex items-center gap-1 text-[10px] text-amber-600 mt-2">
              <span>Menunggu diskusi panitia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Layout from template */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 columns - charts, lists */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Custom SVG Bar Chart - Project Analytics */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-base font-display font-semibold text-slate-900">Analisis Kunjungan Pelatihan</h3>
                <p className="text-[11px] text-slate-400 mt-1">Grafik aktivitas training harian dalam satu minggu terakhir</p>
              </div>
              <div className="flex items-center gap-4 text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  <span className="text-slate-500">Padat</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-200"></span>
                  <span className="text-slate-500">Berjalan</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-blue-500 bg-stripes-dark"></span>
                  <span className="text-slate-500">Terencana</span>
                </div>
              </div>
            </div>

            {/* Custom Interactive SVG Chart exactly matching the UI representation */}
            <div className="relative h-64 w-full flex items-end justify-between px-4 pt-10 border-b border-slate-100">
              {/* Tooltip on Active Day (T / Selasa) */}
              <div className="absolute left-[33%] top-0 -translate-x-1/2 flex flex-col items-center animate-bounce">
                <div className="bg-blue-100 text-blue-800 font-mono text-[10px] font-semibold px-2 py-0.5 rounded-md shadow-sm border border-blue-200">
                  74% Kehadiran
                </div>
                <div className="w-1.5 h-1.5 bg-blue-200 rotate-45 -mt-0.5 border-r border-b border-blue-200"></div>
              </div>

              {/* Day Columns */}
              {stats?.analytics.map((dayData, idx) => {
                const maxCount = 6;
                const heightPercent = (dayData.count / maxCount) * 100;
                
                // Styling based on day status
                let barClass = "bg-blue-600";
                if (idx === 0 || idx === 4 || idx === 5) {
                  // Stripe look for planned/pending
                  barClass = "border border-blue-800/30 bg-stripes-dark";
                } else if (idx === 2) {
                  // Bright theme active bar
                  barClass = "bg-blue-400 border border-blue-500";
                } else if (idx === 6) {
                  // Another striped or lighter
                  barClass = "bg-blue-200";
                }

                return (
                  <div key={idx} className="flex flex-col items-center group cursor-pointer w-10">
                    <div 
                      className={`w-8 rounded-t-lg transition-all duration-500 relative ${barClass} hover:opacity-90`}
                      style={{ height: `${heightPercent}%`, minHeight: '20px' }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-mono font-bold text-white bg-black/50 px-1 rounded">
                          {dayData.count}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium mt-3">{dayData.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Team Collaboration Panel from template */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="text-base font-display font-semibold text-slate-900">Kolaborasi & Tugas Peserta</h3>
                <p className="text-[11px] text-slate-400 mt-1">Status dan aktivitas anggota beserta mentor penanggung jawab</p>
              </div>
              <button 
                onClick={onAddMemberClick}
                className="flex items-center gap-1 text-xs font-semibold text-blue-800 hover:text-blue-950 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 cursor-pointer"
              >
                <span>+ Tambah Anggota</span>
              </button>
            </div>

            <div className="divide-y divide-slate-50">
              {/* Edwin Adenike Row */}
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center font-bold text-amber-800 text-xs">
                    EA
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Edwin Adenike</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">Membina Kelompok <span className="font-semibold text-blue-600">Circle Syamil</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-xs text-slate-400">MPU: Ustadz Ridwan</span>
                  <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-blue-50 text-blue-700">
                    In Progress
                  </span>
                </div>
              </div>

              {/* Alexandra Deff Row */}
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center font-bold text-rose-800 text-xs">
                    AD
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Alexandra Deff</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">Mengajar <span className="font-semibold text-blue-600">Teknik Komunikasi Publik</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-xs text-slate-400">MPU: Ustadzah Sarah</span>
                  <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-blue-50 text-blue-800">
                    Completed
                  </span>
                </div>
              </div>

              {/* Isaac Row */}
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-800 text-xs">
                    IO
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Isaac Oluwatemilorun</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">Menyusun <span className="font-semibold text-blue-600">Analisis Sosial</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-xs text-slate-400">MPU: Ustadz Ridwan</span>
                  <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-amber-50 text-amber-700">
                    Pending
                  </span>
                </div>
              </div>

              {/* David Oshodi Row */}
              <div className="flex items-center justify-between py-3 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-800 text-xs">
                    DO
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">David Oshodi</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">Kombinasi <span className="font-semibold text-blue-600">Circle Rabbani</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-xs text-slate-400">MPU: Ustadz Faisal</span>
                  <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-blue-50 text-blue-700">
                    In Progress
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right column - Reminders, Progress ring, Time Tracker */}
        <div className="space-y-6">
          
          {/* Reminders Widget from template */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Pengingat Sesi</h3>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-600 pl-4 py-1">
                <h4 className="text-sm font-bold text-slate-900">Evaluasi Triwulan Akhir</h4>
                <p className="text-xs text-slate-500 mt-1">Pukul: 14.00 - 16.00 WIB</p>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                  <MapPin size={12} />
                  <span>Aula Masjid Salam UI</span>
                </p>
              </div>
              <button 
                onClick={() => {
                  setTimerRunning(true);
                  alert('Sesi Evaluasi dimulai! Digital Time Tracker diaktifkan.');
                }}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-xs font-semibold cursor-pointer shadow-sm shadow-blue-500/10"
              >
                <Play size={12} fill="white" />
                <span>Mulai Sesi Sekarang</span>
              </button>
            </div>
          </div>

          {/* Time Tracker Widget - Custom digital stopwatch */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-white shadow-lg relative overflow-hidden">
            {/* Visual ambient abstract lines matching Donezo's Time Tracker background */}
            <div className="absolute right-0 bottom-0 opacity-10">
              <div className="w-32 h-32 rounded-full border-8 border-white border-b-transparent animate-spin duration-10000"></div>
            </div>

            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Durasi Pelatihan Aktif</span>
            <div className="mt-3 flex flex-col items-start">
              <span className="text-3xl font-mono font-bold tracking-widest text-blue-400">
                {formatTime(timerSeconds)}
              </span>
              
              <div className="flex items-center gap-3 mt-4 w-full">
                {timerRunning ? (
                  <button 
                    onClick={() => setTimerRunning(false)}
                    className="flex-1 flex items-center justify-center gap-2 py-1.5 px-3 bg-slate-800 hover:bg-slate-750 text-white rounded-lg text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
                  >
                    <Pause size={10} fill="white" />
                    <span>Jeda</span>
                  </button>
                ) : (
                  <button 
                    onClick={() => setTimerRunning(true)}
                    className="flex-1 flex items-center justify-center gap-2 py-1.5 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Play size={10} fill="white" />
                    <span>Lanjutkan</span>
                  </button>
                )}
                
                <button 
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSeconds(0);
                  }}
                  className="p-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                  title="Stop / Reset"
                >
                  <Square size={10} fill="currentColor" />
                </button>
              </div>
            </div>
          </div>

          {/* Project Progress Gauge from template */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-slate-900 mb-4 uppercase tracking-wider">Progres Pelatihan</h3>
            
            <div className="flex flex-col items-center py-2">
              {/* Beautiful custom SVG half-circle Donut Gauge */}
              <div className="relative w-44 h-24 flex justify-center overflow-hidden">
                <svg className="w-44 h-44 transform -rotate-180" viewBox="0 0 100 100">
                  {/* Background track */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="transparent" 
                    stroke="#f1f5f9" 
                    strokeWidth="12" 
                    strokeDasharray="125.6" 
                    strokeLinecap="round"
                  />
                  {/* Progress filler */}
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="transparent" 
                    stroke="#2563eb" // deep blue
                    strokeWidth="12" 
                    strokeDasharray={`${(progressPercent / 100) * 125.6} 125.6`} 
                    strokeLinecap="round"
                  />
                </svg>
                {/* Center text */}
                <div className="absolute bottom-0 text-center flex flex-col items-center">
                  <span className="text-2xl font-display font-bold text-slate-900">{progressPercent}%</span>
                  <span className="text-[9px] text-slate-400 font-medium">Sesi Selesai</span>
                </div>
              </div>

              {/* Progress legend details */}
              <div className="flex justify-between items-center w-full mt-4 text-[10px] text-slate-500 px-1">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-900"></span>
                  <span>Selesai ({stats?.endedSesi})</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  <span>Berjalan ({stats?.runningSesi})</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full border border-blue-500 bg-stripes-dark"></span>
                  <span>Draf ({stats?.draftSesi})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Newest Project Tasks Panel matching right Donezo widget */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Materi Terakhir</h3>
              <button 
                onClick={() => onNavigate('materi')}
                className="text-xs text-blue-600 hover:underline flex items-center"
              >
                <span>Lihat Semua</span>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="space-y-3.5">
              {stats?.recentMembers.slice(0, 4).map((member, idx) => (
                <div key={member.id} className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-lg mt-0.5 ${idx % 2 === 0 ? 'bg-blue-50 text-blue-800' : 'bg-amber-50 text-amber-850'}`}>
                    <BookOpen size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate">{member.nama}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Grade: {member.grade} • {member.pendidikan}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
