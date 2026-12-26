// WarungBuku (VERSI AMAN — keempat celah ditambal, untuk lab lokal 127.0.0.1)
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT || 4011);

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

const SESI = new Map();       // token acak (256-bit) -> user
const GAGAL_LOGIN = new Map(); // ip -> daftar timestamp (ms)
let nextId = 103;

// TAMBALAN 4B: header keamanan dasar di setiap respons
const HEADER_AMAN = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "default-src 'self'",
};

function kirimJson(res, kode, data) {
  res.writeHead(kode, { "Content-Type": "application/json; charset=utf-8", ...HEADER_AMAN });
  res.end(JSON.stringify(data, null, 2) + "\n");
}

function bacaBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => { if (raw.length < 16384) raw += c; });
    req.on("end", () => { try { resolve(JSON.parse(raw || "{}")); } catch { resolve({}); } });
  });
}

function wajibLogin(req) {
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) return null;
  return SESI.get(auth.slice(7)) || null;
}

// TAMBALAN 4A: batas percobaan login (maks 5 gagal per menit per alamat IP asli socket)
function cekBatasLogin(ip) {
  const kini = Date.now();
  const daftar = (GAGAL_LOGIN.get(ip) || []).filter((t) => kini - t < 60_000);
  GAGAL_LOGIN.set(ip, daftar);
  return daftar.length >= 5;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const p = url.pathname;

  if (req.method === "GET" && (p === "/" || p === "/app.js")) {
    const file = p === "/" ? "index.html" : "app.js";
    const mime = p === "/" ? "text/html; charset=utf-8" : "application/javascript; charset=utf-8";
    res.writeHead(200, { "Content-Type": mime, ...HEADER_AMAN });
    return res.end(fs.readFileSync(path.join(__dirname, "public", file)));
  }

  if (req.method === "GET" && p === "/api/katalog") {
    return kirimJson(res, 200, Object.values(KATALOG));
  }

  if (req.method === "POST" && p === "/api/login") {
    const ip = req.socket.remoteAddress || "127.0.0.1";
    if (cekBatasLogin(ip)) {
      return kirimJson(res, 429, { error: "Terlalu banyak percobaan login, coba lagi 1 menit" });
    }
    const b = await bacaBody(req);
    const u = PENGGUNA.find((x) => x.email === b.email && x.sandi === b.sandi);
    if (!u) {
      const d = GAGAL_LOGIN.get(ip) || [];
      d.push(Date.now());
      GAGAL_LOGIN.set(ip, d);
      return kirimJson(res, 401, { error: "Email atau kata sandi salah" });
    }
    GAGAL_LOGIN.delete(ip);
    const token = crypto.randomBytes(32).toString("hex");
    SESI.set(token, u);
    return kirimJson(res, 200, { token, user: { id: u.id, nama: u.nama, role: u.role } });
  }

  // TAMBALAN 1A: wajib login, dan server HANYA mengirim baris milik pengguna ini (pola RLS)
  if (req.method === "GET" && p === "/api/pesanan") {
    const u = wajibLogin(req);
    if (!u) return kirimJson(res, 401, { error: "Silakan login dulu" });
    return kirimJson(res, 200, PESANAN.filter((x) => x.pemilikId === u.id));
  }

  // TAMBALAN 1B: cek kepemilikan sebelum mengembalikan pesanan berdasarkan ID (anti IDOR/BOLA)
  if (req.method === "GET" && /^\/api\/pesanan\/\d+$/.test(p)) {
    const u = wajibLogin(req);
    if (!u) return kirimJson(res, 401, { error: "Silakan login dulu" });
    const id = Number(p.split("/").pop());
    const item = PESANAN.find((x) => x.id === id);
    if (!item) return kirimJson(res, 404, { error: "Pesanan tidak ditemukan" });
    if (item.pemilikId !== u.id && u.role !== "admin") {
      return kirimJson(res, 403, { error: "Akses ditolak: bukan pesanan milikmu" });
    }
    return kirimJson(res, 200, item);
  }

  // TAMBALAN 3: harga selalu diambil dari KATALOG server; jumlah wajib bulat 1..20
  if (req.method === "POST" && p === "/api/pesanan") {
    const u = wajibLogin(req);
    if (!u) return kirimJson(res, 401, { error: "Silakan login dulu" });
    const b = await bacaBody(req);
    const buku = KATALOG[Number(b.bukuId)];
    if (!buku) return kirimJson(res, 400, { error: "Buku tidak tersedia di katalog" });
    const jumlah = Number(b.jumlah);
    if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 20) {
      return kirimJson(res, 400, { error: "Jumlah harus bilangan bulat 1 sampai 20" });
    }
    const baru = {
      id: nextId++, pemilikId: u.id, nama: u.nama, email: u.email,
      hp: "0812-0000-0000", alamat: "Malang",
      buku: buku.judul, jumlah, total: buku.harga * jumlah,
    };
    PESANAN.push(baru);
    return kirimJson(res, 201, baru);
  }

  // TAMBALAN 2 & 4: tanpa kunci statis di frontend; cek sesi + role admin di server
  if (req.method === "GET" && p === "/api/admin/ekspor") {
    const u = wajibLogin(req);
    if (!u) return kirimJson(res, 401, { error: "Silakan login dulu" });
    if (u.role !== "admin") {
      return kirimJson(res, 403, { error: "Khusus admin" });
    }
    return kirimJson(res, 200, {
      pengguna: PENGGUNA.map((x) => ({ id: x.id, nama: x.nama, email: x.email, role: x.role })),
      pesanan: PESANAN,
    });
  }

  kirimJson(res, 404, { error: "Rute tidak ditemukan" });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`WarungBuku (aman) berjalan di http://127.0.0.1:${PORT}`);
});
