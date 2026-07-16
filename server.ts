import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON
  app.use(express.json());

  // Log API requests
  app.use((req, res, next) => {
    console.log(`[API Request] ${req.method} ${req.url}`);
    next();
  });

  // API Route - Dashboard Stats
  app.get('/api/stats', (req, res) => {
    try {
      const stats = db.getDashboardStats();
      const allMembers = db.getAnggota();
      const allSessions = db.getSesiPelatihan();
      const allMaterials = db.getMateris();
      const allCircles = db.getDatabase().circles;
      const allKetuas = db.getDatabase().ketua_anggotas;
      const allTargets = db.getDatabase().targets;

      res.json({
        success: true,
        data: {
          ...stats,
          totalMaterials: allMaterials.length,
          totalCircles: allCircles.length,
          totalKetuas: allKetuas.length,
          activeTarget: allTargets[0] || null,
          recentMembers: allMembers.slice(-5).reverse(),
          recentSessions: allSessions.slice(-5).reverse()
        }
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // API Route - Members (Anggota)
  app.get('/api/members', (req, res) => {
    try {
      const members = db.getAnggota();
      const database = db.getDatabase();

      // Populate names for easier front-end consumption
      const populated = members.map(m => {
        const circle = database.circles.find(c => c.id === m.circle_id);
        const materi = database.materis.find(mat => mat.id === m.materi_id);
        const ketua = database.ketua_anggotas.find(k => k.id === m.ketua_anggota_id);
        return {
          ...m,
          circle_name: circle ? circle.nama : 'Unknown',
          materi_name: materi ? materi.nama : 'Unknown',
          ketua_anggota_name: ketua ? ketua.nama : 'Unknown'
        };
      });

      res.json({ success: true, data: populated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/members', (req, res) => {
    try {
      const {
        ketua_anggota_id,
        circle_id,
        materi_id,
        nama,
        jk,
        mpu,
        usia,
        reg,
        pendidikan,
        pekerjaan,
        no_wa,
        grade,
        sari
      } = req.body;

      if (!nama || !jk) {
        return res.status(400).json({ success: false, error: 'Nama dan Jenis Kelamin (jk) wajib diisi' });
      }

      const newMember = db.addAnggota({
        ketua_anggota_id: Number(ketua_anggota_id || 1),
        circle_id: Number(circle_id || 1),
        materi_id: Number(materi_id || 1),
        user_id: Math.floor(Math.random() * 1000) + 100,
        nama,
        jk,
        mpu: mpu || 'Umum',
        usia: Number(usia || 20),
        reg: Number(reg || Math.floor(Math.random() * 9000) + 1000),
        pendidikan: pendidikan || 'S1',
        pekerjaan: pekerjaan || 'Mahasiswa',
        no_wa: no_wa || '',
        grade: grade || 'A',
        sari: sari || 'Aktif'
      });

      res.status(201).json({ success: true, data: newMember });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.put('/api/members/:id', (req, res) => {
    try {
      const id = Number(req.params.id);
      const updated = db.updateAnggota(id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Anggota tidak ditemukan' });
      }
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.delete('/api/members/:id', (req, res) => {
    try {
      const id = Number(req.params.id);
      const success = db.deleteAnggota(id);
      if (!success) {
        return res.status(404).json({ success: false, error: 'Anggota tidak ditemukan' });
      }
      res.json({ success: true, message: 'Anggota berhasil dihapus' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // API Route - Sesi Pelatihan
  app.get('/api/sessions', (req, res) => {
    try {
      const sessions = db.getSesiPelatihan();
      const database = db.getDatabase();

      const populated = sessions.map(s => {
        const materi = database.materis.find(mat => mat.id === s.materi_id);
        const ketua = database.ketua_anggotas.find(k => k.id === s.ketua_anggota_id);
        return {
          ...s,
          materi_name: materi ? materi.nama : 'Unknown',
          ketua_anggota_name: ketua ? ketua.nama : 'Unknown'
        };
      });

      res.json({ success: true, data: populated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/sessions', (req, res) => {
    try {
      const {
        kode_sesi_pelatihan,
        ketua_anggota_id,
        materi_id,
        tanggal,
        jam,
        tempat,
        status
      } = req.body;

      if (!materi_id || !tanggal || !tempat) {
        return res.status(400).json({ success: false, error: 'Materi, tanggal, dan tempat wajib diisi' });
      }

      const generatedKode = kode_sesi_pelatihan || `SES-${Math.floor(Math.random() * 900) + 100}`;

      const newSesi = db.addSesiPelatihan({
        kode_sesi_pelatihan: generatedKode,
        ketua_anggota_id: Number(ketua_anggota_id || 1),
        materi_id: Number(materi_id),
        tanggal,
        jam: jam || '16:00',
        tempat,
        l: 0,
        p: 0,
        status: status || 'Draft'
      });

      res.status(201).json({ success: true, data: newSesi });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.put('/api/sessions/:id', (req, res) => {
    try {
      const id = Number(req.params.id);
      const updated = db.updateSesiPelatihan(id, req.body);
      if (!updated) {
        return res.status(404).json({ success: false, error: 'Sesi pelatihan tidak ditemukan' });
      }
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.delete('/api/sessions/:id', (req, res) => {
    try {
      const id = Number(req.params.id);
      const success = db.deleteSesiPelatihan(id);
      if (!success) {
        return res.status(404).json({ success: false, error: 'Sesi pelatihan tidak ditemukan' });
      }
      res.json({ success: true, message: 'Sesi pelatihan berhasil dihapus' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // API Route - Get Attendance list of members for a specific training session
  app.get('/api/sessions/:id/attendance', (req, res) => {
    try {
      const sesiId = Number(req.params.id);
      const sessions = db.getSesiPelatihan();
      const session = sessions.find(s => s.id === sesiId);

      if (!session) {
        return res.status(404).json({ success: false, error: 'Sesi pelatihan tidak ditemukan' });
      }

      // Find master attendance
      const master = db.getAttendanceMasterForSesi(sesiId);
      const details = master ? db.getAttendanceDetails(master.id) : [];

      // Get all members that belong to this circle / ketua_anggota to populate the list
      // Or simply all members so user can check in any member
      const members = db.getAnggota();
      const database = db.getDatabase();

      const attendanceList = members.map(m => {
        const attendanceRecord = details.find(d => d.anggota_id === m.id);
        const circle = database.circles.find(c => c.id === m.circle_id);

        return {
          anggota_id: m.id,
          nama: m.nama,
          jk: m.jk,
          circle_name: circle ? circle.nama : 'Unknown',
          jam_datang: attendanceRecord ? attendanceRecord.jam_datang : '00:00',
          ket: attendanceRecord ? attendanceRecord.ket : 'Alpa' // Default to absent / alpa until checked
        };
      });

      res.json({
        success: true,
        data: {
          session,
          attendance: attendanceList
        }
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // API Route - Save Attendance
  app.post('/api/sessions/:id/attendance', (req, res) => {
    try {
      const sesiId = Number(req.params.id);
      const { attendance } = req.body; // Array of { anggota_id, jam_datang, ket }

      if (!Array.isArray(attendance)) {
        return res.status(400).json({ success: false, error: 'Attendance array is required' });
      }

      db.saveAttendance(sesiId, attendance);
      res.json({ success: true, message: 'Absensi berhasil disimpan' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // API Route - Materials (Materi)
  app.get('/api/materials', (req, res) => {
    try {
      res.json({ success: true, data: db.getMateris() });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/materials', (req, res) => {
    try {
      const { nama, sks, deskripsi } = req.body;
      if (!nama || !sks) {
        return res.status(400).json({ success: false, error: 'Nama dan SKS wajib diisi' });
      }
      const newMateri = db.addMateri({ nama, sks: Number(sks), deskripsi: deskripsi || '' });
      res.status(201).json({ success: true, data: newMateri });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // API Route - Trainers (Pelatih)
  app.get('/api/trainers', (req, res) => {
    try {
      const trainers = db.getPelatih();
      const materis = db.getMateris();

      const populated = trainers.map(t => {
        const mat = materis.find(m => m.id === t.materi_id);
        return {
          ...t,
          materi_name: mat ? mat.nama : 'Unknown'
        };
      });

      res.json({ success: true, data: populated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  app.post('/api/trainers', (req, res) => {
    try {
      const { nama, materi_id, jk, mpu, usia, pendidikan, pekerjaan, no_wa } = req.body;
      if (!nama || !materi_id || !jk) {
        return res.status(400).json({ success: false, error: 'Nama, materi, dan jenis kelamin wajib diisi' });
      }
      const newTrainer = db.addPelatih({
        nama,
        materi_id: Number(materi_id),
        jk,
        mpu: mpu || 'Umum',
        usia: Number(usia || 30),
        pendidikan: pendidikan || 'S1',
        pekerjaan: pekerjaan || 'Pengajar',
        no_wa: no_wa || ''
      });
      res.status(201).json({ success: true, data: newTrainer });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // API Routes - Core lookup tables from ERD
  app.get('/api/circles', (req, res) => {
    res.json({ success: true, data: db.getDatabase().circles });
  });

  app.get('/api/ketua_anggotas', (req, res) => {
    res.json({ success: true, data: db.getDatabase().ketua_anggotas });
  });

  app.get('/api/kor_ketuas', (req, res) => {
    res.json({ success: true, data: db.getDatabase().kor_ketuas });
  });

  app.get('/api/targets', (req, res) => {
    res.json({ success: true, data: db.getDatabase().targets });
  });

  app.get('/api/ths', (req, res) => {
    res.json({ success: true, data: db.getDatabase().ths });
  });

  app.get('/api/laporan_jml_sesi', (req, res) => {
    try {
      const list = db.getDatabase().laporan_jml_sesis;
      const members = db.getAnggota();
      const korKetuas = db.getDatabase().kor_ketuas;

      const populated = list.map(item => {
        const member = members.find(m => m.id === item.anggota_id);
        const kor = korKetuas.find(k => k.id === item.kor_ketua_id);
        return {
          ...item,
          anggota_name: member ? member.nama : 'Unknown',
          kor_ketua_name: kor ? kor.nama : 'Unknown'
        };
      });

      res.json({ success: true, data: populated });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Vite development server setup / Production static server
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware loaded in development mode.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving static files in production mode.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
