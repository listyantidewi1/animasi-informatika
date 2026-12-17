"""Spesifikasi rakit B10 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B10_Lalu_lintas'
REKAMAN = ['rek', 'klip_b10']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 10', 'judul': 'Lalu lintas', 'sub': '', 'no': 10}}],
 2: [{'k': 'adegan', 'nama': 'siklus', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b02', 'b': 'b02_akhir', 'kalimat': 3}],
 3: [{'k': 'adegan',
      'nama': 'cekAI',
      'min': 6.0,
      'a': {'judul': 'Cek kerjaan AI',
            'baris': ['Versi pertama: 4 dari 18 mobil macet selamanya',
                      'Penyebab: dua arah bisa hijau bersamaan',
                      'Perbaikan: 1 detik semua merah di tiap pergantian'],
            'warna': 'coral',
            'muncul': [1, 1, 2]},
      'bg': ['rek', 'b02_akhir']}],
 4: [{'k': 'rek', 'a': 'b04', 'b': 'b04_akhir'}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'rek', 'a': 'b06', 'b': 'b06_akhir'}],
 7: [{'k': 'rek', 'a': 'b07', 'b': 'b07_akhir'}],
 8: [{'k': 'rek', 'a': 'b08', 'b': 'b08_akhir'}],
 9: [{'k': 'rek', 'a': 'b09', 'b': 'b09_akhir'}],
 10: [{'k': 'rek', 'a': 'b10', 'b': 'b10_akhir'}],
 11: [{'k': 'rek', 'a': 'b11', 'b': 'b11_akhir'}, {'k': 'klip', 'r': 'klip_b10', 'a': 0, 'b': 12, 'asli': True, 'kalimat': 1}]}
