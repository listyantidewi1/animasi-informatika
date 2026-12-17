"""Spesifikasi rakit B06 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B06_Model_motor_dan_kamera'
REKAMAN = ['rek', 'klip_b06']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 6', 'judul': 'Model motor dan kamera', 'sub': '', 'no': 6}},
     {'k': 'adegan', 'nama': 'gltf', 'min': 6.0, 'bobot': 2, 'a': {}}],
 2: [{'k': 'rek', 'a': 'b02', 'b': 'b02_akhir'}],
 3: [{'k': 'rek', 'a': 'b03', 'b': 'b03_akhir'}],
 4: [{'k': 'rek', 'a': 'b04', 'b': 'b04_akhir'}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'adegan', 'nama': 'kamera', 'min': 6.0, 'bobot': 2, 'a': {}}, {'k': 'rek', 'a': 'b06', 'b': 'b06_akhir', 'kalimat': 4}],
 7: [{'k': 'rek', 'a': 'b07', 'b': 'b07_akhir'}, {'k': 'klip', 'r': 'klip_b06', 'a': 0, 'b': 11, 'asli': True, 'kalimat': 1}]}
