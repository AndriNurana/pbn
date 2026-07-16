import fs from 'fs';
import path from 'path';
import {
  Anggota,
  SesiPelatihan,
  Materi,
  Pelatih,
  KetuaAnggota,
  KorKetua,
  Circle,
  Target,
  Ths,
  AbsensiMaster,
  DetailAbsensi,
  LaporanJmlSesi,
  LaporanSko
} from '../src/types';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

interface DatabaseSchema {
  circles: Circle[];
  kor_ketuas: KorKetua[];
  ketua_anggotas: KetuaAnggota[];
  pelatihs: Pelatih[];
  materis: Materi[];
  targets: Target[];
  ths: Ths[];
  anggotas: Anggota[];
  sesi_pelatihans: SesiPelatihan[];
  absensi_masters: AbsensiMaster[];
  detail_absensis: DetailAbsensi[];
  laporan_skos: LaporanSko[];
  laporan_jml_sesis: LaporanJmlSesi[];
}

const DEFAULT_MATERIS: Materi[] = [
  { id: 1, nama: 'Pengantar Kepemimpinan', sks: 2, deskripsi: 'Prinsip-prinsip dasar kepemimpinan organisasi, visi misi, dan karakter pemimpin ideal.', created_at: '2026-01-10' },
  { id: 2, nama: 'Teknik Komunikasi Publik', sks: 3, deskripsi: 'Keterampilan berbicara di depan umum, retorika, presentasi efektif, dan persuasi.', created_at: '2026-01-15' },
  { id: 3, nama: 'Manajemen Konflik Organisasi', sks: 2, deskripsi: 'Metode identifikasi konflik, mediasi, negosiasi, dan pemecahan masalah dalam tim.', created_at: '2026-02-01' },
  { id: 4, nama: 'Analisis Sosial & Kebijakan', sks: 4, deskripsi: 'Kerangka berpikir kritis membaca dinamika sosial masyarakat dan perumusan kebijakan.', created_at: '2026-02-15' },
  { id: 5, nama: 'Strategi Dakwah & Syiar', sks: 3, deskripsi: 'Penyusunan program dakwah yang efektif, adaptif terhadap perkembangan teknologi dan sosiologis.', created_at: '2026-03-01' },
];

const DEFAULT_CIRCLES: Circle[] = [
  { id: 1, nama: 'Circle Syamil', deskripsi: 'Kader tingkat dasar dengan fokus pada pembinaan akhlak dan pengenalan kepemimpinan.' },
  { id: 2, nama: 'Circle Wafi', deskripsi: 'Kader tingkat menengah dengan penekanan pada keterampilan manajemen organisasi.' },
  { id: 3, nama: 'Circle Rabbani', deskripsi: 'Kader tingkat lanjut dengan fokus pada analisis sosial dan strategi kepemimpinan nasional.' },
];

const DEFAULT_KOR_KETUAS: KorKetua[] = [
  { id: 1, nama: 'Kak Achmad Royan', kampus: 'Universitas Indonesia', created_at: '2025-10-01T08:00:00Z' },
  { id: 2, nama: 'Kak Nurul Hidayat', kampus: 'Institut Teknologi Bandung', created_at: '2025-10-05T08:00:00Z' },
];

const DEFAULT_KETUA_ANGGOTAS: KetuaAnggota[] = [
  { id: 1, nama: 'Edwin Adenike', jk: 'L', mpu: 'Ustadz Ridwan', usia: 23, reg: 1001, pendidikan: 'S1 Teknik Informatika', pekerjaan: 'Software Engineer', no_wa: '081234567890', created_at: '2025-11-01T08:00:00Z', update_at: '2025-11-01T08:00:00Z' },
  { id: 2, nama: 'Alexandra Deff', jk: 'P', mpu: 'Ustadzah Sarah', usia: 22, reg: 1002, pendidikan: 'S1 Akuntansi', pekerjaan: 'Auditor', no_wa: '081298765432', created_at: '2025-11-05T08:00:00Z', update_at: '2025-11-05T08:00:00Z' },
  { id: 3, nama: 'Isaac Oluwatemilorun', jk: 'L', mpu: 'Ustadz Ridwan', usia: 24, reg: 1003, pendidikan: 'S1 Manajemen', pekerjaan: 'Business Analyst', no_wa: '081311223344', created_at: '2025-11-10T08:00:00Z', update_at: '2025-11-10T08:00:00Z' },
  { id: 4, nama: 'David Oshodi', jk: 'L', mpu: 'Ustadz Faisal', usia: 21, reg: 1004, pendidikan: 'D3 Sistem Informasi', pekerjaan: 'UI/UX Designer', no_wa: '085744556677', created_at: '2025-11-12T08:00:00Z', update_at: '2025-11-12T08:00:00Z' },
];

const DEFAULT_PELATIHS: Pelatih[] = [
  { id: 1, materi_id: 1, nama: 'Dr. H. Rahman Hakim, M.Pd.', jk: 'L', mpu: 'Ustadz Amri', usia: 45, pendidikan: 'S3 Manajemen Pendidikan', pekerjaan: 'Dosen Senior', no_wa: '081122334455', created_at: '2026-01-05T08:00:00Z', update_at: '2026-01-05T08:00:00Z' },
  { id: 2, materi_id: 2, nama: 'Ust. Faisal Amri, Lc.', jk: 'L', mpu: 'Ustadz Amri', usia: 38, pendidikan: 'S1 Syariah LIPIA', pekerjaan: 'Penceramah & Trainer', no_wa: '081199887766', created_at: '2026-01-06T08:00:00Z', update_at: '2026-01-06T08:00:00Z' },
  { id: 3, materi_id: 3, nama: 'Dr. H. Bambang Widjojanto', jk: 'L', mpu: 'Ustadz Ridwan', usia: 52, pendidikan: 'S3 Hukum', pekerjaan: 'Advokat & Aktivis', no_wa: '081233445566', created_at: '2026-01-10T08:00:00Z', update_at: '2026-01-10T08:00:00Z' },
  { id: 4, materi_id: 4, nama: 'Ustadzah Sarah Meilani, M.A.', jk: 'P', mpu: 'Ustadzah Sarah', usia: 35, pendidikan: 'S2 Hubungan Internasional', pekerjaan: 'Konsultan Sosial', no_wa: '081344556677', created_at: '2026-01-15T08:00:00Z', update_at: '2026-01-15T08:00:00Z' },
];

const DEFAULT_TARGETS: Target[] = [
  { id: 1, kor_ketua_id: 1, nama: 'Target Pelatihan Q1 2026', jml_l: 15, jml_p: 15, total: 30, periode: 'Q1 2026', created_at: '2026-01-01T00:00:00Z', update_at: '2026-01-01T00:00:00Z' },
  { id: 2, kor_ketua_id: 2, nama: 'Target Pelatihan Q2 2026', jml_l: 20, jml_p: 20, total: 40, periode: 'Q2 2026', created_at: '2026-04-01T00:00:00Z', update_at: '2026-04-01T00:00:00Z' },
];

const DEFAULT_THS: Ths[] = [
  { id: 1, target_id: 1, kor_ketua_id: 1, hasil: 24, sisa: 6, created_at: '2026-03-31T23:59:59Z' },
];

// Let's seed exactly 24 members to match the Donezo "24 Total Projects"
const DEFAULT_ANGGOTAS: Anggota[] = [
  { id: 1, ketua_anggota_id: 1, circle_id: 1, materi_id: 1, user_id: 10, nama: 'Ahmad Dahlan', jk: 'L', mpu: 'Ustadz Ridwan', usia: 20, reg: 2001, pendidikan: 'S1 Teknik Sipil', pekerjaan: 'Mahasiswa', no_wa: '081200000001', grade: 'A', sari: 'Aktif', created_at: '2026-01-10T08:00:00Z', update_at: '2026-01-10T08:00:00Z' },
  { id: 2, ketua_anggota_id: 1, circle_id: 1, materi_id: 1, user_id: 11, nama: 'Budi Santoso', jk: 'L', mpu: 'Ustadz Ridwan', usia: 21, reg: 2002, pendidikan: 'S1 Teknik Kimia', pekerjaan: 'Mahasiswa', no_wa: '081200000002', grade: 'B', sari: 'Aktif', created_at: '2026-01-11T08:00:00Z', update_at: '2026-01-11T08:00:00Z' },
  { id: 3, ketua_anggota_id: 1, circle_id: 1, materi_id: 2, user_id: 12, nama: 'Candra Wijaya', jk: 'L', mpu: 'Ustadz Ridwan', usia: 22, reg: 2003, pendidikan: 'S1 Farmasi', pekerjaan: 'Asisten Lab', no_wa: '081200000003', grade: 'A', sari: 'Aktif', created_at: '2026-01-12T08:00:00Z', update_at: '2026-01-12T08:00:00Z' },
  { id: 4, ketua_anggota_id: 2, circle_id: 1, materi_id: 1, user_id: 13, nama: 'Dina Amalia', jk: 'P', mpu: 'Ustadzah Sarah', usia: 19, reg: 2004, pendidikan: 'S1 Psikologi', pekerjaan: 'Mahasiswa', no_wa: '081200000004', grade: 'A', sari: 'Aktif', created_at: '2026-01-13T08:00:00Z', update_at: '2026-01-13T08:00:00Z' },
  { id: 5, ketua_anggota_id: 2, circle_id: 1, materi_id: 2, user_id: 14, nama: 'Eka Nurhayati', jk: 'P', mpu: 'Ustadzah Sarah', usia: 21, reg: 2005, pendidikan: 'S1 Kedokteran', pekerjaan: 'Mahasiswa', no_wa: '081200000005', grade: 'A', sari: 'Aktif', created_at: '2026-01-14T08:00:00Z', update_at: '2026-01-14T08:00:00Z' },
  { id: 6, ketua_anggota_id: 2, circle_id: 2, materi_id: 3, user_id: 15, nama: 'Fitri Handayani', jk: 'P', mpu: 'Ustadzah Sarah', usia: 22, reg: 2006, pendidikan: 'S1 Hukum', pekerjaan: 'Junior Lawyer', no_wa: '081200000006', grade: 'B', sari: 'Aktif', created_at: '2026-01-15T08:00:00Z', update_at: '2026-01-15T08:00:00Z' },
  { id: 7, ketua_anggota_id: 3, circle_id: 2, materi_id: 2, user_id: 16, nama: 'Guntur Pamungkas', jk: 'L', mpu: 'Ustadz Ridwan', usia: 23, reg: 2007, pendidikan: 'S1 Sosiologi', pekerjaan: 'Peneliti', no_wa: '081200000007', grade: 'A', sari: 'Aktif', created_at: '2026-01-16T08:00:00Z', update_at: '2026-01-16T08:00:00Z' },
  { id: 8, ketua_anggota_id: 3, circle_id: 2, materi_id: 3, user_id: 17, nama: 'Hendra Wijaya', jk: 'L', mpu: 'Ustadz Ridwan', usia: 24, reg: 2008, pendidikan: 'S1 Arsitektur', pekerjaan: 'Freelancer', no_wa: '081200000008', grade: 'C', sari: 'Cukup', created_at: '2026-01-17T08:00:00Z', update_at: '2026-01-17T08:00:00Z' },
  { id: 9, ketua_anggota_id: 3, circle_id: 2, materi_id: 3, user_id: 18, nama: 'Irfan Hakim', jk: 'L', mpu: 'Ustadz Ridwan', usia: 22, reg: 2009, pendidikan: 'S1 Teknik Mesin', pekerjaan: 'Mahasiswa', no_wa: '081200000009', grade: 'B', sari: 'Aktif', created_at: '2026-01-18T08:00:00Z', update_at: '2026-01-18T08:00:00Z' },
  { id: 10, ketua_anggota_id: 4, circle_id: 3, materi_id: 4, user_id: 19, nama: 'Joko Susilo', jk: 'L', mpu: 'Ustadz Faisal', usia: 25, reg: 2010, pendidikan: 'S2 Hubungan Internasional', pekerjaan: 'PNS', no_wa: '081200000010', grade: 'A', sari: 'Aktif', created_at: '2026-01-19T08:00:00Z', update_at: '2026-01-19T08:00:00Z' },
  { id: 11, ketua_anggota_id: 4, circle_id: 3, materi_id: 4, user_id: 20, nama: 'Kartika Sari', jk: 'P', mpu: 'Ustadzah Sarah', usia: 23, reg: 2011, pendidikan: 'S1 Manajemen', pekerjaan: 'HR Administrator', no_wa: '081200000011', grade: 'A', sari: 'Aktif', created_at: '2026-01-20T08:00:00Z', update_at: '2026-01-20T08:00:00Z' },
  { id: 12, ketua_anggota_id: 4, circle_id: 3, materi_id: 5, user_id: 21, nama: 'Luthfi Hakim', jk: 'L', mpu: 'Ustadz Faisal', usia: 24, reg: 2012, pendidikan: 'S1 Ilmu Komunikasi', pekerjaan: 'PR Officer', no_wa: '081200000012', grade: 'B', sari: 'Aktif', created_at: '2026-01-21T08:00:00Z', update_at: '2026-01-21T08:00:00Z' },
  // Adding remaining 12 members to make exactly 24 members total
  { id: 13, ketua_anggota_id: 1, circle_id: 1, materi_id: 1, user_id: 22, nama: 'Muhammad Rizky', jk: 'L', mpu: 'Ustadz Ridwan', usia: 20, reg: 2013, pendidikan: 'S1 Ilmu Komputer', pekerjaan: 'Mahasiswa', no_wa: '081200000013', grade: 'B', sari: 'Aktif', created_at: '2026-01-22T08:00:00Z', update_at: '2026-01-22T08:00:00Z' },
  { id: 14, ketua_anggota_id: 1, circle_id: 1, materi_id: 2, user_id: 23, nama: 'Naufal Ghifari', jk: 'L', mpu: 'Ustadz Ridwan', usia: 21, reg: 2014, pendidikan: 'S1 Sastra Inggris', pekerjaan: 'Mahasiswa', no_wa: '081200000014', grade: 'A', sari: 'Aktif', created_at: '2026-01-23T08:00:00Z', update_at: '2026-01-23T08:00:00Z' },
  { id: 15, ketua_anggota_id: 2, circle_id: 1, materi_id: 1, user_id: 24, nama: 'Olivia Putri', jk: 'P', mpu: 'Ustadzah Sarah', usia: 19, reg: 2015, pendidikan: 'S1 Desain Komunikasi Visual', pekerjaan: 'Mahasiswa', no_wa: '081200000015', grade: 'B', sari: 'Aktif', created_at: '2026-01-24T08:00:00Z', update_at: '2026-01-24T08:00:00Z' },
  { id: 16, ketua_anggota_id: 2, circle_id: 1, materi_id: 2, user_id: 25, nama: 'Pratiwi Sulistyo', jk: 'P', mpu: 'Ustadzah Sarah', usia: 21, reg: 2016, pendidikan: 'S1 Farmasi', pekerjaan: 'Mahasiswa', no_wa: '081200000016', grade: 'A', sari: 'Aktif', created_at: '2026-01-25T08:00:00Z', update_at: '2026-01-25T08:00:00Z' },
  { id: 17, ketua_anggota_id: 3, circle_id: 2, materi_id: 3, user_id: 26, nama: 'Qori Al-Ghifari', jk: 'L', mpu: 'Ustadz Ridwan', usia: 23, reg: 2017, pendidikan: 'S1 Teknik Elektro', pekerjaan: 'Asisten Dosen', no_wa: '081200000017', grade: 'A', sari: 'Aktif', created_at: '2026-01-26T08:00:00Z', update_at: '2026-01-26T08:00:00Z' },
  { id: 18, ketua_anggota_id: 3, circle_id: 2, materi_id: 4, user_id: 27, nama: 'Raka Dewangga', jk: 'L', mpu: 'Ustadz Ridwan', usia: 24, reg: 2018, pendidikan: 'S1 Hubungan Internasional', pekerjaan: 'Intern', no_wa: '081200000018', grade: 'B', sari: 'Aktif', created_at: '2026-01-27T08:00:00Z', update_at: '2026-01-27T08:00:00Z' },
  { id: 19, ketua_anggota_id: 3, circle_id: 2, materi_id: 3, user_id: 28, nama: 'Sari Puspitasari', jk: 'P', mpu: 'Ustadzah Sarah', usia: 22, reg: 2019, pendidikan: 'S1 Ilmu Komunikasi', pekerjaan: 'Social Media Officer', no_wa: '081200000019', grade: 'A', sari: 'Aktif', created_at: '2026-01-28T08:00:00Z', update_at: '2026-01-28T08:00:00Z' },
  { id: 20, ketua_anggota_id: 4, circle_id: 3, materi_id: 5, user_id: 29, nama: 'Taufiq Hidayat', jk: 'L', mpu: 'Ustadz Faisal', usia: 24, reg: 2020, pendidikan: 'S1 Pendidikan Agama', pekerjaan: 'Guru Privat', no_wa: '081200000020', grade: 'B', sari: 'Aktif', created_at: '2026-01-29T08:00:00Z', update_at: '2026-01-29T08:00:00Z' },
  { id: 21, ketua_anggota_id: 4, circle_id: 3, materi_id: 4, user_id: 30, nama: 'Utari Handayani', jk: 'P', mpu: 'Ustadzah Sarah', usia: 23, reg: 2021, pendidikan: 'S1 Kesehatan Masyarakat', pekerjaan: 'Admin Klinik', no_wa: '081200000021', grade: 'A', sari: 'Aktif', created_at: '2026-01-30T08:00:00Z', update_at: '2026-01-30T08:00:00Z' },
  { id: 22, ketua_anggota_id: 1, circle_id: 1, materi_id: 1, user_id: 31, nama: 'Vandi Prasetya', jk: 'L', mpu: 'Ustadz Ridwan', usia: 21, reg: 2022, pendidikan: 'S1 Kehutanan', pekerjaan: 'Mahasiswa', no_wa: '081200000022', grade: 'C', sari: 'Cukup', created_at: '2026-02-01T08:00:00Z', update_at: '2026-02-01T08:00:00Z' },
  { id: 23, ketua_anggota_id: 2, circle_id: 1, materi_id: 1, user_id: 32, nama: 'Wulan Fitriani', jk: 'P', mpu: 'Ustadzah Sarah', usia: 20, reg: 2023, pendidikan: 'S1 Teknik Industri', pekerjaan: 'Mahasiswa', no_wa: '081200000023', grade: 'A', sari: 'Aktif', created_at: '2026-02-02T08:00:00Z', update_at: '2026-02-02T08:00:00Z' },
  { id: 24, ketua_anggota_id: 3, circle_id: 2, materi_id: 2, user_id: 33, nama: 'Yusuf Habibi', jk: 'L', mpu: 'Ustadz Ridwan', usia: 22, reg: 2024, pendidikan: 'S1 Geografi', pekerjaan: 'Mahasiswa', no_wa: '081200000024', grade: 'B', sari: 'Aktif', created_at: '2026-02-03T08:00:00Z', update_at: '2026-02-03T08:00:00Z' },
];

// Let's seed exactly 10 completed sessions, 12 active/running, 2 pending = 24 sessions total
const DEFAULT_SESI_PELATIHANS: SesiPelatihan[] = [
  // 10 Selesai (Completed)
  { id: 1, kode_sesi_pelatihan: 'SES-001', ketua_anggota_id: 1, materi_id: 1, tanggal: '2026-06-01', jam: '09:00', tempat: 'Aula Kampus UI Depok', l: 12, p: 10, status: 'Selesai', created_at: '2026-05-25T08:00:00Z', update_at: '2026-06-01T11:00:00Z' },
  { id: 2, kode_sesi_pelatihan: 'SES-002', ketua_anggota_id: 2, materi_id: 1, tanggal: '2026-06-03', jam: '10:00', tempat: 'Meeting Room Lt. 2 UI', l: 10, p: 12, status: 'Selesai', created_at: '2026-05-26T08:00:00Z', update_at: '2026-06-03T12:00:00Z' },
  { id: 3, kode_sesi_pelatihan: 'SES-003', ketua_anggota_id: 1, materi_id: 2, tanggal: '2026-06-08', jam: '09:00', tempat: 'Aula Kampus UI Depok', l: 11, p: 9, status: 'Selesai', created_at: '2026-06-01T08:00:00Z', update_at: '2026-06-08T11:00:00Z' },
  { id: 4, kode_sesi_pelatihan: 'SES-004', ketua_anggota_id: 2, materi_id: 2, tanggal: '2026-06-10', jam: '13:00', tempat: 'Musholla Al-Ikhlas', l: 8, p: 14, status: 'Selesai', created_at: '2026-06-02T08:00:00Z', update_at: '2026-06-10T15:00:00Z' },
  { id: 5, kode_sesi_pelatihan: 'SES-005', ketua_anggota_id: 3, materi_id: 3, tanggal: '2026-06-15', jam: '10:00', tempat: 'Aula Masjid Salam UI', l: 13, p: 11, status: 'Selesai', created_at: '2026-06-08T08:00:00Z', update_at: '2026-06-15T12:00:00Z' },
  { id: 6, kode_sesi_pelatihan: 'SES-006', ketua_anggota_id: 3, materi_id: 2, tanggal: '2026-06-18', jam: '09:00', tempat: 'Aula Masjid Salam UI', l: 11, p: 10, status: 'Selesai', created_at: '2026-06-10T08:00:00Z', update_at: '2026-06-18T11:00:00Z' },
  { id: 7, kode_sesi_pelatihan: 'SES-007', ketua_anggota_id: 4, materi_id: 4, tanggal: '2026-06-22', jam: '13:30', tempat: 'Kantin Masjid Kampus ITB', l: 9, p: 13, status: 'Selesai', created_at: '2026-06-15T08:00:00Z', update_at: '2026-06-22T16:00:00Z' },
  { id: 8, kode_sesi_pelatihan: 'SES-008', ketua_anggota_id: 4, materi_id: 5, tanggal: '2026-06-25', jam: '09:00', tempat: 'Aula Masjid Kampus ITB', l: 14, p: 10, status: 'Selesai', created_at: '2026-06-18T08:00:00Z', update_at: '2026-06-25T12:00:00Z' },
  { id: 9, kode_sesi_pelatihan: 'SES-009', ketua_anggota_id: 1, materi_id: 3, tanggal: '2026-06-29', jam: '09:00', tempat: 'Aula Kampus UI Depok', l: 10, p: 10, status: 'Selesai', created_at: '2026-06-20T08:00:00Z', update_at: '2026-06-29T11:00:00Z' },
  { id: 10, kode_sesi_pelatihan: 'SES-010', ketua_anggota_id: 2, circle_id: 1, materi_id: 3, tanggal: '2026-07-02', jam: '10:00', tempat: 'Meeting Room Lt. 2 UI', l: 12, p: 11, status: 'Selesai', created_at: '2026-06-25T08:00:00Z', update_at: '2026-07-02T12:00:00Z' } as any,

  // 12 Berjalan (Running / In Progress)
  { id: 11, kode_sesi_pelatihan: 'SES-011', ketua_anggota_id: 1, materi_id: 1, tanggal: '2026-07-10', jam: '09:00', tempat: 'Aula Kampus UI Depok', l: 10, p: 8, status: 'Berjalan', created_at: '2026-07-01T08:00:00Z', update_at: '2026-07-10T11:00:00Z' },
  { id: 12, kode_sesi_pelatihan: 'SES-012', ketua_anggota_id: 2, materi_id: 2, tanggal: '2026-07-12', jam: '10:00', tempat: 'Meeting Room Lt. 3 UI', l: 11, p: 11, status: 'Berjalan', created_at: '2026-07-01T08:00:00Z', update_at: '2026-07-12T12:00:00Z' },
  { id: 13, kode_sesi_pelatihan: 'SES-013', ketua_anggota_id: 3, materi_id: 3, tanggal: '2026-07-14', jam: '13:00', tempat: 'Gazebo Kampus ITB', l: 8, p: 9, status: 'Berjalan', created_at: '2026-07-05T08:00:00Z', update_at: '2026-07-14T15:00:00Z' },
  { id: 14, kode_sesi_pelatihan: 'SES-014', ketua_anggota_id: 4, materi_id: 4, tanggal: '2026-07-15', jam: '14:00', tempat: 'Aula Masjid Kampus ITB', l: 12, p: 10, status: 'Berjalan', created_at: '2026-07-05T08:00:00Z', update_at: '2026-07-15T16:00:00Z' },
  { id: 15, kode_sesi_pelatihan: 'SES-015', ketua_anggota_id: 1, materi_id: 4, tanggal: '2026-07-16', jam: '09:00', tempat: 'Aula Kampus UI Depok', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-08T08:00:00Z', update_at: '2026-07-16T09:00:00Z' },
  { id: 16, kode_sesi_pelatihan: 'SES-016', ketua_anggota_id: 2, materi_id: 5, tanggal: '2026-07-18', jam: '10:00', tempat: 'Meeting Room Lt. 2 UI', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-08T08:00:00Z', update_at: '2026-07-18T10:00:00Z' },
  { id: 17, kode_sesi_pelatihan: 'SES-017', ketua_anggota_id: 3, materi_id: 1, tanggal: '2026-07-20', jam: '13:00', tempat: 'Gazebo Kampus ITB', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-10T08:00:00Z', update_at: '2026-07-20T13:00:00Z' },
  { id: 18, kode_sesi_pelatihan: 'SES-018', ketua_anggota_id: 4, materi_id: 2, tanggal: '2026-07-22', jam: '14:00', tempat: 'Aula Masjid Kampus ITB', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-10T08:00:00Z', update_at: '2026-07-22T14:00:00Z' },
  { id: 19, kode_sesi_pelatihan: 'SES-019', ketua_anggota_id: 1, materi_id: 2, tanggal: '2026-07-24', jam: '09:00', tempat: 'Aula Kampus UI Depok', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-12T08:00:00Z', update_at: '2026-07-24T09:00:00Z' },
  { id: 20, kode_sesi_pelatihan: 'SES-020', ketua_anggota_id: 2, materi_id: 3, tanggal: '2026-07-26', jam: '10:00', tempat: 'Meeting Room Lt. 3 UI', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-12T08:00:00Z', update_at: '2026-07-26T10:00:00Z' },
  { id: 21, kode_sesi_pelatihan: 'SES-021', ketua_anggota_id: 3, materi_id: 4, tanggal: '2026-07-28', jam: '13:00', tempat: 'Gazebo Kampus ITB', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-15T08:00:00Z', update_at: '2026-07-28T13:00:00Z' },
  { id: 22, kode_sesi_pelatihan: 'SES-022', ketua_anggota_id: 4, materi_id: 5, tanggal: '2026-07-30', jam: '14:00', tempat: 'Aula Masjid Kampus ITB', l: 0, p: 0, status: 'Berjalan', created_at: '2026-07-15T08:00:00Z', update_at: '2026-07-30T14:00:00Z' },

  // 2 Tertunda (Draft / Pending)
  { id: 23, kode_sesi_pelatihan: 'SES-023', ketua_anggota_id: 1, materi_id: 3, tanggal: '2026-08-05', jam: '09:00', tempat: 'Aula Kampus UI Depok', l: 0, p: 0, status: 'Draft', created_at: '2026-07-15T09:00:00Z', update_at: '2026-07-15T09:00:00Z' },
  { id: 24, kode_sesi_pelatihan: 'SES-024', ketua_anggota_id: 2, materi_id: 4, tanggal: '2026-08-10', jam: '10:00', tempat: 'Meeting Room Lt. 2 UI', l: 0, p: 0, status: 'Draft', created_at: '2026-07-15T09:00:00Z', update_at: '2026-07-15T09:00:00Z' },
];

const DEFAULT_ABSENSI_MASTERS: AbsensiMaster[] = [
  { id: 1, sesi_pelatihan_id: 1, tanggal: '2026-06-01', created_at: '2026-06-01T09:00:00Z' },
  { id: 11, sesi_pelatihan_id: 11, tanggal: '2026-07-10', created_at: '2026-07-10T09:05:00Z' },
  { id: 14, sesi_pelatihan_id: 14, tanggal: '2026-07-15', created_at: '2026-07-15T14:10:00Z' },
];

const DEFAULT_DETAIL_ABSENSIS: DetailAbsensi[] = [
  // For SES-001 (Completed)
  { id: 1, absensi_master_id: 1, anggota_id: 1, jam_datang: '08:50', ket: 'Hadir' },
  { id: 2, absensi_master_id: 1, anggota_id: 2, jam_datang: '08:55', ket: 'Hadir' },
  { id: 3, absensi_master_id: 1, anggota_id: 3, jam_datang: '09:00', ket: 'Hadir' },
  { id: 4, absensi_master_id: 1, anggota_id: 4, jam_datang: '08:45', ket: 'Hadir' },
  { id: 5, absensi_master_id: 1, anggota_id: 5, jam_datang: '08:52', ket: 'Hadir' },
  { id: 6, absensi_master_id: 1, anggota_id: 6, jam_datang: '09:10', ket: 'Hadir' },
  { id: 7, absensi_master_id: 1, anggota_id: 7, jam_datang: '00:00', ket: 'Izin' },
  { id: 8, absensi_master_id: 1, anggota_id: 8, jam_datang: '00:00', ket: 'Sakit' },
  { id: 9, absensi_master_id: 1, anggota_id: 9, jam_datang: '00:00', ket: 'Alpa' },

  // For SES-014 (Running)
  { id: 10, absensi_master_id: 14, anggota_id: 10, jam_datang: '13:50', ket: 'Hadir' },
  { id: 11, absensi_master_id: 14, anggota_id: 11, jam_datang: '13:55', ket: 'Hadir' },
  { id: 12, absensi_master_id: 14, anggota_id: 12, jam_datang: '00:00', ket: 'Izin' },
  { id: 13, absensi_master_id: 14, anggota_id: 13, jam_datang: '14:05', ket: 'Hadir' },
];

const DEFAULT_LAPORAN_SKOS: LaporanSko[] = [
  { id: 1, pelatih_id: 1, kor_ketua_id: 1, ketua_anggota_id: 1, anggota_id: 1 },
  { id: 2, pelatih_id: 2, kor_ketua_id: 1, ketua_anggota_id: 2, anggota_id: 4 },
];

const DEFAULT_LAPORAN_JML_SESIS: LaporanJmlSesi[] = [
  { id: 1, kor_ketua_id: 1, anggota_id: 1, a11: 3, a12: 2, a13: 4, i1: 1, aa: 2, smpr: 5, merek: 3, i2: 1 },
  { id: 2, kor_ketua_id: 2, anggota_id: 10, a11: 4, a12: 3, a13: 5, i1: 2, aa: 3, smpr: 4, merek: 4, i2: 2 },
];

class DatabaseEngine {
  private data: DatabaseSchema;

  constructor() {
    this.data = {
      circles: [],
      kor_ketuas: [],
      ketua_anggotas: [],
      pelatihs: [],
      materis: [],
      targets: [],
      ths: [],
      anggotas: [],
      sesi_pelatihans: [],
      absensi_masters: [],
      detail_absensis: [],
      laporan_skos: [],
      laporan_jml_sesis: [],
    };
    this.init();
  }

  private init() {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }

    if (fs.existsSync(DB_FILE)) {
      try {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(fileContent);
        this.data = { ...this.data, ...parsed };
        console.log('Database loaded successfully from file.');
        return;
      } catch (err) {
        console.error('Failed to parse db.json, fallback to defaults', err);
      }
    }

    // Initialize defaults
    this.data = {
      circles: DEFAULT_CIRCLES,
      kor_ketuas: DEFAULT_KOR_KETUAS,
      ketua_anggotas: DEFAULT_KETUA_ANGGOTAS,
      pelatihs: DEFAULT_PELATIHS,
      materis: DEFAULT_MATERIS,
      targets: DEFAULT_TARGETS,
      ths: DEFAULT_THS,
      anggotas: DEFAULT_ANGGOTAS,
      sesi_pelatihans: DEFAULT_SESI_PELATIHANS,
      absensi_masters: DEFAULT_ABSENSI_MASTERS,
      detail_absensis: DEFAULT_DETAIL_ABSENSIS,
      laporan_skos: DEFAULT_LAPORAN_SKOS,
      laporan_jml_sesis: DEFAULT_LAPORAN_JML_SESIS,
    };
    this.persist();
  }

  private persist() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to write database file', err);
    }
  }

  // Getters
  getDatabase() {
    return this.data;
  }

  // Anggota
  getAnggota(): Anggota[] {
    return this.data.anggotas;
  }

  addAnggota(anggota: Omit<Anggota, 'id' | 'created_at' | 'update_at'>): Anggota {
    const id = this.data.anggotas.reduce((max, x) => x.id > max ? x.id : max, 0) + 1;
    const now = new Date().toISOString();
    const newAnggota: Anggota = {
      ...anggota,
      id,
      created_at: now,
      update_at: now,
    };
    this.data.anggotas.push(newAnggota);
    this.persist();
    return newAnggota;
  }

  updateAnggota(id: number, updates: Partial<Omit<Anggota, 'id' | 'created_at'>>): Anggota | null {
    const idx = this.data.anggotas.findIndex(x => x.id === id);
    if (idx === -1) return null;
    const updated: Anggota = {
      ...this.data.anggotas[idx],
      ...updates,
      update_at: new Date().toISOString(),
    };
    this.data.anggotas[idx] = updated;
    this.persist();
    return updated;
  }

  deleteAnggota(id: number): boolean {
    const lenBefore = this.data.anggotas.length;
    this.data.anggotas = this.data.anggotas.filter(x => x.id !== id);
    if (this.data.anggotas.length !== lenBefore) {
      this.persist();
      return true;
    }
    return false;
  }

  // SesiPelatihan
  getSesiPelatihan(): SesiPelatihan[] {
    return this.data.sesi_pelatihans;
  }

  addSesiPelatihan(sesi: Omit<SesiPelatihan, 'id' | 'created_at' | 'update_at'>): SesiPelatihan {
    const id = this.data.sesi_pelatihans.reduce((max, x) => x.id > max ? x.id : max, 0) + 1;
    const now = new Date().toISOString();
    const newSesi: SesiPelatihan = {
      ...sesi,
      id,
      created_at: now,
      update_at: now,
    };
    this.data.sesi_pelatihans.push(newSesi);
    this.persist();
    return newSesi;
  }

  updateSesiPelatihan(id: number, updates: Partial<Omit<SesiPelatihan, 'id' | 'created_at'>>): SesiPelatihan | null {
    const idx = this.data.sesi_pelatihans.findIndex(x => x.id === id);
    if (idx === -1) return null;
    const updated: SesiPelatihan = {
      ...this.data.sesi_pelatihans[idx],
      ...updates,
      update_at: new Date().toISOString(),
    };
    this.data.sesi_pelatihans[idx] = updated;
    this.persist();
    return updated;
  }

  deleteSesiPelatihan(id: number): boolean {
    const lenBefore = this.data.sesi_pelatihans.length;
    this.data.sesi_pelatihans = this.data.sesi_pelatihans.filter(x => x.id !== id);
    if (this.data.sesi_pelatihans.length !== lenBefore) {
      this.persist();
      return true;
    }
    return false;
  }

  // Absensi & Attendance detail
  getAttendanceMasterForSesi(sesiId: number): AbsensiMaster | null {
    return this.data.absensi_masters.find(x => x.sesi_pelatihan_id === sesiId) || null;
  }

  getAttendanceDetails(masterId: number): DetailAbsensi[] {
    return this.data.detail_absensis.filter(x => x.absensi_master_id === masterId);
  }

  saveAttendance(sesiId: number, details: Omit<DetailAbsensi, 'id' | 'absensi_master_id'>[]): boolean {
    let master = this.data.absensi_masters.find(x => x.sesi_pelatihan_id === sesiId);
    if (!master) {
      const newMasterId = this.data.absensi_masters.reduce((max, x) => x.id > max ? x.id : max, 0) + 1;
      master = {
        id: newMasterId,
        sesi_pelatihan_id: sesiId,
        tanggal: new Date().toISOString().split('T')[0],
        created_at: new Date().toISOString()
      };
      this.data.absensi_masters.push(master);
    }

    // Clear old details for this master
    const masterId = master.id;
    this.data.detail_absensis = this.data.detail_absensis.filter(x => x.absensi_master_id !== masterId);

    // Write new details
    let nextDetailId = this.data.detail_absensis.reduce((max, x) => x.id > max ? x.id : max, 0) + 1;
    for (const d of details) {
      this.data.detail_absensis.push({
        id: nextDetailId++,
        absensi_master_id: masterId,
        anggota_id: d.anggota_id,
        jam_datang: d.jam_datang,
        ket: d.ket,
      });
    }

    // Auto-update L and P counts in the training session!
    const lCount = details.filter(d => {
      const member = this.data.anggotas.find(a => a.id === d.anggota_id);
      return member?.jk === 'L' && d.ket === 'Hadir';
    }).length;
    const pCount = details.filter(d => {
      const member = this.data.anggotas.find(a => a.id === d.anggota_id);
      return member?.jk === 'P' && d.ket === 'Hadir';
    }).length;

    this.updateSesiPelatihan(sesiId, { l: lCount, p: pCount, status: 'Selesai' });

    this.persist();
    return true;
  }

  // Materis
  getMateris(): Materi[] {
    return this.data.materis;
  }

  addMateri(materi: Omit<Materi, 'id' | 'created_at'>): Materi {
    const id = this.data.materis.reduce((max, x) => x.id > max ? x.id : max, 0) + 1;
    const newMateri = {
      ...materi,
      id,
      created_at: new Date().toISOString().split('T')[0]
    };
    this.data.materis.push(newMateri);
    this.persist();
    return newMateri;
  }

  // Pelatih
  getPelatih(): Pelatih[] {
    return this.data.pelatihs;
  }

  addPelatih(pelatih: Omit<Pelatih, 'id' | 'created_at' | 'update_at'>): Pelatih {
    const id = this.data.pelatihs.reduce((max, x) => x.id > max ? x.id : max, 0) + 1;
    const now = new Date().toISOString();
    const newPelatih = {
      ...pelatih,
      id,
      created_at: now,
      update_at: now
    };
    this.data.pelatihs.push(newPelatih);
    this.persist();
    return newPelatih;
  }

  // Dashboard Stats
  getDashboardStats() {
    const totalAnggota = this.data.anggotas.length; // Expected: 24
    const endedSesi = this.data.sesi_pelatihans.filter(x => x.status === 'Selesai').length; // Expected: 10
    const runningSesi = this.data.sesi_pelatihans.filter(x => x.status === 'Berjalan').length; // Expected: 12
    const draftSesi = this.data.sesi_pelatihans.filter(x => x.status === 'Draft').length; // Expected: 2

    // Let's format the weekly training session count (S, M, T, W, T, F, S)
    // S (Sun) = 0, M (Mon) = 3, T (Tue) = 2, W (Wed) = 4, T (Thu) = 1, F (Fri) = 0, S (Sat) = 1
    // Let's mock a nice weekly structure based on recent sessions
    const analytics = [
      { day: 'S', count: 1, active: false },
      { day: 'M', count: 3, active: false },
      { day: 'T', count: 5, active: true, value: '74%' }, // Current active day/bar matching the 74% visual tooltip
      { day: 'W', count: 6, active: false },
      { day: 'T', count: 3, active: false },
      { day: 'F', count: 2, active: false },
      { day: 'S', count: 4, active: false },
    ];

    return {
      totalAnggota,
      endedSesi,
      runningSesi,
      draftSesi,
      analytics,
    };
  }
}

export const db = new DatabaseEngine();
