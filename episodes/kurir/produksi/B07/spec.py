"""Spesifikasi rakit B07 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B07_Suspensi_miring_dan_jatuh'
REKAMAN = ['rek', 'klip_b07']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 7', 'judul': 'Suspensi, miring, dan jatuh', 'sub': '', 'no': 7}}],
 2: [{'k': 'rek', 'a': 'b02', 'b': 'b02_akhir'}],
 3: [{'k': 'rek', 'a': 'b03', 'b': 'b03_akhir'}],
 4: [{'k': 'adegan',
      'nama': 'cekAI',
      'min': 6.0,
      'a': {'judul': 'Cek kerjaan AI',
            'baris': ['Versi pertama: belok penuh di atas 66 km/jam → langsung jatuh',
                      'Penyebab: setir diputar melebihi grip ban',
                      'Perbaikan: batasi sudut setir, v² / R ≤ grip'],
            'warna': 'coral',
            'muncul': [1, 2, 5]},
      'bg': ['rek', 'b03_akhir']},
     {'k': 'rek', 'a': 'b04', 'b': 'b04_akhir', 'kalimat': 4}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'adegan', 'nama': 'pegas', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b06', 'b': 'b06_akhir', 'kalimat': 3}],
 7: [{'k': 'rek', 'a': 'b07', 'b': 'b07_akhir'}],
 8: [{'k': 'adegan', 'nama': 'miring', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b08', 'b': 'b08_akhir', 'kalimat': 2}],
 9: [{'k': 'rek', 'a': 'b09', 'b': 'b09_akhir'}, {'k': 'klip', 'r': 'klip_b07', 'a': 0, 'b': 13, 'asli': True, 'kalimat': 2}]}
