// =====================================================
//  DATA WARUNG: ubah bagian ini kalau ada yang berubah
// =====================================================

// GANTI: nomor WhatsApp Bu Tini, diawali 62 (tanpa 0, spasi, atau tanda +)
const NOMOR_WA = "6280000000000";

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

// Keranjang: jumlah porsi tiap menu, urutannya sama dengan DAFTAR_MENU
const keranjang = DAFTAR_MENU.map(function () {
  return 0;
});

// Mengubah angka 15000 menjadi "Rp15.000"
function formatRupiah(angka) {
  return "Rp" + new Intl.NumberFormat("id-ID").format(angka);
}

// Membuat link WhatsApp dengan pesan yang sudah terisi
function linkWhatsApp(pesan) {
  return "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(pesan);
}

// Membuat tombol kecil Tambah (+) atau Kurang (−)
function buatTombol(simbol, aksi, label, nomor) {
  const tombol = document.createElement("button");
  tombol.type = "button";
  tombol.className = "tombol-jumlah";
  tombol.textContent = simbol;
  tombol.dataset.aksi = aksi;
  tombol.dataset.nomor = nomor;
  tombol.title = label;
  tombol.setAttribute("aria-label", label);
  return tombol;
}

// Membuat kartu menu satu per satu
function tampilkanMenu() {
  const wadah = document.getElementById("daftar-menu");

  DAFTAR_MENU.forEach(function (menu, nomor) {
    const kartu = document.createElement("li");
    kartu.className = "kartu-menu";
    kartu.id = "menu-" + nomor;

    const info = document.createElement("div");

    const nama = document.createElement("p");
    nama.className = "nama-menu";
    nama.textContent = menu.nama;

    const harga = document.createElement("p");
    harga.className = "harga-menu";
    harga.textContent = formatRupiah(menu.harga);

    info.append(nama, harga);

    const pengatur = document.createElement("div");
    pengatur.className = "pengatur-jumlah";

    const angka = document.createElement("span");
    angka.className = "angka-jumlah";
    angka.textContent = "0";
    angka.setAttribute("aria-live", "polite");

    pengatur.append(
      buatTombol("−", "kurang", "Kurang " + menu.nama, nomor),
      angka,
      buatTombol("+", "tambah", "Tambah " + menu.nama, nomor)
    );

    kartu.append(info, pengatur);
    wadah.appendChild(kartu);
  });

  // Satu pendengar klik untuk semua tombol Tambah/Kurang
  wadah.addEventListener("click", function (event) {
    const tombol = event.target.closest(".tombol-jumlah");
    if (!tombol) return;

    const nomor = Number(tombol.dataset.nomor);
    if (tombol.dataset.aksi === "tambah") {
      keranjang[nomor] += 1;
    } else if (keranjang[nomor] > 0) {
      keranjang[nomor] -= 1;
    }
    perbaruiKeranjang();
  });
}

// Menyusun pesan WhatsApp dari isi keranjang
function susunPesan(totalPorsi, totalHarga) {
  if (totalPorsi === 0) {
    return "Halo Bu Tini, saya mau pesan makanan.";
  }

  const baris = ["Halo Bu Tini, saya mau pesan:"];
  DAFTAR_MENU.forEach(function (menu, nomor) {
    const jumlah = keranjang[nomor];
    if (jumlah > 0) {
      baris.push(
        "- " + jumlah + "x " + menu.nama + " = " + formatRupiah(jumlah * menu.harga)
      );
    }
  });
  baris.push("");
  baris.push("Total: " + totalPorsi + " porsi, " + formatRupiah(totalHarga));
  baris.push("Terima kasih.");
  return baris.join("\n");
}

// Memperbarui angka di kartu, ringkasan di bawah, dan link WhatsApp
function perbaruiKeranjang() {
  let totalPorsi = 0;
  let totalHarga = 0;

  DAFTAR_MENU.forEach(function (menu, nomor) {
    const jumlah = keranjang[nomor];
    totalPorsi += jumlah;
    totalHarga += jumlah * menu.harga;

    const kartu = document.getElementById("menu-" + nomor);
    kartu.querySelector(".angka-jumlah").textContent = jumlah;
    kartu.querySelector('[data-aksi="kurang"]').disabled = jumlah === 0;
    kartu.classList.toggle("dipilih", jumlah > 0);
  });

  const ringkasan = document.getElementById("ringkasan");
  if (totalPorsi === 0) {
    ringkasan.textContent = "Belum ada pesanan";
  } else {
    ringkasan.textContent = totalPorsi + " porsi · " + formatRupiah(totalHarga);
  }

  document.getElementById("tombol-wa").href = linkWhatsApp(
    susunPesan(totalPorsi, totalHarga)
  );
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

// Mengisi alamat, link Google Maps, dan tahun
function isiData() {
  document.getElementById("alamat").textContent = ALAMAT;
  document.getElementById("link-maps").href =
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ALAMAT);
  document.getElementById("tahun").textContent = new Date().getFullYear();
}

tampilkanMenu();
tampilkanStatus();
isiData();
perbaruiKeranjang();
