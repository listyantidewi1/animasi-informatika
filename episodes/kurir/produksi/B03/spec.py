"""Spesifikasi rakit B03 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B03_Kota_dari_seed'
REKAMAN = ['rek', 'klip_b03']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 3', 'judul': 'Kota dari seed', 'sub': '', 'no': 3}},
     {'k': 'adegan', 'nama': 'petaKota', 'min': 6.0, 'bobot': 2, 'a': {}}],
 2: [{'k': 'rek', 'a': 'b02', 'b': 'b02_akhir'}],
 3: [{'k': 'adegan', 'nama': 'seed', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b03', 'b': 'b03_akhir', 'kalimat': 2}],
 4: [{'k': 'rek', 'a': 'b04', 'b': 'b04_akhir'}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'rek', 'a': 'b06', 'b': 'b06_akhir'}],
 7: [{'k': 'adegan', 'nama': 'blok', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b07', 'b': 'b07_akhir', 'kalimat': 3}],
 8: [{'k': 'adegan', 'nama': 'instanced', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b08', 'b': 'b08_akhir', 'kalimat': 3}],
 9: [{'k': 'rek', 'a': 'b09', 'b': 'b09_akhir'}],
 10: [{'k': 'rek', 'a': 'b10', 'b': 'b10_akhir'}, {'k': 'klip', 'r': 'klip_b03', 'a': 0, 'b': 10, 'asli': True, 'kalimat': 2}]}
