import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Plus, 
  UserCheck, 
  Trash2, 
  X, 
  BookOpen, 
  AlertCircle,
  HelpCircle,
  Play
} from 'lucide-react';
import { SesiPelatihan, Materi, KetuaAnggota } from '../types';

interface PopulatedSesi extends SesiPelatihan {
  materi_name: string;
  ketua_anggota_name: string;
}

interface AttendanceRecord {
  anggota_id: number;
  nama: string;
  jk: 'L' | 'P';
  circle_name: string;
  jam_datang: string;
  ket: string; // Hadir, Sakit, Izin, Alpa
}

export default function SessionsPanel() {
  const [sessions, setSessions] = useState<PopulatedSesi[]>([]);
  const [materis, setMateris] = useState<Materi[]>([]);
  const [ketuaAnggotas, setKetuaAnggotas] = useState<KetuaAnggota[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    materi_id: 1,
    tanggal: new Date().toISOString().split('T')[0],
    jam: '16:00',
    tempat: '',
    ketua_anggota_id: 1,
    status: 'Draft' as 'Draft' | 'Berjalan' | 'Selesai' | 'Batal'
  });

  // Attendance interface states
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [activeSesi, setActiveSesi] = useState<PopulatedSesi | null>(null);
  const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>([]);
  const [savingAttendance, setSavingAttendance] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [sessionsRes, materisRes, ketuasRes] = await Promise.all([
        fetch('/api/sessions'),
        fetch('/api/materis'),
        fetch('/api/ketua_anggotas')
      ]);

      const sJson = await sessionsRes.json();
      const mJson = await materisRes.json();
      const kJson = await ketuasRes.json();

      if (sJson.success) setSessions(sJson.data);
      if (mJson.success) setMateris(mJson.data);
      if (kJson.success) setKetuaAnggotas(kJson.data);
    } catch (err: any) {
      setError('Gagal memuat data sesi: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const json = await res.json();
      if (json.success) {
        setIsCreateModalOpen(false);
        fetchData();
        alert('Sesi pelatihan baru berhasil dibuat!');
      } else {
        alert('Gagal membuat sesi: ' + json.error);
      }
    } catch (err: any) {
      alert('Error saat membuat sesi: ' + err.message);
    }
  };

  const openAttendanceModal = async (sesi: PopulatedSesi) => {
    try {
      setActiveSesi(sesi);
      const res = await fetch(`/api/sessions/${sesi.id}/attendance`);
      const json = await res.json();
      if (json.success) {
        setAttendanceList(json.data.attendance);
        setIsAttendanceModalOpen(true);
      } else {
        alert('Gagal mengambil data absensi: ' + json.error);
      }
    } catch (err: any) {
      alert('Error saat memuat lembar absensi: ' + err.message);
    }
  };

  const handleAttendanceChange = (anggotaId: number, field: 'ket' | 'jam_datang', value: string) => {
    setAttendanceList(prev => prev.map(item => {
      if (item.anggota_id === anggotaId) {
        return {
          ...item,
          [field]: value,
          // Auto fill arrival time to current hour if they are checked "Hadir"
          jam_datang: field === 'ket' && value === 'Hadir' && item.jam_datang === '00:00' 
            ? new Date().toTimeString().split(' ')[0].slice(0, 5) 
            : item.jam_datang
        };
      }
      return item;
    }));
  };

  const handleSaveAttendance = async () => {
    if (!activeSesi) return;
    try {
      setSavingAttendance(true);
      const res = await fetch(`/api/sessions/${activeSesi.id}/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attendance: attendanceList })
      });
      const json = await res.json();
      if (json.success) {
        setIsAttendanceModalOpen(false);
        fetchData();
        alert('Data absensi berhasil direkam! Status sesi diperbarui menjadi Selesai dan total kehadiran dihitung.');
      } else {
        alert('Gagal menyimpan absensi: ' + json.error);
      }
    } catch (err: any) {
      alert('Error saat menyimpan absensi: ' + err.message);
    } finally {
      setSavingAttendance(false);
    }
  };

  const handleDeleteSession = async (id: number, code: string) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus sesi ${code}? Data absensi terkait akan ikut terhapus.`)) {
      return;
    }
    try {
      const res = await fetch(`/api/sessions/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        fetchData();
        alert('Sesi pelatihan berhasil dihapus.');
      } else {
        alert('Gagal menghapus: ' + json.error);
      }
    } catch (err: any) {
      alert('Error saat menghapus: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[500px]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-slate-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 id="sessions-title" className="text-2xl font-display font-bold text-slate-900">Manajemen Sesi Pelatihan</h1>
          <p className="text-xs text-slate-500">Buat jadwal, monitor tempat, dan catat absensi kehadiran peserta secara terpusat.</p>
        </div>
        <button 
          onClick={() => {
            setFormData({
              materi_id: materis[0]?.id || 1,
              tanggal: new Date().toISOString().split('T')[0],
              jam: '16:00',
              tempat: '',
              ketua_anggota_id: ketuaAnggotas[0]?.id || 1,
              status: 'Draft'
            });
            setIsCreateModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer text-xs font-semibold shadow-sm shadow-blue-500/10"
        >
          <Plus size={14} />
          <span>Buat Sesi Baru</span>
        </button>
      </div>

      {/* Sessions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sessions.map(sesi => (
          <div 
            key={sesi.id} 
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between"
          >
            <div>
              {/* Top Row: Session Code & Status */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-lg">
                  {sesi.kode_sesi_pelatihan}
                </span>
                <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                  sesi.status === 'Selesai' ? 'bg-blue-50 text-blue-700' :
                  sesi.status === 'Berjalan' ? 'bg-blue-50 text-blue-700' :
                  sesi.status === 'Draft' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                }`}>
                  {sesi.status === 'Selesai' ? 'Selesai (Ended)' :
                   sesi.status === 'Berjalan' ? 'Berjalan (Running)' :
                   sesi.status === 'Draft' ? 'Draft' : 'Batal'}
                </span>
              </div>

              {/* Material Name */}
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <BookOpen size={16} className="text-blue-600" />
                <span className="line-clamp-1">{sesi.materi_name}</span>
              </h3>

              {/* Details List */}
              <div className="mt-3 space-y-1.5 border-t border-slate-50 pt-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Calendar size={12} className="text-slate-400" />
                  <span>Tanggal: <span className="font-semibold text-slate-700">{sesi.tanggal}</span></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock size={12} className="text-slate-400" />
                  <span>Waktu: <span className="font-semibold text-slate-700">{sesi.jam} WIB</span></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MapPin size={12} className="text-slate-400" />
                  <span className="truncate">Tempat: <span className="font-semibold text-slate-700">{sesi.tempat}</span></span>
                </div>
              </div>

              {/* Attendance Stats from ERD (L / P) */}
              {sesi.status === 'Selesai' && (
                <div className="bg-blue-50 border border-blue-100/50 rounded-lg p-2.5 mt-3 flex justify-around text-center text-xs">
                  <div>
                    <span className="text-blue-800 font-bold text-base block">{sesi.l}</span>
                    <span className="text-slate-500 text-[9px]">Laki-laki (L)</span>
                  </div>
                  <div className="w-px bg-blue-200"></div>
                  <div>
                    <span className="text-blue-800 font-bold text-base block">{sesi.p}</span>
                    <span className="text-slate-500 text-[9px]">Perempuan (P)</span>
                  </div>
                  <div className="w-px bg-blue-200"></div>
                  <div>
                    <span className="text-blue-800 font-bold text-base block">{sesi.l + sesi.p}</span>
                    <span className="text-slate-500 text-[9px]">Total Hadir</span>
                  </div>
                </div>
              )}
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-between border-t border-slate-50 pt-3 mt-4">
              <button 
                onClick={() => openAttendanceModal(sesi)}
                className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-850 bg-blue-50 hover:bg-blue-100 px-2.5 py-1.5 rounded-lg border border-blue-100 transition-colors cursor-pointer"
              >
                <UserCheck size={12} />
                <span>{sesi.status === 'Selesai' ? 'Edit Absensi Kehadiran' : 'Isi Kehadiran Peserta'}</span>
              </button>

              <button 
                onClick={() => handleDeleteSession(sesi.id, sesi.kode_sesi_pelatihan)}
                className="p-1.5 text-slate-400 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                title="Hapus Jadwal"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Attendance Modal (Lembar Presensi Master) */}
      {isAttendanceModalOpen && activeSesi && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-xl w-full max-w-3xl shadow-xl relative overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="bg-blue-600 p-5 text-white flex justify-between items-start">
              <div>
                <span className="text-xs font-mono font-bold bg-white/10 px-2 py-0.5 rounded">
                  {activeSesi.kode_sesi_pelatihan}
                </span>
                <h3 className="text-base font-bold mt-2">{activeSesi.materi_name}</h3>
                <p className="text-xs text-blue-200 mt-1 flex items-center gap-2">
                  <span>{activeSesi.tanggal}</span> • <span>{activeSesi.jam} WIB</span> • <span>{activeSesi.tempat}</span>
                </p>
              </div>
              <button 
                onClick={() => setIsAttendanceModalOpen(false)}
                className="p-1.5 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 rounded-full transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Modal Body - Members Table */}
            <div className="p-5 overflow-y-auto flex-1 text-xs">
              <div className="flex items-center gap-2 text-amber-800 bg-amber-50 border border-amber-100 p-2.5 rounded-lg mb-4 text-[11px]">
                <AlertCircle size={14} />
                <span>Mencatat "Hadir" akan menghitung kehadiran gender L/P otomatis untuk menyinkronkan laporan ths/target.</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] text-slate-400 uppercase font-bold">
                      <th className="py-2 pb-2.5 font-bold">Nama Peserta</th>
                      <th className="py-2 pb-2.5 font-bold text-center">Gndr</th>
                      <th className="py-2 pb-2.5 font-bold">Circle</th>
                      <th className="py-2 pb-2.5 font-bold text-center">Keterangan Kehadiran</th>
                      <th className="py-2 pb-2.5 font-bold text-right">Jam Datang</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {attendanceList.map(record => (
                      <tr key={record.anggota_id} className="hover:bg-slate-50/50">
                        <td className="py-2.5 font-bold text-slate-900">{record.nama}</td>
                        <td className="py-2.5 text-center">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            record.jk === 'L' ? 'bg-blue-50 text-blue-800' : 'bg-rose-50 text-rose-800'
                          }`}>
                            {record.jk}
                          </span>
                        </td>
                        <td className="py-2.5 text-xs text-slate-500">{record.circle_name}</td>
                        <td className="py-2.5">
                          <div className="flex items-center justify-center gap-1">
                            {['Hadir', 'Sakit', 'Izin', 'Alpa'].map(option => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => handleAttendanceChange(record.anggota_id, 'ket', option)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold cursor-pointer transition-colors ${
                                  record.ket === option 
                                    ? option === 'Hadir' ? 'bg-blue-600 text-white' :
                                      option === 'Sakit' ? 'bg-blue-400 text-white' :
                                      option === 'Izin' ? 'bg-amber-500 text-white' : 'bg-red-600 text-white'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                                }`}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </td>
                        <td className="py-2.5 text-right">
                          {record.ket === 'Hadir' ? (
                            <input 
                              type="text"
                              value={record.jam_datang}
                              onChange={(e) => handleAttendanceChange(record.anggota_id, 'jam_datang', e.target.value)}
                              className="w-14 px-1 py-0.5 text-xs border border-slate-200 rounded text-center font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                          ) : (
                            <span className="text-slate-300 font-mono text-xs">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Total Peserta Absen: {attendanceList.length} Orang
              </span>
              <div className="flex gap-2.5">
                <button 
                  type="button"
                  onClick={() => setIsAttendanceModalOpen(false)}
                  className="px-3.5 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer font-semibold"
                >
                  Batal
                </button>
                <button 
                  type="button"
                  onClick={handleSaveAttendance}
                  disabled={savingAttendance}
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer font-semibold shadow-sm flex items-center gap-1.5 shadow-blue-500/10"
                >
                  {savingAttendance ? 'Menyimpan...' : 'Simpan Presensi'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Session Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-950">Buat Jadwal Sesi Pelatihan</h3>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateSession} className="p-5 space-y-3.5 text-xs text-slate-700">
              {/* Materi Selection */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Materi Pelatihan *</label>
                <select 
                  value={formData.materi_id}
                  onChange={(e) => setFormData(prev => ({ ...prev, materi_id: Number(e.target.value) }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {materis.map(m => (
                    <option key={m.id} value={m.id}>{m.nama} ({m.sks} SKS)</option>
                  ))}
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tanggal *</label>
                  <input 
                    type="date"
                    required
                    value={formData.tanggal}
                    onChange={(e) => setFormData(prev => ({ ...prev, tanggal: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Jam Mulai *</label>
                  <input 
                    type="text"
                    required
                    value={formData.jam}
                    onChange={(e) => setFormData(prev => ({ ...prev, jam: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-center font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Contoh: 16:00"
                  />
                </div>
              </div>

              {/* Tempat */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tempat / Ruangan *</label>
                <input 
                  type="text"
                  required
                  value={formData.tempat}
                  onChange={(e) => setFormData(prev => ({ ...prev, tempat: e.target.value }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  placeholder="Contoh: Musholla Al-Ikhlas Lt. 2 UI"
                />
              </div>

              {/* Ketua Anggota */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Penanggung Jawab (Ketua)</label>
                <select 
                  value={formData.ketua_anggota_id}
                  onChange={(e) => setFormData(prev => ({ ...prev, ketua_anggota_id: Number(e.target.value) }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {ketuaAnggotas.map(k => (
                    <option key={k.id} value={k.id}>{k.nama}</option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status Sesi</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  <option value="Draft">Draft (Terjadwal)</option>
                  <option value="Berjalan">Berjalan (Sedang Training)</option>
                  <option value="Batal">Batal</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4 mt-5">
                <button 
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-3.5 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer font-semibold"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer font-semibold shadow-sm shadow-blue-500/10"
                >
                  Buat Sesi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
