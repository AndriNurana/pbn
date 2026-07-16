import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Target, 
  TrendingUp, 
  CheckCircle, 
  AlertCircle,
  HelpCircle,
  BarChart,
  Grid
} from 'lucide-react';
import { Target as TargetType, Ths, LaporanJmlSesi } from '../types';

interface PopulatedLaporanJmlSesi extends LaporanJmlSesi {
  anggota_name: string;
  kor_ketua_name: string;
}

export default function LaporanPanel() {
  const [targets, setTargets] = useState<TargetType[]>([]);
  const [ths, setThs] = useState<Ths[]>([]);
  const [laporanSesi, setLaporanSesi] = useState<PopulatedLaporanJmlSesi[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [tRes, thsRes, lRes] = await Promise.all([
        fetch('/api/targets'),
        fetch('/api/ths'),
        fetch('/api/laporan_jml_sesi')
      ]);

      const tJson = await tRes.json();
      const thsJson = await thsRes.json();
      const lJson = await lRes.json();

      if (tJson.success) setTargets(tJson.data);
      if (thsJson.success) setThs(thsJson.data);
      if (lJson.success) setLaporanSesi(lJson.data);
    } catch (err: any) {
      setError('Gagal memuat data laporan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[500px]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Active target calculations
  const activeTarget = targets[0];
  const activeThs = ths[0];

  const pctHasil = activeTarget && activeThs 
    ? Math.round((activeThs.hasil / activeTarget.total) * 100) 
    : 80;

  return (
    <div className="space-y-6 text-slate-700">
      
      {/* Header */}
      <div>
        <h1 id="laporan-title" className="text-2xl font-display font-bold text-slate-900">Target & Laporan Sesi Pelatihan</h1>
        <p className="text-xs text-slate-500">Analisis pencapaian kuota peserta pelatihan (ERD Target & THS) dan rekap jumlah sesi detail per anggota.</p>
      </div>

      {/* Target & THS Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Active Target Quota Details */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm lg:col-span-2 space-y-3.5">
          <div className="flex items-center gap-2 text-blue-600">
            <Target size={20} />
            <h2 className="text-sm font-bold text-slate-900">
              {activeTarget?.nama || 'Target Pelatihan Q1 2026'}
            </h2>
          </div>

          <p className="text-xs text-slate-500">
            Target kuota dirancang oleh Koordinator Ketua Anggota (Kor Ketua) untuk memetakan jumlah ideal kader Laki-laki (L) dan Perempuan (P) dalam periode aktif.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Target Laki-laki</span>
              <span className="text-lg font-display font-bold text-slate-900 mt-0.5 block">
                {activeTarget?.jml_l || 15} <span className="text-xs font-normal text-slate-400">Orang</span>
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Target Perempuan</span>
              <span className="text-lg font-display font-bold text-slate-900 mt-0.5 block">
                {activeTarget?.jml_p || 15} <span className="text-xs font-normal text-slate-400">Orang</span>
              </span>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100/50">
              <span className="text-[10px] text-blue-700 block font-bold uppercase tracking-wider">Total Target</span>
              <span className="text-lg font-display font-bold text-blue-900 mt-0.5 block">
                {activeTarget?.total || 30} <span className="text-xs font-bold text-blue-700">Orang</span>
              </span>
            </div>
          </div>
        </div>

        {/* THS Achievement (Target History Score) */}
        <div className="bg-blue-600 rounded-xl p-5 text-white shadow-md shadow-blue-500/10 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-100">Hasil & Sisa (THS)</span>
              <span className="px-2 py-0.5 bg-blue-700 text-blue-100 text-[9px] font-mono rounded">
                Periode: {activeTarget?.periode || 'Q1 2026'}
              </span>
            </div>

            <div className="mt-3">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-display font-bold">{activeThs?.hasil || 24}</span>
                <span className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Kader Tercapai</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-blue-100 mt-1">
                <span>Tersisa kuota:</span>
                <span className="font-bold text-white bg-blue-800 px-1.5 py-0.5 rounded text-[10px]">
                  {activeThs?.sisa || 6} Orang lagi
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-blue-500/40 pt-3">
            <div className="flex justify-between text-[11px] text-blue-100 mb-1.5 font-bold">
              <span>Progres Capaian</span>
              <span>{pctHasil}%</span>
            </div>
            <div className="w-full bg-blue-800/60 rounded-full h-1.5">
              <div className="bg-white h-1.5 rounded-full" style={{ width: `${pctHasil}%` }}></div>
            </div>
          </div>
        </div>

      </div>

      {/* Laporan Jumlah Sesi Detail per Anggota (laporan_jml_sesi) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3.5">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2 text-slate-900">
            <BarChart size={18} className="text-blue-600" />
            <h2 className="text-sm font-bold text-slate-950">Laporan Intensitas Jumlah Sesi per Peserta</h2>
          </div>
          <span className="text-[9px] bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded font-mono font-bold">
            Tabel Laporan Jml Sesi ERD
          </span>
        </div>

        <p className="text-xs text-slate-500">
          Statistik rinci jumlah kehadiran sesi pelatihan yang dipilah berdasarkan kode kurikulum (a11, a12, a13) serta sub-materi (i1, aa, smpr, merek, i2) untuk menilai kedalaman partisipasi.
        </p>

        <div className="overflow-x-auto pt-1">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] text-slate-400 uppercase font-bold">
                <th className="py-2 pb-2.5">Peserta</th>
                <th className="py-2 pb-2.5">Korwil Ketua</th>
                <th className="py-2 pb-2.5 text-center bg-slate-50">a11</th>
                <th className="py-2 pb-2.5 text-center bg-slate-50">a12</th>
                <th className="py-2 pb-2.5 text-center bg-slate-50">a13</th>
                <th className="py-2 pb-2.5 text-center">i1</th>
                <th className="py-2 pb-2.5 text-center">aa</th>
                <th className="py-2 pb-2.5 text-center">smpr</th>
                <th className="py-2 pb-2.5 text-center">merek</th>
                <th className="py-2 pb-2.5 text-center">i2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
              {laporanSesi.map(row => (
                <tr key={row.id} className="hover:bg-slate-50/50">
                  <td className="py-2.5 font-bold text-slate-900">{row.anggota_name}</td>
                  <td className="py-2.5 text-xs text-slate-500">{row.kor_ketua_name}</td>
                  <td className="py-2.5 text-center bg-slate-50/50 font-mono font-bold text-blue-700">{row.a11} Sesi</td>
                  <td className="py-2.5 text-center bg-slate-50/50 font-mono font-bold text-blue-700">{row.a12} Sesi</td>
                  <td className="py-2.5 text-center bg-slate-50/50 font-mono font-bold text-blue-700">{row.a13} Sesi</td>
                  <td className="py-2.5 text-center font-mono text-slate-600">{row.i1}</td>
                  <td className="py-2.5 text-center font-mono text-slate-600">{row.aa}</td>
                  <td className="py-2.5 text-center font-mono text-slate-600">{row.smpr}</td>
                  <td className="py-2.5 text-center font-mono text-slate-600">{row.merek}</td>
                  <td className="py-2.5 text-center font-mono text-slate-600">{row.i2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
