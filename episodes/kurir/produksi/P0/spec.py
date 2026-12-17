"""Spesifikasi rakit P0 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'P0_Pembuka'
REKAMAN = ['klip_p0a', 'klip_p0b', 'klip_p0c']
BEATS = {1: [{'k': 'klip', 'r': 'klip_p0a', 'a': 0, 'b': 13, 'asli': True}],
 2: [{'k': 'klip', 'r': 'klip_p0b', 'a': 0, 'b': 13, 'asli': True}],
 3: [{'k': 'klip', 'r': 'klip_p0c', 'a': 0, 'b': 12, 'asli': True}],
 4: [{'k': 'adegan',
      'nama': 'peta',
      'min': 6.0,
      'bobot': 2,
      'a': {'bab': ['Dunia 3D pertama',
                    'Langit senja',
                    'Kota dari seed',
                    'Rumah, toko, dan lampu jalan',
                    'Fisika motor',
                    'Model motor dan kamera',
                    'Suspensi, miring, dan jatuh',
                    'Tabrakan',
                    'Pesanan dan paket rapuh',
                    'Lalu lintas',
                    'Malam dan hujan',
                    'Main di HP dan rilis']}}],
 5: [{'k': 'adegan', 'nama': 'github', 'min': 6.0, 'bobot': 2, 'a': {}}]}
