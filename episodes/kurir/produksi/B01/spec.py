"""Spesifikasi rakit B01 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B01_Dunia_3D_pertama'
REKAMAN = ['rek', 'klip_b01']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 1', 'judul': 'Dunia 3D pertama', 'sub': '', 'no': 1}},
     {'k': 'adegan', 'nama': 'tigaSerangkai', 'min': 6.0, 'bobot': 2, 'a': {}}],
 2: [{'k': 'rek', 'a': 'b02', 'b': 'b02_akhir'}],
 3: [{'k': 'rek', 'a': 'b03', 'b': 'b03_akhir'}],
 4: [{'k': 'rek', 'a': 'b04', 'b': 'b04_akhir'}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'rek', 'a': 'b06', 'b': 'b06_akhir'}, {'k': 'klip', 'r': 'klip_b01', 'a': 0, 'b': 6, 'asli': True, 'kalimat': 2}]}
