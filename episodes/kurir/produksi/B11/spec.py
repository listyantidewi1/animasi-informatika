"""Spesifikasi rakit B11 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B11_Malam_dan_hujan'
REKAMAN = ['rek', 'klip_b11']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 11', 'judul': 'Malam dan hujan', 'sub': '', 'no': 11}}],
 2: [{'k': 'adegan',
      'nama': 'cekAI',
      'min': 6.0,
      'a': {'judul': 'Cek kerjaan AI',
            'baris': ['Versi pertama: memotret ulang langit di setiap frame',
                      'Akibat: peralihan malam sangat patah-patah',
                      'Perbaikan: potret hanya di awal, tengah, dan akhir'],
            'warna': 'coral',
            'muncul': [1, 1, 2]}},
     {'k': 'rek', 'a': 'b02', 'b': 'b02_akhir', 'kalimat': 2}],
 3: [{'k': 'rek', 'a': 'b03', 'b': 'b03_akhir'}],
 4: [{'k': 'rek', 'a': 'b04', 'b': 'b04_akhir'}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'adegan', 'nama': 'genangan', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b06', 'b': 'b06_akhir'}],
 7: [{'k': 'rek', 'a': 'b07', 'b': 'b07_akhir'}],
 8: [{'k': 'rek', 'a': 'b08', 'b': 'b08_akhir'}],
 9: [{'k': 'rek', 'a': 'b09', 'b': 'b09_akhir'}],
 10: [{'k': 'rek', 'a': 'b10', 'b': 'b10_akhir'}, {'k': 'klip', 'r': 'klip_b11', 'a': 0, 'b': 13, 'asli': True, 'kalimat': 1}]}
