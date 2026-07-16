/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Core database types reflecting the ERD

export interface User {
  id: number;
  username: string;
  created_at: string;
}

export interface Role {
  id: number;
  nama: string;
  user_id: number;
}

export interface Permission {
  users_id: number;
  roles_id: number;
}

export interface Circle {
  id: number;
  nama: string;
  deskripsi: string;
}

export interface KorKetua {
  id: number;
  nama: string;
  kampus: string;
  created_at: string;
}

export interface KetuaAnggota {
  id: number;
  nama: string;
  jk: 'L' | 'P';
  mpu: string;
  usia: number;
  reg: number;
  pendidikan: string;
  pekerjaan: string;
  no_wa: string;
  created_at: string;
  update_at: string;
}

export interface Pelatih {
  id: number;
  materi_id: number;
  nama: string;
  jk: 'L' | 'P';
  mpu: string;
  usia: number;
  pendidikan: string;
  pekerjaan: string;
  no_wa: string;
  created_at: string;
  update_at: string;
}

export interface Materi {
  id: number;
  nama: string;
  sks: number;
  deskripsi: string;
  created_at: string;
}

export interface Target {
  id: number;
  kor_ketua_id: number;
  nama: string;
  jml_l: number;
  jml_p: number;
  total: number;
  periode: string;
  created_at: string;
  update_at: string;
}

export interface Ths {
  id: number;
  target_id: number;
  kor_ketua_id: number;
  hasil: number;
  sisa: number;
  created_at: string;
}

export interface LaporanSko {
  id: number;
  pelatih_id: number;
  kor_ketua_id: number;
  ketua_anggota_id: number;
  anggota_id: number;
}

export interface LaporanJmlSesi {
  id: number;
  kor_ketua_id: number;
  anggota_id: number;
  a11: number;
  a12: number;
  a13: number;
  i1: number;
  aa: number;
  smpr: number;
  merek: number;
  i2: number;
}

export interface Anggota {
  id: number;
  ketua_anggota_id: number;
  circle_id: number;
  materi_id: number;
  user_id: number;
  nama: string;
  jk: 'L' | 'P';
  mpu: string;
  usia: number;
  reg: number;
  pendidikan: string;
  pekerjaan: string;
  no_wa: string;
  grade: string;
  sari: string;
  created_at: string;
  update_at: string;
}

export interface SesiPelatihan {
  id: number;
  kode_sesi_pelatihan: string;
  ketua_anggota_id: number;
  materi_id: number;
  tanggal: string; // YYYY-MM-DD
  jam: string; // HH:MM
  tempat: string;
  l: number; // Laki-laki attendance target/count
  p: number; // Perempuan attendance target/count
  status: 'Draft' | 'Berjalan' | 'Selesai' | 'Batal';
  created_at: string;
  update_at: string;
}

export interface AbsensiMaster {
  id: number;
  sesi_pelatihan_id: number;
  tanggal: string;
  created_at: string;
}

export interface DetailAbsensi {
  id: number;
  absensi_master_id: number;
  anggota_id: number;
  jam_datang: string; // HH:MM
  ket: string; // Keterangan (Hadir, Sakit, Izin, Alpa)
}
