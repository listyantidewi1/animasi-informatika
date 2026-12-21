const test = require("node:test");
const assert = require("node:assert");
const { hitungTotal } = require("../src/kasir");
test("total dua barang", () => {
  assert.strictEqual(hitungTotal([{ nama: "Es teh", harga: 5000, jumlah: 2 }, { nama: "Nasi goreng", harga: 15000, jumlah: 1 }]), 25000);
});
test("diskon 10% di atas Rp100.000", () => {
  assert.strictEqual(hitungTotal([{ nama: "Paket", harga: 120000, jumlah: 1 }]), 108000);
});
