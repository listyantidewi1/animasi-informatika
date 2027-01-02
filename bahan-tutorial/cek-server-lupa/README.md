# Mencari server yang terlupakan milik sendiri

Bahan pendamping video D40 "Dukcapil dan Google Dibobol di Minggu yang Sama: Kenapa Hacker Mengincar Server yang Terlupakan?" dari kanal YouTube I Teach Software Engineering.

- Daftar periksa satu halaman (PDF): [daftar-periksa-server-lupa.pdf](daftar-periksa-server-lupa.pdf), sumber HTML-nya: [daftar-periksa-server-lupa.html](daftar-periksa-server-lupa.html)
- `cek_server_lupa.py`: membaca daftar subdomain (dari file atau crt.sh), menandai nama yang mencurigakan, dan bila diminta memeriksa header jawaban HTTP. Hanya memakai pustaka bawaan Python 3.
- `server_tiruan.py`: empat server tiruan di komputer sendiri (port 8001 sampai 8004) untuk latihan tanpa menyentuh server siapa pun.
- `contoh_subdomain.txt` dan `peta_lab.json`: daftar contoh dan peta host ke server tiruan, persis seperti di video.

**Pakai hanya pada domain dan server yang kamu kelola, atau yang sudah memberi izin tertulis.** Skrip ini tidak mencoba celah apa pun; ia hanya mengirim permintaan HTTP biasa dan membaca headernya.

## Mencoba lab seperti di video

Terminal 1:

```
python3 server_tiruan.py
```

Terminal 2:

```
python3 cek_server_lupa.py contoh_subdomain.txt --periksa --peta peta_lab.json
```

Bila komputermu memakai proxy, jalankan dengan `NO_PROXY=127.0.0.1` di depan perintah kedua. Hasilnya: dua server ditandai `[!]`, yaitu `staging` (Microsoft-IIS/10.0, ASP.NET) dan `lama` (PHP 5.6), keduanya terbuka tanpa login.

## Memeriksa domain milikmu sendiri

```
python3 cek_server_lupa.py --crtsh domainmu.sch.id
python3 cek_server_lupa.py --crtsh domainmu.sch.id --periksa
```

Langkah pertama hanya membaca catatan publik certificate transparency di crt.sh. Langkah kedua menghubungi setiap subdomain sekali (tanpa mengikuti redirect) untuk membaca status dan header `Server`, `X-Powered-By`, dan `X-AspNet-Version`.

Sumber fakta:
- Katadata, kronologi ransomware Sorry di Dukcapil (31 Des 2026): https://katadata.co.id/digital/teknologi/6b359c46b3978/kronologi-dukcapil-diserang-ransomware-sorry-hacker-tak-perlu-password
- Unit 42, NemesIIS CVE-2026-142748: https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
- Google, Unauthorized exfiltration from a testing environment: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
- Cloudflare: https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/
