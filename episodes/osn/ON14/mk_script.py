"""Sumber naskah ON14 -> script.json (dan naskah.md untuk Claude Doc)."""
import json
B=[]
def b(id,seg,scene,text,hold=0.6,**k): B.append(dict(id=id,seg=seg,scene=scene,text=text,hold=hold,**k))
K="kardus"
# 0 Kait
b("k1",0,K,"Di gudang Pak Dengklek ada tujuh puluh kotak kardus dengan berbagai ukuran. Ia boleh memasukkan kotak kecil ke dalam kotak yang lebih besar, tetapi setiap kotak hanya boleh berisi satu kotak. Berapa kotak paling sedikit yang masih terlihat dari luar?",mode="kait")
# 2 Cerita
b("q1",1,K,"Pak Dengklek ingin merapikan gudang di samping kandang bebeknya. Di gudang itu ada banyak kotak kardus, dan setiap kotak berbentuk kubus.",tag="SOAL",mode="gudang")
b("q2",1,K,"Sebuah kotak boleh dimasukkan ke dalam kotak lain, asalkan panjang sisinya lebih kecil. Jadi, dua kotak yang panjang sisinya sama tidak bisa saling dimasukkan.",tag="SOAL",mode="aturan")
b("q3",1,K,"Supaya gudang terlihat indah, setiap kotak yang dibuka hanya boleh berisi paling banyak satu kotak. Kotak di dalamnya juga boleh berisi satu kotak lagi, dan seterusnya, seperti boneka matryoshka dari Rusia.",tag="SOAL",mode="susun")
b("q4",1,K,"Pak Dengklek ingin banyaknya kotak yang terlihat dari luar sesedikit mungkin. Satu tumpukan kotak hanya terlihat sebagai satu kotak, yaitu kotak paling luarnya.",tag="SOAL",mode="tujuan")
# 3 Soal 17
b("bab3",2,"bab","",0.9)
b("a1",2,K,"Soal nomor tujuh belas. Ada sepuluh kotak dengan panjang sisi satu, satu, dua, dua, dua, tiga, tiga, empat, enam, dan delapan. Berapa kotak paling sedikit yang terlihat dari luar?",0.8,tag="SOAL 17",mode="soal17",soal=17)
b("a2",2,"coba","Coba hitung sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=17)
b("a3",2,K,"Kita coba susun mulai dari kotak terbesar. Kotak delapan diisi kotak enam, lalu kotak empat, lalu kotak tiga, lalu kotak dua, dan terakhir kotak satu. Enam kotak sudah masuk ke dalam satu tumpukan.",tag="PEMBAHASAN",mode="tumpuk1")
b("a4",2,K,"Sisa kotaknya adalah satu, dua, dua, dan tiga. Kita buat tumpukan kedua, yaitu kotak tiga, kotak dua, dan kotak satu. Kotak dua yang terakhir tidak punya tempat, sehingga ia menjadi tumpukan ketiga.",tag="PEMBAHASAN",mode="tumpuk2")
b("a5",2,K,"Tetapi, apakah dua tumpukan bisa cukup? Perhatikan ketiga kotak berukuran dua. Ketiganya sama besar, sehingga tidak ada yang bisa masuk ke kotak dua yang lain. Ketiga kotak itu pasti berada di tiga tumpukan yang berbeda.",tag="PEMBAHASAN",mode="sama")
b("a6",2,K,"Jadi, tiga tumpukan memang paling sedikit, dan susunan kita tadi sudah mencapainya. Jawaban soal tujuh belas adalah tiga.",1.0,tag="JAWABAN",mode="jawab17")
# 4 Soal 18
b("bab4",3,"bab","",0.9)
b("b1",3,K,"Soal nomor delapan belas adalah soal benar atau salah. Kalau semua kotak di gudang punya panjang sisi yang berbeda-beda, maka kotak yang terlihat dari luar paling sedikit hanya satu. Benar atau salah?",0.8,tag="SOAL 18",mode="soal18",soal=18)
b("b2",3,"coba","Coba pikirkan sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=18)
b("b3",3,K,"Kalau semua ukurannya berbeda, kita bisa mengurutkan kotak dari yang terkecil sampai yang terbesar. Setiap kotak pasti lebih kecil daripada kotak sesudahnya.",tag="PEMBAHASAN",mode="urut")
b("b4",3,K,"Jadi, kotak terkecil masuk ke kotak kedua, kotak kedua masuk ke kotak ketiga, dan seterusnya. Semua kotak menjadi satu tumpukan, sehingga hanya kotak terbesar yang terlihat. Jawaban soal delapan belas adalah benar.",1.0,tag="JAWABAN",mode="jawab18")
# 5 Soal 19
b("bab5",4,"bab","",0.9)
b("c1",4,K,"Soal nomor sembilan belas. Sekarang ada tujuh puluh kotak, dengan daftar ukuran seperti di tabel ini. Berapa kotak paling sedikit yang terlihat dari luar?",0.8,tag="SOAL 19",mode="soal19",soal=19)
b("c2",4,"coba","Coba hitung sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=19)
b("c3",4,K,"Dari soal tujuh belas, kita belajar satu hal penting. Kotak-kotak yang ukurannya sama pasti berada di tumpukan yang berbeda. Ukuran yang paling banyak adalah ukuran lima, yaitu sembilan belas kotak. Jadi, paling sedikit ada sembilan belas tumpukan.",tag="PEMBAHASAN",mode="batas19")
b("c4",4,K,"Sekarang, apakah sembilan belas tumpukan sudah cukup? Kita siapkan sembilan belas tumpukan. Lalu, untuk setiap ukuran, kita bagikan kotaknya ke tumpukan yang berbeda, satu kotak di setiap tumpukan.",tag="PEMBAHASAN",mode="bagi")
b("c5",4,K,"Tidak ada ukuran yang jumlahnya lebih dari sembilan belas. Jadi, setiap tumpukan mendapat paling banyak satu kotak dari setiap ukuran. Kotak-kotak dalam satu tumpukan pasti berbeda ukuran, sehingga bisa disusun dari yang terbesar sampai yang terkecil.",tag="PEMBAHASAN",mode="isi")
b("c6",4,K,"Jadi, sembilan belas tumpukan sudah cukup, dan kurang dari itu pasti tidak cukup. Jawaban soal sembilan belas adalah sembilan belas.",1.0,tag="JAWABAN",mode="jawab19")
# 6 Konsep
b("bab6",5,"bab","",0.9)
b("s1",5,"konsep_merpati","Kalau sembilan belas kotak berukuran lima dimasukkan ke delapan belas tumpukan saja, pasti ada satu tumpukan yang mendapat dua kotak berukuran lima. Alasan seperti ini disebut prinsip sarang merpati, atau pigeonhole principle.",tag="KONSEP")
b("s2",5,"konsep_pola","Polanya sama dengan banyak soal olimpiade. Pertama, kita cari batas bawah, yaitu jumlah yang tidak mungkin dikurangi lagi. Kedua, kita tunjukkan susunan yang mencapai batas itu. Kalau keduanya bertemu, jawaban kita pasti benar.",1.0,tag="KONSEP")
# 7 Penutup
b("bab7",6,"bab","",0.9)
b("t1",6,"skor","Mari kita ulang ketiga jawabannya. Jawaban soal tujuh belas adalah tiga. Jawaban soal delapan belas adalah benar. Jawaban soal sembilan belas adalah sembilan belas.",1.0)
b("t2",6,"kredit","Soal-soal ini berasal dari OSN-K Informatika tahun dua ribu dua puluh lima, nomor tujuh belas sampai sembilan belas, yang berjudul Menyimpan Kotak Penyimpanan. Terima kasih kepada Tim Olimpiade Komputer Indonesia yang telah menyusunnya.")
b("t3",6,"akhir","Coba pikirkan, kalau Pak Dengklek membeli lima kotak baru berukuran tiga belas untuk gudang di soal sembilan belas, berapa kotak paling sedikit yang terlihat sekarang? Tulis jawabanmu di kolom komentar. Sampai jumpa di soal berikutnya!",3.0)
S={"episode":"ON14","title":"Kotak di Dalam Kotak","label":"Bedah Soal OSN-K Informatika","kind":"osn","tanpa_waktu_baca":True,
 "osn":{"tahun":"2025","tingkat":"Kabupaten/Kota","jenjang":"SMA","nomor":"17–19","judul":"Menyimpan Kotak Penyimpanan","penyusun":"Tim Olimpiade Komputer Indonesia (TOKI)","jawaban":"3; BENAR; 19","sumber":[{"tahun":"2025","nomor":[17,18,19],"judul":"Menyimpan Kotak Penyimpanan"}]},
 "coba":{"17":["10 kotak · sisi 1, 1, 2, 2, 2, 3, 3, 4, 6, 8","Paling sedikit berapa kotak yang terlihat?"],"18":["semua panjang sisi berbeda-beda","Yang terlihat paling sedikit 1 kotak: BENAR atau SALAH?"],"19":["70 kotak · lihat tabel ukuran","Paling sedikit berapa kotak yang terlihat?"]},
 "kunci":[["SOAL 17","10 kotak","3","tiga"],["SOAL 18","semua ukuran berbeda","BENAR","benar"],["SOAL 19","70 kotak","19","sembilan",2]],
 "kredit":[["“Menyimpan Kotak Penyimpanan”","OSN-K Informatika 2025 · SMA · No. 17–19"]],
 "berikut":"Pembahasan lainnya di playlist Bedah Soal OSN-K Informatika","berikutLabel":"// TONTON JUGA",
 "_alur":[["Pahami ceritanya","kotak, ukuran, dan tumpukan"],["Kerjakan soalnya","nomor 17, 18, dan 19"],["Coba sendiri","pause, lalu bahas bersama"]],"alurJudul":"Satu cerita, tiga soal","alurKeys":[["pahami",1],["kerjakan",1],["coba",1]],
 "ajakan":"Tambah 5 kotak ukuran 13: berapa yang terlihat? Tulis di komentar",
 "engine":["../_inti/osn-core.js","../_inti/osn-umum.js","scenes.js"],"parts":{"ON14":{"segs":[0,1,2,3,4,5,6]}},
 "segments":["Kait","Soal · Kotak di dalam kotak","Soal 17 · Sepuluh kotak","Soal 18 · Semua ukuran berbeda","Soal 19 · Tujuh puluh kotak","Konsep · Prinsip sarang merpati","Penutup"],
 "tags":["KAIT","SOAL","SOAL 17","SOAL 18","SOAL 19","KONSEP","PENUTUP"],"recap":[],"next":{},"beats":B}
json.dump(S,open("script.json","w"),ensure_ascii=False,indent=1)
segn=S["segments"]; out=["# Naskah ON14 Kotak di Dalam Kotak",""]; cur=-1
for x in B:
    if x["seg"]!=cur: cur=x["seg"]; out+=[f"## {cur}. {segn[cur]}",""]
    if x["text"]: out+=[x["text"],""]
open("naskah.md","w").write("\n".join(out))
print(len(B), sum(len(x["text"]) for x in B))
