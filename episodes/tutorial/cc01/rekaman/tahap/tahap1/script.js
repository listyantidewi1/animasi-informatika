// =====================================================
//  DATA WARUNG: ubah bagian ini kalau ada yang berubah
// =====================================================

// GANTI: nomor WhatsApp Bu Tini, diawali 62 (tanpa 0, spasi, atau tanda +)
const NOMOR_WA = "6281234567890";

// GANTI: alamat warung
const ALAMAT = "Jl. Contoh No. 1, dekat SD Contoh";

// GANTI: daftar menu dan harga (harga ditulis angka saja, tanpa titik)
const DAFTAR_MENU = [
  { nama: "Nasi Ayam Goreng", harga: 15000 },
  { nama: "Nasi Telur Balado", harga: 10000 },
  { nama: "Nasi Sayur Lodeh + Tempe", harga: 9000 },
  { nama: "Nasi Rendang", harga: 18000 },
  { nama: "Nasi Ikan Goreng Sambal", harga: 14000 },
  { nama: "Es Teh Manis", harga: 4000 },
];

// Jam buka: Senin (1) sampai Sabtu (6), pukul 07.00 sampai 15.00
const JAM_BUKA = 7;
const JAM_TUTUP = 15;

// =====================================================
//  Bagian di bawah ini tidak perlu diubah
// =====================================================

// Mengubah angka 15000 menjadi "Rp15.000"
function formatRupiah(angka) {
  return "Rp" + new Intl.NumberFormat("id-ID").format(angka);
}

// Membuat link WhatsApp dengan pesan yang sudah terisi
function linkWhatsApp(pesan) {
  return "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(pesan);
}

// Membuat kartu menu satu per satu
function tampilkanMenu() {
  const wadah = document.getElementById("daftar-menu");

  DAFTAR_MENU.forEach(function (menu) {
    const harga = formatRupiah(menu.harga);

    const kartu = document.createElement("li");
    kartu.className = "kartu-menu";

    const info = document.createElement("div");

    const nama = document.createElement("p");
    nama.className = "nama-menu";
    nama.textContent = menu.nama;

    const teksHarga = document.createElement("p");
    teksHarga.className = "harga-menu";
    teksHarga.textContent = harga;

    info.append(nama, teksHarga);

    const tombol = document.createElement("a");
    tombol.className = "tombol-pesan-menu";
    tombol.textContent = "Pesan";
    tombol.target = "_blank";
    tombol.rel = "noopener";
    tombol.href = linkWhatsApp(
      "Halo Bu Tini, saya mau pesan " + menu.nama + " (" + harga + ")."
    );
    tombol.setAttribute("aria-label", "Pesan " + menu.nama + " lewat WhatsApp");

    kartu.append(info, tombol);
    wadah.appendChild(kartu);
  });
}

// Menampilkan label "Buka sekarang" atau "Sedang tutup"
function tampilkanStatus() {
  const label = document.getElementById("status");
  const sekarang = new Date();
  const hari = sekarang.getDay(); // 0 = Minggu, 1 = Senin, ... 6 = Sabtu
  const jam = sekarang.getHours();

  const hariBuka = hari >= 1 && hari <= 6;
  const jamBuka = jam >= JAM_BUKA && jam < JAM_TUTUP;

  if (hariBuka && jamBuka) {
    label.textContent = "Buka sekarang";
    label.className = "status buka";
  } else {
    label.textContent = "Sedang tutup";
    label.className = "status tutup";
  }
}

// Mengisi alamat, link Google Maps, tombol WA utama, dan tahun
function isiData() {
  document.getElementById("alamat").textContent = ALAMAT;
  document.getElementById("link-maps").href =
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ALAMAT);
  document.getElementById("tombol-wa").href = linkWhatsApp(
    "Halo Bu Tini, saya mau pesan makanan."
  );
  document.getElementById("tahun").textContent = new Date().getFullYear();
}

tampilkanMenu();
tampilkanStatus();
isiData();
