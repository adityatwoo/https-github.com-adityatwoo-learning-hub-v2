
const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = 3000;

// Membaca data JSON
app.use(express.json());

// Menghubungkan frontend
app.use(express.static(
  path.join(__dirname, "../public")
));

// Halaman utama
app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../public/index.html")
  );
});

// Mengecek server
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Learning Hub V2 aktif!"
  });
});

// Mengambil semua aktivitas
app.get("/api/aktivitas", (req, res) => {
  const data = db.prepare(
    "SELECT * FROM aktivitas ORDER BY id DESC"
  ).all();

  res.json(data);
});

// Menambahkan aktivitas
app.post("/api/aktivitas", (req, res) => {
  const { nama, kegiatan } = req.body;

  if (!nama || !kegiatan) {
    return res.status(400).json({
      success: false,
      message: "Nama dan kegiatan wajib diisi!"
    });
  }

  const result = db.prepare(`
    INSERT INTO aktivitas (nama, kegiatan)
    VALUES (?, ?)
  `).run(nama.trim(), kegiatan.trim());

  res.json({
    success: true,
    message: "Aktivitas berhasil ditambahkan!",
    id: result.lastInsertRowid
  });
});

// Mengedit aktivitas
app.put("/api/aktivitas/:id", (req, res) => {
  const { nama, kegiatan } = req.body;
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1 || !nama?.trim() || !kegiatan?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Data tidak valid!"
    });
  }

  const result = db.prepare(`
    UPDATE aktivitas
    SET nama = ?, kegiatan = ?
    WHERE id = ?
  `).run(nama.trim(), kegiatan.trim(), id);

  res.json({
    success: result.changes > 0,
    message: result.changes > 0
      ? "Aktivitas berhasil diedit!"
      : "Aktivitas tidak ditemukan!"
  });
});

// Menghapus aktivitas
app.delete("/api/aktivitas/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "ID tidak valid!"
    });
  }

  const result = db.prepare(
    "DELETE FROM aktivitas WHERE id = ?"
  ).run(id);

  res.json({
    success: result.changes > 0,
    message: result.changes > 0
      ? "Aktivitas berhasil dihapus!"
      : "Aktivitas tidak ditemukan!"
  });
});

// Statistik dashboard
app.get("/api/statistik", (req, res) => {
  const total = db.prepare(
    "SELECT COUNT(*) AS total FROM aktivitas"
  ).get();

  res.json({
    totalAktivitas: total.total
  });
});

// Menjalankan server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Learning Hub V2 aktif di port ${PORT}`);
});
