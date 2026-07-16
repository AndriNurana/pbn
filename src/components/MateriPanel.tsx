import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  UserCheck, 
  Plus, 
  Award, 
  X, 
  Briefcase, 
  Phone, 
  Calendar,
  Layers,
  GraduationCap
} from 'lucide-react';
import { Materi, Pelatih } from '../types';

interface PopulatedPelatih extends Pelatih {
  materi_name: string;
}

export default function MateriPanel() {
  const [materis, setMateris] = useState<Materi[]>([]);
  const [trainers, setTrainers] = useState<PopulatedPelatih[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form Materi states
  const [isMateriModalOpen, setIsMateriModalOpen] = useState(false);
  const [materiForm, setMateriForm] = useState({
    nama: '',
    sks: 2,
    deskripsi: ''
  });

  // Form Pelatih states
  const [isTrainerModalOpen, setIsTrainerModalOpen] = useState(false);
  const [trainerForm, setTrainerForm] = useState({
    nama: '',
    materi_id: 1,
    jk: 'L' as 'L' | 'P',
    mpu: '',
    usia: 35,
    pendidikan: 'S1',
    pekerjaan: 'Dosen',
    no_wa: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [mRes, tRes] = await Promise.all([
        fetch('/api/materials'),
        fetch('/api/trainers')
      ]);

      const mJson = await mRes.json();
      const tJson = await tRes.json();

      if (mJson.success) setMateris(mJson.data);
      if (tJson.success) setTrainers(tJson.data);
    } catch (err: any) {
      setError('Gagal memuat data kurikulum: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMateri = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/materials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(materiForm)
      });
      const json = await res.json();
      if (json.success) {
        setIsMateriModalOpen(false);
        fetchData();
        alert('Materi pelatihan baru berhasil ditambahkan!');
      } else {
        alert('Gagal menambah materi: ' + json.error);
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  };

  const handleCreateTrainer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/trainers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trainerForm)
      });
      const json = await res.json();
      if (json.success) {
        setIsTrainerModalOpen(false);
        fetchData();
        alert('Pelatih baru berhasil didaftarkan!');
      } else {
        alert('Gagal menambah pelatih: ' + json.error);
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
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
    <div className="space-y-10 text-slate-700">
      
      {/* 1. SECTION MATERI (CURRICULUM) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 id="materi-title" className="text-base font-display font-bold text-slate-900 flex items-center gap-2">
              <BookOpen size={18} className="text-blue-600" />
              <span>Silabus & Materi Pelatihan</span>
            </h2>
            <p className="text-xs text-slate-500">Daftar muatan kurikulum wajib yang ditempuh oleh setiap peserta pelatihan.</p>
          </div>
          <button 
            onClick={() => {
              setMateriForm({ nama: '', sks: 2, deskripsi: '' });
              setIsMateriModalOpen(true);
            }}
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer text-xs font-semibold shadow-sm shadow-blue-500/10 w-full sm:w-auto"
          >
            <Plus size={14} />
            <span>Tambah Materi</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {materis.map(m => (
            <div key={m.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2.5">
                  <span className="p-1.5 bg-blue-50 text-blue-700 rounded-lg">
                    <Layers size={14} />
                  </span>
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-mono text-[10px] font-bold rounded">
                    {m.sks} SKS
                  </span>
                </div>
                <h3 className="text-xs font-bold text-slate-900 line-clamp-1">{m.nama}</h3>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed line-clamp-3">
                  {m.deskripsi || 'Belum ada deskripsi mendalam untuk silabus materi ini.'}
                </p>
              </div>
              <div className="text-[9px] text-slate-400 font-mono mt-3.5 pt-2.5 border-t border-slate-50 flex justify-between">
                <span>ID Materi: #{m.id}</span>
                <span>Terbit: {m.created_at}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. SECTION PELATIH (TRAINERS) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 id="pelatih-title" className="text-base font-display font-bold text-slate-900 flex items-center gap-2">
              <UserCheck size={18} className="text-blue-600" />
              <span>Daftar Pelatih & Instruktur</span>
            </h2>
            <p className="text-xs text-slate-500">Murobbi, pakar, dan pelatih bersertifikasi pengampu materi training.</p>
          </div>
          <button 
            onClick={() => {
              setTrainerForm({
                nama: '',
                materi_id: materis[0]?.id || 1,
                jk: 'L',
                mpu: 'Ustadz Amri',
                usia: 35,
                pendidikan: 'S2',
                pekerjaan: 'Dosen',
                no_wa: ''
              });
              setIsTrainerModalOpen(true);
            }}
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer text-xs font-semibold shadow-sm shadow-blue-500/10 w-full sm:w-auto"
          >
            <Plus size={14} />
            <span>Daftarkan Pelatih</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trainers.map(t => (
            <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex gap-3.5">
              {/* Left Profile Initials */}
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs shrink-0 border border-slate-200">
                {t.nama.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>

              {/* Right Details */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <div>
                  <h3 className="text-xs font-bold text-slate-900 truncate">{t.nama}</h3>
                  <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-700 text-[9px] font-bold rounded mt-0.5">
                    Spesialis: {t.materi_name}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-500 pt-1.5 border-t border-slate-50">
                  <div className="flex items-center gap-1">
                    <GraduationCap size={12} className="text-slate-400 shrink-0" />
                    <span className="truncate">{t.pendidikan}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase size={12} className="text-slate-400 shrink-0" />
                    <span className="truncate">{t.pekerjaan}</span>
                  </div>
                  {t.no_wa && (
                    <div className="col-span-2 flex items-center gap-1 pt-0.5">
                      <Phone size={12} className="text-slate-400 shrink-0" />
                      <span className="font-mono text-slate-600 text-[10px]">{t.no_wa}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Materi Modal */}
      {isMateriModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-950">Tambah Materi Pelatihan</h3>
              <button 
                onClick={() => setIsMateriModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateMateri} className="p-5 space-y-3.5 text-xs text-slate-700">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Materi / Silabus *</label>
                <input 
                  type="text"
                  required
                  value={materiForm.nama}
                  onChange={(e) => setMateriForm(prev => ({ ...prev, nama: e.target.value }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  placeholder="Contoh: Manajemen Konflik Organisasi"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Bobot SKS *</label>
                <input 
                  type="number"
                  required
                  min="1"
                  max="10"
                  value={materiForm.sks}
                  onChange={(e) => setMateriForm(prev => ({ ...prev, sks: Number(e.target.value) }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Deskripsi Ringkas Silabus</label>
                <textarea 
                  value={materiForm.deskripsi}
                  onChange={(e) => setMateriForm(prev => ({ ...prev, deskripsi: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-[11px]"
                  placeholder="Terangkan tujuan instruksional umum materi..."
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4 mt-5">
                <button 
                  type="button"
                  onClick={() => setIsMateriModalOpen(false)}
                  className="px-3.5 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer font-semibold"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer font-semibold shadow-sm shadow-blue-500/10"
                >
                  Simpan Materi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Pelatih Modal */}
      {isTrainerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-950">Daftarkan Pelatih Baru</h3>
              <button 
                onClick={() => setIsTrainerModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateTrainer} className="p-5 space-y-3.5 text-xs text-slate-700">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Lengkap & Gelar *</label>
                <input 
                  type="text"
                  required
                  value={trainerForm.nama}
                  onChange={(e) => setTrainerForm(prev => ({ ...prev, nama: e.target.value }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  placeholder="Ust. Faisal Amri, Lc."
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Jenis Kelamin *</label>
                  <select 
                    value={trainerForm.jk}
                    onChange={(e) => setTrainerForm(prev => ({ ...prev, jk: e.target.value as any }))}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="L">Laki-laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Usia (Tahun)</label>
                  <input 
                    type="number"
                    value={trainerForm.usia}
                    onChange={(e) => setTrainerForm(prev => ({ ...prev, usia: Number(e.target.value) }))}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Materi Pengajaran Utama *</label>
                <select 
                  value={trainerForm.materi_id}
                  onChange={(e) => setTrainerForm(prev => ({ ...prev, materi_id: Number(e.target.value) }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  {materis.map(m => (
                    <option key={m.id} value={m.id}>{m.nama}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Pendidikan Terakhir</label>
                  <input 
                    type="text"
                    value={trainerForm.pendidikan}
                    onChange={(e) => setTrainerForm(prev => ({ ...prev, pendidikan: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="S2 Syariah"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Pekerjaan</label>
                  <input 
                    type="text"
                    value={trainerForm.pekerjaan}
                    onChange={(e) => setTrainerForm(prev => ({ ...prev, pekerjaan: e.target.value }))}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Penceramah / Konsultan"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nomor WhatsApp</label>
                <input 
                  type="text"
                  value={trainerForm.no_wa}
                  onChange={(e) => setTrainerForm(prev => ({ ...prev, no_wa: e.target.value }))}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  placeholder="0811223344"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4 mt-5">
                <button 
                  type="button"
                  onClick={() => setIsTrainerModalOpen(false)}
                  className="px-3.5 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer font-semibold"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer font-semibold shadow-sm shadow-blue-500/10"
                >
                  Daftarkan Pelatih
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
