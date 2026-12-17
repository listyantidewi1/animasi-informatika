"""Spesifikasi rakit B08 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B08_Tabrakan'
REKAMAN = ['rek', 'klip_b08']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 8', 'judul': 'Tabrakan', 'sub': '', 'no': 8}}],
 2: [{'k': 'adegan', 'nama': 'tigaLingkaran', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b02', 'b': 'b02_akhir', 'kalimat': 2}],
 3: [{'k': 'rek', 'a': 'b03', 'b': 'b03_akhir'}],
 4: [{'k': 'adegan', 'nama': 'titikTerdekat', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b04', 'b': 'b04_akhir', 'kalimat': 2}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'rek', 'a': 'b06', 'b': 'b06_akhir'}, {'k': 'klip', 'r': 'klip_b08', 'a': 0, 'b': 8, 'asli': True, 'kalimat': 3}]}
