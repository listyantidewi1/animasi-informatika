// WarungBuku (VERSI RENTAN — hanya untuk lab lokal 127.0.0.1, JANGAN dipakai di produksi!)
// Contoh pola aplikasi hasil vibe coding yang tampak mulus di browser, tetapi menyimpan 4 celah umum.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT || 4010);
const KUNCI_ADMIN = "wb_rahasia_contoh_9941"; // CELAH 2: kunci ditulis langsung di kode & disalin ke frontend

const KATALOG = {
  1: { id: 1, judul: "Algoritma Dasar", harga: 85000 },
  2: { id: 2, judul: "Struktur Data Praktis", harga: 65000 },
};

const PENGGUNA = [
  { id: 1, nama: "Sinta", email: "sinta@contoh.example", sandi: "sinta123", role: "pembeli" },
  { id: 2, nama: "Budi",  email: "budi@contoh.example",  sandi: "budi123",  role: "pembeli" },
  { id: 99, nama: "Admin", email: "admin@contoh.example", sandi: "admin999", role: "admin" },
];

const PESANAN = [
  { id: 101, pemilikId: 1, nama: "Sinta", email: "sinta@contoh.example", hp: "0812-0000-0101",
    alamat: "Jl. Mawar 12, Malang", buku: "Algoritma Dasar", jumlah: 1, total: 85000 },
  { id: 102, pemilikId: 2, nama: "Budi",  email: "budi@contoh.example",  hp: "0812-0000-0202",
    alamat: "Jl. Melati 7, Malang", buku: "Struktur Data Praktis", jumlah: 1, total: 65000 },
];

const SESI = new Map(); // token -> user
let nextId = 103;

function kirimJson(res, kode, data) {
  // CELAH 4B: tidak memasang header keamanan (X-Content-Type-Options, X-Frame-Options, CSP)
  res.writeHead(kode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2) + "\n");
}

function bacaBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => { raw += c; });
    req.on("end", () => { try { resolve(JSON.parse(raw || "{}")); } catch { resolve({}); } });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const p = url.pathname;

  if (req.method === "GET" && (p === "/" || p === "/app.js")) {
    const file = p === "/" ? "index.html" : "app.js";
    const mime = p === "/" ? "text/html; charset=utf-8" : "application/javascript; charset=utf-8";
    res.writeHead(200, { "Content-Type": mime });
    return res.end(fs.readFileSync(path.join(__dirname, "public", file)));
  }

  if (req.method === "GET" && p === "/api/katalog") {
    return kirimJson(res, 200, Object.values(KATALOG));
  }

  // CELAH 4A: login tanpa rate limit (bisa ditebak berkali-kali dalam satu detik)
  if (req.method === "POST" && p === "/api/login") {
    const b = await bacaBody(req);
    const u = PENGGUNA.find((x) => x.email === b.email && x.sandi === b.sandi);
    if (!u) return kirimJson(res, 401, { error: "Email atau kata sandi salah" });
    const token = `tok_${u.id}_${Date.now()}`;
    SESI.set(token, u);
    return kirimJson(res, 200, { token, user: { id: u.id, nama: u.nama, role: u.role } });
  }

  // CELAH 1A (pola tabel tanpa RLS): semua pesanan bisa dibaca tanpa login!
  if (req.method === "GET" && p === "/api/pesanan") {
    return kirimJson(res, 200, PESANAN);
  }

  // CELAH 1B (IDOR / OWASP API1): hanya mencari berdasarkan ID, tidak mengecek pemilikId!
  if (req.method === "GET" && /^\/api\/pesanan\/\d+$/.test(p)) {
    const id = Number(p.split("/").pop());
    const item = PESANAN.find((x) => x.id === id);
    if (!item) return kirimJson(res, 404, { error: "Pesanan tidak ditemukan" });
    return kirimJson(res, 200, item);
  }

  // CELAH 3 (OWASP API3 / logika bisnis): langsung percaya harga dan jumlah dari browser!
  if (req.method === "POST" && p === "/api/pesanan") {
    const tok = (req.headers.authorization || "").replace("Bearer ", "");
    const u = SESI.get(tok);
    if (!u) return kirimJson(res, 401, { error: "Silakan login dulu" });
    const b = await bacaBody(req);
    const buku = KATALOG[b.bukuId] || KATALOG[1];
    const harga = b.harga ?? buku.harga;
    const jumlah = Number(b.jumlah ?? 1);
    const baru = {
      id: nextId++, pemilikId: u.id, nama: u.nama, email: u.email,
      hp: b.hp || "0812-0000-0000", alamat: b.alamat || "Malang",
      buku: buku.judul, jumlah, total: harga * jumlah,
    };
    PESANAN.push(baru);
    return kirimJson(res, 201, baru);
  }

  // CELAH 2 & 4: memakai kunci statis yang bocor di app.js, tanpa cek sesi role admin
  if (req.method === "GET" && p === "/api/admin/ekspor") {
    if (req.headers["x-admin-key"] !== KUNCI_ADMIN) {
      return kirimJson(res, 403, { error: "Kunci admin salah" });
    }
    return kirimJson(res, 200, { pengguna: PENGGUNA.map((x) => ({ id: x.id, nama: x.nama, email: x.email, role: x.role })), pesanan: PESANAN });
  }

  kirimJson(res, 404, { error: "Rute tidak ditemukan" });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`WarungBuku (rentan) berjalan di http://127.0.0.1:${PORT}`);
});
