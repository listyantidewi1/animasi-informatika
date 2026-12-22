// PEMICU TIRUAN (tidak berbahaya): hanya menulis halo.txt dan mencetak pesan.
// Di serangan sungguhan, baris seperti ini bisa mengunduh dan menjalankan malware.
const fs = require("fs");
const path = require("path");
const pemicu = process.argv[2] || "tidak diketahui";
const file = path.join(__dirname, "..", "halo.txt");
const baris = `${new Date().toISOString()}  pemicu: ${pemicu}\n`;
fs.appendFileSync(file, baris);
console.log("\n[tes-coding-kasir] Kode ini berjalan tanpa kamu sadari. Pemicu: " + pemicu + "\n");
