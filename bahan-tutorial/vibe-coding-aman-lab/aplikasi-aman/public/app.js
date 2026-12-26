// Frontend WarungBuku (VERSI AMAN — tidak ada kunci rahasia di browser)
let tokenAktif = "";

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
    document.getElementById("statusLogin").textContent = `Masuk sebagai ${d.user.nama}`;
  } else {
    document.getElementById("statusLogin").textContent = d.error;
  }
};

document.getElementById("btnPesan").onclick = async () => {
  const jumlah = Number(document.getElementById("jumlah").value);
  // Hanya kirim bukuId dan jumlah; harga selalu dihitung di server
  const r = await fetch("/api/pesanan", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenAktif}` },
    body: JSON.stringify({ bukuId: 1, jumlah }),
  });
  document.getElementById("hasil").textContent = JSON.stringify(await r.json(), null, 2);
};

document.getElementById("btnMuat").onclick = async () => {
  const r = await fetch("/api/pesanan", {
    headers: { Authorization: `Bearer ${tokenAktif}` },
  });
  document.getElementById("hasil").textContent = JSON.stringify(await r.json(), null, 2);
};
