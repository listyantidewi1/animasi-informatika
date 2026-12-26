// Frontend WarungBuku (VERSI RENTAN — hanya untuk lab lokal)
// CELAH 2: AI sering meninggalkan kunci rahasia / service_role di kode yang dikirim ke browser!
const KUNCI_ADMIN = "wb_rahasia_contoh_9941";
let tokenAktif = "";
let userAktif = null;

document.getElementById("btnLogin").onclick = async () => {
  const email = document.getElementById("email").value;
  const sandi = document.getElementById("sandi").value;
  const r = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, sandi }),
  });
  const d = await r.json();
  if (r.ok) {
    tokenAktif = d.token;
    userAktif = d.user;
    document.getElementById("statusLogin").textContent = `Masuk sebagai ${d.user.nama}`;
  } else {
    document.getElementById("statusLogin").textContent = d.error;
  }
};

document.getElementById("btnPesan").onclick = async () => {
  const jumlah = Number(document.getElementById("jumlah").value);
  // CELAH 3: harga dikirim dari browser, dan server mempercayainya mentah-mentah
  const r = await fetch("/api/pesanan", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenAktif}` },
    body: JSON.stringify({ bukuId: 1, harga: 85000, jumlah }),
  });
  document.getElementById("hasil").textContent = JSON.stringify(await r.json(), null, 2);
};

document.getElementById("btnMuat").onclick = async () => {
  const r = await fetch("/api/pesanan");
  const semua = await r.json();
  // Di browser cuma difilter tampilannya — padahal seluruh data pelanggan sudah terkirim!
  const milikku = userAktif ? semua.filter((x) => x.pemilikId === userAktif.id) : [];
  document.getElementById("hasil").textContent = JSON.stringify(milikku, null, 2);
};
