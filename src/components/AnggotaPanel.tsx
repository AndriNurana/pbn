import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Edit2, 
  Trash2, 
  Phone, 
  Award, 
  User, 
  X, 
  Briefcase, 
  BookOpen, 
  Calendar,
  Check,
  ChevronDown
} from 'lucide-react';
import { Anggota, Circle, KetuaAnggota, Materi } from '../types';

interface PopulatedAnggota extends Anggota {
  circle_name: string;
  materi_name: string;
  ketua_anggota_name: string;
}

export default function AnggotaPanel() {
  const [members, setMembers] = useState<PopulatedAnggota[]>([]);
  const [circles, setCircles] = useState<Circle[]>([]);
  const [materis, setMateris] = useState<Materi[]>([]);
  const [ketuaAnggotas, setKetuaAnggotas] = useState<KetuaAnggota[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCircle, setSelectedCircle] = useState<number | 'all'>('all');
  const [selectedGender, setSelectedGender] = useState<'L' | 'P' | 'all'>('all');

  // Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    nama: '',
    jk: 'L' as 'L' | 'P',
    circle_id: 1,
    materi_id: 1,
    ketua_anggota_id: 1,
    mpu: '',
    usia: 21,
    reg: 0,
    pendidikan: 'S1 Teknik Informatika',
    pekerjaan: 'Mahasiswa',
    no_wa: '',
    grade: 'A',
    sari: 'Aktif'
  });

  // Details Modal State
  const [viewingMember, setViewingMember] = useState<PopulatedAnggota | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [membersRes, circlesRes, materisRes, ketuasRes] = await Promise.all([
        fetch('/api/members'),
        fetch('/api/circles'),
        fetch('/api/materis'),
        fetch('/api/ketua_anggotas')
      ]);

      const membersJson = await membersRes.json();
      const circlesJson = await circlesRes.json();
      const materisJson = await materisRes.json();
      const ketuasJson = await ketuasRes.json();

      if (membersJson.success) setMembers(membersJson.data);
      if (circlesJson.success) setCircles(circlesJson.data);
      if (materisJson.success) setMateris(materisJson.data);
      if (ketuasJson.success) setKetuaAnggotas(ketuasJson.data);
    } catch (err: any) {
      setError('Gagal memuat data dari database: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'circle_id' || name === 'materi_id' || name === 'ketua_anggota_id' || name === 'usia' || name === 'reg'
        ? Number(value)
        : value
    }));
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      nama: '',
      jk: 'L',
      circle_id: circles[0]?.id || 1,
      materi_id: materis[0]?.id || 1,
      ketua_anggota_id: ketuaAnggotas[0]?.id || 1,
      mpu: 'Ustadz Ridwan',
      usia: 21,
      reg: Math.floor(Math.random() * 9000) + 1000,
      pendidikan: 'S1',
      pekerjaan: 'Mahasiswa',
      no_wa: '',
      grade: 'A',
      sari: 'Aktif'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (member: PopulatedAnggota) => {
    setEditingId(member.id);
    setFormData({
      nama: member.nama,
      jk: member.jk,
      circle_id: member.circle_id,
      materi_id: member.materi_id,
      ketua_anggota_id: member.ketua_anggota_id,
      mpu: member.mpu,
      usia: member.usia,
      reg: member.reg,
      pendidikan: member.pendidikan,
      pekerjaan: member.pekerjaan,
      no_wa: member.no_wa,
      grade: member.grade,
      sari: member.sari
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/members/${editingId}` : '/api/members';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const json = await res.json();
      if (json.success) {
        setIsModalOpen(false);
        fetchData();
        alert(editingId ? 'Data anggota berhasil diperbarui.' : 'Anggota baru berhasil didaftarkan.');
      } else {
        alert('Gagal menyimpan: ' + json.error);
      }
    } catch (err: any) {
      alert('Error saat menyimpan: ' + err.message);
    }
  };

  const handleDelete = async (id: number, nama: string) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus anggota "${nama}"? Tindakan ini tidak dapat dibatalkan.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/members/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        fetchData();
        alert('Data anggota telah terhapus.');
      } else {
        alert('Gagal menghapus: ' + json.error);
      }
    } catch (err: any) {
      alert('Error saat menghapus: ' + err.message);
    }
  };

  // Filter and Search logic
  const filteredMembers = members.filter(m => {
    const matchesSearch = m.nama.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.pendidikan.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.pekerjaan.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCircle = selectedCircle === 'all' || m.circle_id === selectedCircle;
    const matchesGender = selectedGender === 'all' || m.jk === selectedGender;

    return matchesSearch && matchesCircle && matchesGender;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[500px]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 id="anggota-title" className="text-2xl font-display font-bold text-slate-900">Manajemen Data Anggota</h1>
          <p className="text-xs text-slate-500">Lihat, tambahkan, dan kelola data seluruh kader pelatihan terintegrasi PostgreSQL.</p>
        </div>
        <button 
          id="btn-tambah-anggota"
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer text-xs font-semibold shadow-sm shadow-blue-500/10"
        >
          <Plus size={14} />
          <span>Tambah Anggota</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm flex flex-col md:flex-row items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Cari nama, pendidikan, atau pekerjaan..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        {/* Filter dropdowns */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Circle Filter */}
          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-600">
            <Filter size={12} />
            <select 
              value={selectedCircle} 
              onChange={(e) => setSelectedCircle(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="bg-transparent focus:outline-none cursor-pointer pr-1 font-medium"
            >
              <option value="all">Semua Circle</option>
              {circles.map(c => (
                <option key={c.id} value={c.id}>{c.nama}</option>
              ))}
            </select>
          </div>

          {/* Gender Filter */}
          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-600">
            <Filter size={12} />
            <select 
              value={selectedGender} 
              onChange={(e) => setSelectedGender(e.target.value as 'L' | 'P' | 'all')}
              className="bg-transparent focus:outline-none cursor-pointer pr-1 font-medium"
            >
              <option value="all">Semua Gender</option>
              <option value="L">Laki-laki (L)</option>
              <option value="P">Perempuan (P)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid List of Members */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMembers.map(member => (
          <div 
            key={member.id} 
            className="bg-white border border-slate-200 rounded-xl p-4.5 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              {/* Top Row: Gender Avatar & Grade Badge */}
              <div className="flex justify-between items-start">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${
                  member.jk === 'L' ? 'bg-blue-50 text-blue-800' : 'bg-rose-50 text-rose-800'
                }`}>
                  {member.nama.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                    member.sari === 'Aktif' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {member.sari}
                  </span>
                  <span className="w-5.5 h-5.5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-mono font-bold text-slate-700">
                    {member.grade}
                  </span>
                </div>
              </div>

              {/* Name and Circle */}
              <div className="mt-3">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                  {member.nama}
                </h3>
                <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
                  {member.circle_name}
                </p>
              </div>

              {/* Info stats */}
              <div className="mt-3 space-y-1.5 border-t border-slate-50 pt-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <BookOpen size={12} className="text-slate-400" />
                  <span className="truncate">Materi: <span className="font-medium text-slate-700">{member.materi_name}</span></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <User size={12} className="text-slate-400" />
                  <span className="truncate">Ketua: <span className="font-medium text-slate-700">{member.ketua_anggota_name}</span></span>
                </div>
                {member.no_wa && (
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Phone size={12} className="text-slate-400" />
                    <span className="font-mono text-slate-600">{member.no_wa}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Footer */}
            <div className="flex items-center justify-between border-t border-slate-50 pt-3 mt-4">
              <button 
                onClick={() => setViewingMember(member)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-850 hover:underline cursor-pointer"
              >
                Detail Profil
              </button>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => openEditModal(member)}
                  className="p-1.5 text-slate-400 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                  title="Edit Anggota"
                >
                  <Edit2 size={12} />
                </button>
                <button 
                  onClick={() => handleDelete(member.id, member.nama)}
                  className="p-1.5 text-slate-400 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Hapus Anggota"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredMembers.length === 0 && (
          <div className="col-span-full bg-white border border-slate-200 rounded-xl py-12 px-4 text-center">
            <Users className="mx-auto text-slate-300 mb-3" size={40} />
            <h3 className="text-sm font-bold text-slate-700">Anggota Tidak Ditemukan</h3>
            <p className="text-xs text-slate-400 mt-1">Coba sesuaikan pencarian atau filter Anda saat ini.</p>
          </div>
        )}
      </div>

      {/* Profile Detail Modal */}
      {viewingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header background band */}
            <div className="bg-blue-600 h-20 relative">
              <button 
                onClick={() => setViewingMember(null)}
                className="absolute right-4 top-4 p-1.5 text-white/80 hover:text-white bg-black/20 hover:bg-black/30 rounded-full transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Profile Avatar overlapping header */}
            <div className="px-6 pb-6 relative text-slate-700">
              <div className="absolute -top-10 left-6 w-20 h-20 rounded-full border-4 border-white shadow-md bg-blue-100 text-blue-800 flex items-center justify-center text-2xl font-bold">
                {viewingMember.nama.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              
              <div className="pt-12">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-950">{viewingMember.nama}</h3>
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-800 font-mono text-[10px] font-semibold rounded-lg border border-blue-100">
                    No. Reg: {viewingMember.reg}
                  </span>
                </div>
                <p className="text-xs text-blue-600 font-semibold mt-0.5">{viewingMember.circle_name}</p>
                
                {/* Profile Grid Details */}
                <div className="grid grid-cols-2 gap-3.5 mt-5 border-t border-slate-100 pt-4.5 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Jenis Kelamin</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">
                      {viewingMember.jk === 'L' ? 'Laki-laki' : 'Perempuan'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Usia</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">{viewingMember.usia} Tahun</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Sari Kehadiran</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">{viewingMember.sari}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Grade Kelulusan</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block font-mono">{viewingMember.grade}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Pendidikan terakhir</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block truncate" title={viewingMember.pendidikan}>
                      {viewingMember.pendidikan}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Pekerjaan</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block truncate" title={viewingMember.pekerjaan}>
                      {viewingMember.pekerjaan}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Materi Pelatihan Saat Ini</span>
                    <span className="font-bold text-blue-600 mt-0.5 block">{viewingMember.materi_name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Ketua Anggota</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">{viewingMember.ketua_anggota_name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Murobbi / MPU</span>
                    <span className="font-semibold text-slate-800 mt-0.5 block">{viewingMember.mpu}</span>
                  </div>
                  {viewingMember.no_wa && (
                    <div className="col-span-2">
                      <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Nomor WhatsApp</span>
                      <span className="font-mono font-semibold text-slate-850 mt-0.5 block">{viewingMember.no_wa}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl relative overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-100 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-950">
                {editingId ? 'Edit Data Anggota' : 'Daftarkan Anggota Baru'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body Form */}
            <form onSubmit={handleSubmit} className="p-5 space-y-3.5 max-h-[75vh] overflow-y-auto text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-3.5">
                
                {/* Nama Lengkap */}
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Lengkap *</label>
                  <input 
                    type="text" 
                    name="nama" 
                    required
                    value={formData.nama} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Contoh: Muhammad Ali"
                  />
                </div>

                {/* Jenis Kelamin */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Jenis Kelamin *</label>
                  <select 
                    name="jk" 
                    value={formData.jk} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="L">Laki-laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>

                {/* Usia */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Usia (Tahun)</label>
                  <input 
                    type="number" 
                    name="usia" 
                    min="1"
                    value={formData.usia} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                {/* Circle */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Circle Pelatihan</label>
                  <select 
                    name="circle_id" 
                    value={formData.circle_id} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {circles.map(c => (
                      <option key={c.id} value={c.id}>{c.nama}</option>
                    ))}
                  </select>
                </div>

                {/* Materi */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Materi Saat Ini</label>
                  <select 
                    name="materi_id" 
                    value={formData.materi_id} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {materis.map(m => (
                      <option key={m.id} value={m.id}>{m.nama}</option>
                    ))}
                  </select>
                </div>

                {/* Ketua Anggota */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Ketua Anggota</label>
                  <select 
                    name="ketua_anggota_id" 
                    value={formData.ketua_anggota_id} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    {ketuaAnggotas.map(k => (
                      <option key={k.id} value={k.id}>{k.nama}</option>
                    ))}
                  </select>
                </div>

                {/* MPU / Murobbi */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Murobbi / MPU</label>
                  <input 
                    type="text" 
                    name="mpu" 
                    value={formData.mpu} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Contoh: Ustadz Ridwan"
                  />
                </div>

                {/* Pendidikan */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Pendidikan</label>
                  <input 
                    type="text" 
                    name="pendidikan" 
                    value={formData.pendidikan} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="S1 Teknik Elektro"
                  />
                </div>

                {/* Pekerjaan */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Pekerjaan</label>
                  <input 
                    type="text" 
                    name="pekerjaan" 
                    value={formData.pekerjaan} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Mahasiswa / UI/UX Designer"
                  />
                </div>

                {/* No WhatsApp */}
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">No WhatsApp</label>
                  <input 
                    type="text" 
                    name="no_wa" 
                    value={formData.no_wa} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Contoh: 081234567890"
                  />
                </div>

                {/* Grade */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Grade Kelulusan</label>
                  <select 
                    name="grade" 
                    value={formData.grade} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="A">Grade A</option>
                    <option value="B">Grade B</option>
                    <option value="C">Grade C</option>
                    <option value="D">Grade D</option>
                  </select>
                </div>

                {/* Sari Kehadiran */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Sari Kehadiran</label>
                  <select 
                    name="sari" 
                    value={formData.sari} 
                    onChange={handleInputChange}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Cukup">Cukup</option>
                    <option value="Pasif">Pasif</option>
                  </select>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4 mt-5">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-50 hover:text-slate-700 transition-colors cursor-pointer font-semibold"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer font-semibold shadow-sm shadow-blue-500/10"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
