
const namaInput = document.getElementById("nama");
const kegiatanInput = document.getElementById("kegiatan");
const hasil = document.getElementById("hasil");
const daftar = document.getElementById("daftar");
const totalAktivitas = document.getElementById("totalAktivitas");
const pencarian = document.getElementById("pencarian");

// Mengambil data dari penyimpanan HP
let semuaAktivitas = JSON.parse(
  localStorage.getItem("learningHubAktivitas") || "[]"
);

// Menyimpan data ke penyimpanan HP
function simpanData() {
  localStorage.setItem(
    "learningHubAktivitas",
    JSON.stringify(semuaAktivitas)
  );
}

// Menambahkan aktivitas
function simpanAktivitas() {
  const nama = namaInput.value.trim();
  const kegiatan = kegiatanInput.value.trim();

  if (!nama || !kegiatan) {
    hasil.textContent = "Isi nama dan kegiatan dulu!";
    return;
  }

  const aktivitas = {
    id: Date.now(),
    nama,
    kegiatan,
    waktu: new Date().toISOString()
  };

  semuaAktivitas.unshift(aktivitas);

  simpanData();
  tampilkanAktivitas();

  namaInput.value = "";
  kegiatanInput.value = "";
  hasil.textContent = "Aktivitas berhasil disimpan!";
}

// Menampilkan aktivitas
function tampilkanAktivitas() {
  const kataKunci = pencarian.value.toLowerCase();

  const hasilCari = semuaAktivitas.filter(item =>
    item.nama.toLowerCase().includes(kataKunci) ||
    item.kegiatan.toLowerCase().includes(kataKunci)
  );

  daftar.replaceChildren();

  totalAktivitas.textContent = semuaAktivitas.length;

  if (hasilCari.length === 0) {
    daftar.textContent = "Aktivitas tidak ditemukan.";
    return;
  }

  hasilCari.forEach(item => {
    const card = document.createElement("div");
    card.className = "activity-item";

    const judul = document.createElement("h3");
    judul.textContent = item.nama;

    const kegiatan = document.createElement("p");
    kegiatan.textContent = item.kegiatan;

    const waktu = document.createElement("small");
    waktu.textContent = "Waktu: " +
      new Date(item.waktu).toLocaleString("id-ID");

    const tombol = document.createElement("div");
    tombol.className = "action-buttons";

    const edit = document.createElement("button");
    edit.className = "edit-btn";
    edit.textContent = "Edit";
    edit.onclick = () => editAktivitas(item.id);

    const hapus = document.createElement("button");
    hapus.className = "delete-btn";
    hapus.textContent = "Hapus";
    hapus.onclick = () => hapusAktivitas(item.id);

    tombol.append(edit, hapus);
    card.append(judul, kegiatan, waktu, tombol);
    daftar.appendChild(card);
  });
}

// Edit aktivitas
function editAktivitas(id) {
  const item = semuaAktivitas.find(a => a.id === id);
  if (!item) return;

  const namaBaru = prompt("Nama baru:", item.nama);
  if (namaBaru === null) return;

  const kegiatanBaru = prompt("Kegiatan baru:", item.kegiatan);
  if (kegiatanBaru === null) return;

  if (!namaBaru.trim() || !kegiatanBaru.trim()) {
    alert("Data tidak boleh kosong!");
    return;
  }

  item.nama = namaBaru.trim();
  item.kegiatan = kegiatanBaru.trim();

  simpanData();
  tampilkanAktivitas();
}

// Hapus aktivitas
function hapusAktivitas(id) {
  if (!confirm("Yakin ingin menghapus aktivitas ini?")) {
    return;
  }

  semuaAktivitas = semuaAktivitas.filter(
    item => item.id !== id
  );

  simpanData();
  tampilkanAktivitas();
}

// Pencarian
pencarian.addEventListener("input", tampilkanAktivitas);

// Jalankan saat aplikasi dibuka
tampilkanAktivitas();
