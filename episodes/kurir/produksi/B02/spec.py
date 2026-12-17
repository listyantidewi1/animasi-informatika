"""Spesifikasi rakit B02 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B02_Langit_senja'
REKAMAN = ['rek', 'klip_b02']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 2', 'judul': 'Langit senja', 'sub': '', 'no': 2}},
     {'k': 'rek', 'a': 'b01', 'b': 'b01_akhir', 'kalimat': 3}],
 2: [{'k': 'rek', 'a': 'b02', 'b': 'b02_akhir'}],
 3: [{'k': 'adegan', 'nama': 'pmrem', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b03', 'b': 'b03_akhir', 'kalimat': 2}],
 4: [{'k': 'rek', 'a': 'b04', 'b': 'b04_akhir'}, {'k': 'klip', 'r': 'klip_b02', 'a': 0, 'b': 6, 'asli': True, 'kalimat': 2}]}
