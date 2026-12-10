"""Sumber naskah ON13 -> script.json (dan naskah.md untuk Claude Doc)."""
import json
B=[]
def b(id,seg,scene,text,hold=0.6,**k): B.append(dict(id=id,seg=seg,scene=scene,text=text,hold=hold,**k))
K="kandang"
# 0 Kait
b("k1",0,K,"Ada sepuluh bebek, dan setiap bebek punya petak favorit di pekarangan. Pak Dengklek ingin membangun satu kandang yang memuat semua petak favorit itu, tetapi pagarnya harus sependek mungkin. Berapa panjang pagar paling pendek yang ia butuhkan?",mode="kait")
# 2 Cerita
b("q1",1,K,"Pak Dengklek punya pekarangan yang luas, dan pekarangan itu terbagi menjadi petak-petak berukuran satu kali satu satuan. Setiap bebek punya satu petak favorit, dan tidak ada dua bebek yang punya petak favorit yang sama.",tag="SOAL",mode="petak")
b("q2",1,K,"Pak Dengklek ingin membangun sebuah kandang, sehingga semua petak favorit berada di dalam kandang. Pagar kandang harus mengikuti garis petak, yaitu mendatar atau tegak, dan pagarnya tidak boleh saling bersilangan.",tag="SOAL",mode="aturan")
b("q3",1,K,"Ini adalah contoh kandang untuk sepuluh bebek. Bentuknya berliku, dan kelilingnya empat puluh dua satuan. Keliling adalah panjang seluruh pagar yang mengelilingi kandang.",tag="SOAL",mode="contoh")
b("q4",1,K,"Karena pagar itu mahal, Pak Dengklek ingin membangun kandang yang kelilingnya sekecil mungkin.",tag="SOAL",mode="tujuan")
# 3 Soal 11
b("bab3",2,"bab","",0.9)
b("a1",2,K,"Soal nomor sebelas. Ada sepuluh bebek dengan petak favorit seperti di gambar ini. Berapa satuan keliling kandang paling kecil yang mungkin?",0.8,tag="SOAL 11",mode="soal",soal=11)
b("a2",2,"coba","Coba hitung sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=11)
b("a3",2,K,"Pertama, perhatikan bebek yang posisinya paling pinggir. Dari bebek paling kiri sampai bebek paling kanan, ada tujuh kolom petak. Dari bebek paling atas sampai bebek paling bawah, ada tujuh baris petak.",tag="PEMBAHASAN",mode="pinggir")
b("a4",2,K,"Sekarang, bayangkan kita berjalan menyusuri pagar sampai kembali ke titik awal. Kita pasti berjalan dari sisi paling kiri ke sisi paling kanan, lalu kembali lagi. Jadi, pagar mendatarnya paling sedikit dua kali tujuh, yaitu empat belas satuan.",tag="PEMBAHASAN",mode="jalan")
b("a5",2,K,"Dengan alasan yang sama, pagar tegaknya juga paling sedikit empat belas satuan. Artinya, keliling kandang tidak mungkin kurang dari dua puluh delapan satuan.",tag="PEMBAHASAN",mode="batas")
b("a6",2,K,"Kandang berbentuk persegi tujuh kali tujuh punya keliling tepat dua puluh delapan, dan semua bebek ada di dalamnya. Jadi, kandang berliku pada contoh tadi justru lebih boros. Jawaban soal sebelas adalah dua puluh delapan.",1.0,tag="JAWABAN",mode="jawab11")
# 4 Soal 12
b("bab4",3,"bab","",0.9)
b("b1",3,K,"Soal nomor dua belas. Sekarang, Pak Dengklek punya tiga bebek, tetapi kita hanya tahu petak favorit dua bebek, seperti di gambar ini. Keliling kandang paling kecilnya adalah enam belas satuan. Ada berapa kemungkinan petak favorit bebek ketiga?",0.8,tag="SOAL 12",mode="soal12",soal=12)
b("b2",3,"coba","Coba hitung sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=12)
b("b3",3,K,"Dari soal sebelas, kita tahu bahwa keliling paling kecil adalah dua kali lebar ditambah tinggi dari kotak terkecil yang memuat semua bebek. Dalam informatika, kotak ini disebut bounding box.",tag="PEMBAHASAN",mode="bbox")
b("b4",3,K,"Keliling enam belas berarti lebar ditambah tinggi bounding box sama dengan delapan. Dua bebek yang sudah ada membuat bounding box selebar tiga dan setinggi dua. Jumlahnya baru lima, jadi bebek ketiga harus menambah tiga lagi.",tag="PEMBAHASAN",mode="kurang3")
b("b5",3,K,"Bebek ketiga bisa keluar ke kiri atau ke kanan sejauh tiga petak. Untuk itu, ada empat petak. Bebek ketiga juga bisa keluar ke atas atau ke bawah sejauh tiga petak, dan untuk itu ada enam petak.",tag="PEMBAHASAN",mode="lurus")
b("b6",3,K,"Terakhir, bebek ketiga bisa keluar ke arah serong, misalnya satu petak ke samping dan dua petak ke atas. Di setiap pojok ada dua petak seperti itu, sehingga totalnya delapan petak.",tag="PEMBAHASAN",mode="serong")
b("b7",3,K,"Semua kemungkinan itu membentuk cincin bersegi delapan. Totalnya empat ditambah enam ditambah delapan, yaitu delapan belas petak. Jawaban soal dua belas adalah delapan belas.",1.0,tag="JAWABAN",mode="jawab12")
# 5 Soal 13
b("bab5",4,"bab","",0.9)
b("c1",4,K,"Soal nomor tiga belas. Kesepuluh bebeknya sama seperti di soal sebelas. Pak Dengklek tetap ingin keliling paling kecil, tetapi sekarang ia juga ingin luas kandangnya sekecil mungkin. Luas adalah banyaknya petak di dalam kandang. Berapa luas paling kecil yang mungkin?",0.8,tag="SOAL 13",mode="soal13",soal=13)
b("c2",4,"coba","Coba hitung sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=13)
b("c3",4,K,"Kandang persegi tadi luasnya empat puluh sembilan petak, padahal banyak petak di pojoknya yang kosong. Bisakah kita membuang petak-petak itu tanpa menambah keliling?",tag="PEMBAHASAN",mode="persegi")
b("c4",4,K,"Ternyata bisa, asalkan pojoknya dipotong berbentuk tangga. Saat satu pojok dipotong ke dalam, pagar mendatar dan pagar tegaknya hanya bergeser, sehingga panjang totalnya tetap sama.",tag="PEMBAHASAN",mode="tangga")
b("c5",4,K,"Tetapi, kandang tidak boleh punya lekukan yang masuk lalu keluar lagi. Lekukan seperti itu membuat pagar berjalan bolak-balik, sehingga kelilingnya bertambah. Jadi, setiap baris dan setiap kolom kandang harus menyambung tanpa putus.",tag="PEMBAHASAN",mode="lekuk")
b("c6",4,K,"Aturannya sederhana. Sebuah petak boleh dibuang, kalau di salah satu pojoknya, yaitu daerah kiri atas, kanan atas, kiri bawah, atau kanan bawah dari petak itu, sama sekali tidak ada bebek.",tag="PEMBAHASAN",mode="aturan13")
b("c7",4,K,"Kita buang semua petak seperti itu dari keempat pojok. Yang tersisa adalah dua puluh tiga petak, dan kelilingnya tetap dua puluh delapan. Jawaban soal tiga belas adalah dua puluh tiga.",1.0,tag="JAWABAN",mode="jawab13")
# 6 Konsep
b("bab6",5,"bab","",0.9)
b("s1",5,"konsep_bbox","Kotak terkecil yang memuat semua titik disebut bounding box, dan kotak ini dipakai di banyak tempat. Kamera HP memakainya untuk menandai wajah, dan game memakainya untuk memeriksa tabrakan dengan cepat.",tag="KONSEP")
b("s2",5,"konsep_cembung","Bentuk kandang di soal tiga belas disebut orthogonally convex, yaitu bentuk yang setiap baris dan setiap kolomnya tidak terputus. Bentuk seperti ini selalu punya keliling yang sama dengan bounding box-nya.",1.0,tag="KONSEP")
# 7 Penutup
b("bab7",6,"bab","",0.9)
b("t1",6,"skor","Mari kita ulang ketiga jawabannya. Jawaban soal sebelas adalah dua puluh delapan. Jawaban soal dua belas adalah delapan belas. Jawaban soal tiga belas adalah dua puluh tiga.",1.0)
b("t2",6,"kredit","Soal-soal ini berasal dari OSN-K Informatika tahun dua ribu dua puluh enam, nomor sebelas sampai tiga belas, yang berjudul Kandang Kecil. Terima kasih kepada Tim Olimpiade Komputer Indonesia yang telah menyusunnya.")
b("t3",6,"akhir","Coba pikirkan, kalau ada bebek kesebelas yang petak favoritnya tepat di pojok kanan bawah bounding box, berapa luas kandang paling kecilnya sekarang? Tulis jawabanmu di kolom komentar. Sampai jumpa di soal berikutnya!",3.0)
S={"episode":"ON13","title":"Kandang Kecil","label":"Bedah Soal OSN-K Informatika","kind":"osn","tanpa_waktu_baca":True,
 "osn":{"tahun":"2026","tingkat":"Kabupaten/Kota","jenjang":"SMA","nomor":"11–13","judul":"Kandang Kecil","penyusun":"Tim Olimpiade Komputer Indonesia (TOKI)","jawaban":"28; 18; 23","sumber":[{"tahun":"2026","nomor":[11,12,13],"judul":"Kandang Kecil"}]},
 "coba":{"11":["10 bebek · pagar mendatar atau tegak · tidak bersilangan","Keliling kandang paling kecil berapa?"],"12":["3 bebek · 2 petak diketahui · keliling paling kecil = 16","Ada berapa kemungkinan petak bebek ketiga?"],"13":["10 bebek yang sama · keliling tetap paling kecil","Luas kandang paling kecil berapa petak?"]},
 "kunci":[["SOAL 11","keliling paling kecil","28","delapan"],["SOAL 12","kemungkinan petak bebek ketiga","18","delapan",2],["SOAL 13","luas paling kecil","23","tiga",2]],
 "kredit":[["“Kandang Kecil”","OSN-K Informatika 2026 · SMA · No. 11–13"]],
 "berikut":"Pembahasan lainnya di playlist Bedah Soal OSN-K Informatika","berikutLabel":"// TONTON JUGA",
 "_alur":[["Pahami ceritanya","petak, bebek, dan pagar"],["Kerjakan soalnya","nomor 11, 12, dan 13"],["Coba sendiri","pause, lalu bahas bersama"]],"alurJudul":"Satu cerita, tiga soal","alurKeys":[["pahami",1],["kerjakan",1],["coba",1]],
 "ajakan":"Bebek ke-11 di pojok kanan bawah: berapa luasnya? Tulis di komentar",
 "engine":["../_inti/osn-core.js","../_inti/osn-umum.js","scenes.js"],"parts":{"ON13":{"segs":[0,1,2,3,4,5,6]}},
 "segments":["Kait","Soal · Kandang Kecil","Soal 11 · Keliling paling kecil","Soal 12 · Bebek ketiga","Soal 13 · Luas paling kecil","Konsep · Bounding box","Penutup"],
 "tags":["KAIT","SOAL","SOAL 11","SOAL 12","SOAL 13","KONSEP","PENUTUP"],"recap":[],"next":{},"beats":B}
json.dump(S,open("script.json","w"),ensure_ascii=False,indent=1)
segn=S["segments"]; out=["# Naskah ON13 Kandang Kecil",""]; cur=-1
for x in B:
    if x["seg"]!=cur: cur=x["seg"]; out+=[f"## {cur}. {segn[cur]}",""]
    if x["text"]: out+=[x["text"],""]
open("naskah.md","w").write("\n".join(out))
print(len(B), sum(len(x["text"]) for x in B))
