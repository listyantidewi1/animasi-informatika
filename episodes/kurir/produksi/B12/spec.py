"""Spesifikasi rakit B12 (dibuat alat/gen_spec.py dari naskah.py; jangan disunting tangan)."""
NAMA = 'B12_Main_di_HP_dan_rilis'
REKAMAN = ['rek', 'klip_b12', 'lengkap_kota_drone_senja', 'lengkap_zebra_rhk', 'lengkap_gerobak_malam', 'lengkap_kucing', 'lengkap_gang_melati', 'lengkap_hook_kopi']
BEATS = {1: [{'k': 'adegan', 'nama': 'kartuBab', 'min': 5.0, 'bobot': 0.2, 'a': {'bab': 'Bab 12', 'judul': 'Main di HP dan rilis', 'sub': '', 'no': 12}},
     {'k': 'rek', 'a': 'b01', 'b': 'b01_akhir', 'kalimat': 2}],
 2: [{'k': 'rek', 'a': 'b02', 'b': 'b02_akhir'}],
 3: [{'k': 'rek', 'a': 'b03', 'b': 'b03_akhir'}],
 4: [{'k': 'adegan',
      'nama': 'catatanK',
      'min': 6.0,
      'a': {'judul': 'Mencoba di HP',
            'baris': ['HP dan laptop di Wi-Fi yang sama', 'Lihat alamat Network di terminal Vite', 'Buka alamat itu di browser HP'],
            'warna': None,
            'muncul': [0, 1, 2]},
      'bg': ['rek', 'b03_akhir']},
     {'k': 'klip', 'r': 'klip_b12', 'a': 0, 'b': 8, 'asli': True, 'kalimat': 2}],
 5: [{'k': 'rek', 'a': 'b05', 'b': 'b05_akhir'}],
 6: [{'k': 'klip', 'r': 'lengkap_kota_drone_senja', 'a': 0, 'b': 6, 'asli': True, 'kalimat': 0},
     {'k': 'klip', 'r': 'lengkap_zebra_rhk', 'a': 0, 'b': 3.5, 'asli': True, 'kalimat': 1},
     {'k': 'klip', 'r': 'lengkap_gerobak_malam', 'a': 0, 'b': 3, 'asli': True},
     {'k': 'klip', 'r': 'lengkap_kucing', 'a': 0, 'b': 3.5, 'asli': True},
     {'k': 'klip', 'r': 'lengkap_gang_melati', 'a': 0, 'b': 5, 'asli': True},
     {'k': 'klip', 'r': 'lengkap_hook_kopi', 'a': 0, 'b': 7, 'asli': True, 'kalimat': 2}],
 7: [{'k': 'adegan', 'nama': 'tantangan', 'min': 6.0, 'bobot': 2, 'a': {}}]}
