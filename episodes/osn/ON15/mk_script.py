"""Sumber naskah ON15 -> script.json (dan naskah.md untuk Claude Doc)."""
import json
B=[]
def b(id,seg,scene,text,hold=0.6,**k): B.append(dict(id=id,seg=seg,scene=scene,text=text,hold=hold,**k))
K="keranjang"
# 0 Kait
b("k1",0,K,"Ada empat keranjang berisi apel dan jeruk. Bisakah kamu memilih beberapa keranjang, sehingga jumlah apel sama dengan jumlah jeruk? Lalu, dari lima kumpulan keranjang, mana yang tidak bisa dibuat seimbang?",mode="kait")
# 2 Cerita
b("q1",1,K,"Pak Dengklek punya beberapa keranjang. Setiap keranjang berisi sejumlah apel dan sejumlah jeruk, dan tidak ada keranjang yang kosong. Tetapi, bisa saja ada keranjang yang hanya berisi apel, atau hanya berisi jeruk.",tag="SOAL",mode="isi")
b("q2",1,K,"Sekumpulan keranjang disebut serasi, kalau Pak Dengklek bisa mengambil paling sedikit satu keranjang, sehingga jumlah apel dari keranjang-keranjang yang diambil sama dengan jumlah jeruknya.",tag="SOAL",mode="serasi")
b("q3",1,K,"Contohnya, ada empat keranjang seperti ini. Kalau Pak Dengklek mengambil keranjang pertama, kedua, dan keempat, jumlah apelnya tujuh dan jumlah jeruknya juga tujuh. Jadi, kumpulan keranjang ini serasi.",tag="SOAL",mode="contoh")
# 3 Soal 23
b("bab3",2,"bab","",0.9)
b("a1",2,K,"Soal nomor dua puluh tiga. Dari lima pilihan kumpulan keranjang ini, manakah yang tidak serasi?",0.8,tag="SOAL 23",mode="soal23",soal=23)
b("a2",2,"coba","Coba periksa sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=23)
b("a3",2,K,"Daripada menghitung apel dan jeruk secara terpisah, kita beri setiap keranjang satu angka, yaitu banyak apel dikurangi banyak jeruk. Misalnya, keranjang dengan satu apel dan empat jeruk mendapat angka negatif tiga.",tag="PEMBAHASAN",mode="selisih")
b("a4",2,K,"Sekarang, jumlah apel sama dengan jumlah jeruk artinya jumlah angka dari keranjang yang diambil sama dengan nol. Jadi, kita cukup mencari beberapa angka yang jumlahnya nol.",tag="PEMBAHASAN",mode="nol")
b("a5",2,K,"Pilihan A punya angka satu, negatif dua, tiga, dan negatif empat. Satu ditambah tiga dikurangi empat sama dengan nol, jadi A serasi. Pilihan B punya keranjang dengan angka nol, jadi B langsung serasi.",tag="PEMBAHASAN",mode="ab")
b("a6",2,K,"Pilihan C punya angka tiga dan negatif tiga, jadi C juga serasi. Pilihan E punya angka dua, satu, negatif empat, dan satu, yang jumlahnya tepat nol.",tag="PEMBAHASAN",mode="ce")
b("a7",2,K,"Pilihan D punya angka negatif satu, lima, negatif tiga, dan dua. Keranjang jeruknya hanya bisa menyumbang kekurangan satu, tiga, atau empat. Keranjang apelnya hanya bisa menyumbang kelebihan dua, lima, atau tujuh. Tidak ada yang sama, sehingga tidak ada yang saling menghapus. Jadi, D tidak serasi. Jawaban soal dua puluh tiga adalah D.",1.0,tag="JAWABAN",mode="jawab23")
# 4 Soal 24
b("bab4",3,"bab","",0.9)
b("b1",3,K,"Soal nomor dua puluh empat. Ada empat keranjang, dan keranjang keempat berisi x apel dan empat jeruk. Kumpulan keranjang ini serasi untuk beberapa nilai x. Ada berapa kemungkinan nilai x?",0.8,tag="SOAL 24",mode="soal24",soal=24)
b("b2",3,"coba","Coba hitung sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=24)
b("b3",3,K,"Kita ubah dulu menjadi angka. Keranjang pertama mendapat negatif tiga, keranjang kedua negatif satu, dan keranjang ketiga lima. Ketiga angka ini tidak bisa menghasilkan jumlah nol, jadi keranjang keempat harus ikut diambil.",tag="PEMBAHASAN",mode="angka24")
b("b4",3,K,"Keranjang keempat mendapat angka x dikurangi empat. Angka ini harus menghapus jumlah dari keranjang lain yang ikut diambil. Jumlah yang mungkin dari tiga keranjang pertama adalah nol, negatif tiga, negatif satu, lima, negatif empat, dua, empat, dan satu.",tag="PEMBAHASAN",mode="jumlah24")
b("b5",3,K,"Jadi, x dikurangi empat harus sama dengan lawan dari salah satu jumlah itu. Hasilnya, x bisa empat, tujuh, lima, negatif satu, delapan, dua, nol, atau tiga. Banyak apel tidak mungkin negatif, sehingga negatif satu kita buang.",tag="PEMBAHASAN",mode="x24")
b("b6",3,K,"Nilai x boleh nol, karena keranjangnya tetap berisi empat jeruk. Yang tersisa adalah nol, dua, tiga, empat, lima, tujuh, dan delapan. Jawaban soal dua puluh empat adalah tujuh.",1.0,tag="JAWABAN",mode="jawab24")
# 5 Soal 25
b("bab5",4,"bab","",0.9)
b("c1",4,K,"Soal nomor dua puluh lima. Ada enam keranjang. Keranjang pertama berisi satu buah, keranjang kedua berisi dua buah, dan seterusnya sampai keranjang keenam berisi enam buah. Isi setiap keranjang sejenis, yaitu semuanya apel atau semuanya jeruk. Dari enam puluh empat rencana, ada berapa rencana yang serasi?",0.8,tag="SOAL 25",mode="soal25",soal=25)
b("c2",4,"coba","Coba hitung sendiri dulu. Pause videonya kalau perlu.",8.5,countdown=8,tag="COBA DULU",soal=25)
b("c3",4,K,"Dengan trik tadi, setiap keranjang menjadi angka satu sampai enam, yang positif untuk apel dan negatif untuk jeruk. Rencana itu serasi, kalau sebagian keranjang apel punya jumlah yang sama dengan sebagian keranjang jeruk.",tag="PEMBAHASAN",mode="kelompok")
b("c4",4,K,"Lebih mudah kalau kita menghitung rencana yang tidak serasi. Pertama, kalau semua keranjang berisi buah yang sama, rencana itu jelas tidak serasi. Ada dua rencana seperti itu.",tag="PEMBAHASAN",mode="semua")
b("c5",4,K,"Kedua, angka satu dan dua berada di kelompok yang sama, dan kelompok lain tidak kosong. Ambil angka terkecil di kelompok lain, misalnya m. Angka satu dan angka m kurang satu pasti ada di kelompok pertama, dan jumlahnya sama dengan m. Jadi, rencana ini selalu serasi.",tag="PEMBAHASAN",mode="sama12")
b("c6",4,K,"Ketiga, angka satu dan dua berada di kelompok yang berbeda, misalnya satu di kelompok apel. Kalau ada angka k di kelompok apel dan k tambah satu di kelompok jeruk, maka satu ditambah k sama dengan k tambah satu. Jadi, rencana itu serasi.",tag="PEMBAHASAN",mode="beda12")
b("c7",4,K,"Kalau tidak ada pasangan seperti itu, kelompok jeruk berisi dua dan angka-angka berurutan sesudahnya. Ada lima susunan seperti itu. Tiga di antaranya masih serasi, karena dua ditambah tiga sama dengan lima, atau dua ditambah empat sama dengan enam. Hanya dua susunan yang tidak serasi.",tag="PEMBAHASAN",mode="sisa")
b("c8",4,K,"Kasus ketiga juga bisa dibalik, yaitu satu di kelompok jeruk. Jadi, rencana yang tidak serasi ada dua ditambah dua ditambah dua, yaitu enam. Rencana yang serasi ada enam puluh empat dikurangi enam, yaitu lima puluh delapan. Jawaban soal dua puluh lima adalah lima puluh delapan.",1.0,tag="JAWABAN",mode="jawab25")
# 6 Konsep
b("bab6",5,"bab","",0.9)
b("s1",5,"konsep_subset","Masalah mencari beberapa angka yang jumlahnya tepat sama dengan target disebut subset sum. Di soal ini, targetnya adalah nol. Untuk data yang besar, subset sum biasanya diselesaikan dengan dynamic programming.",tag="KONSEP")
b("s2",5,"konsep_selisih","Trik terpentingnya adalah mengubah dua besaran menjadi satu selisih. Setelah apel dan jeruk menjadi satu angka, soal yang tadinya rumit berubah menjadi soal penjumlahan biasa.",1.0,tag="KONSEP")
# 7 Penutup
b("bab7",6,"bab","",0.9)
b("t1",6,"skor","Mari kita ulang ketiga jawabannya. Jawaban soal dua puluh tiga adalah D. Jawaban soal dua puluh empat adalah tujuh. Jawaban soal dua puluh lima adalah lima puluh delapan.",1.0)
b("t2",6,"kredit","Soal-soal ini berasal dari OSN-K Informatika tahun dua ribu dua puluh enam, nomor dua puluh tiga sampai dua puluh lima, yang berjudul Apel dan Jeruk. Terima kasih kepada Tim Olimpiade Komputer Indonesia yang telah menyusunnya.")
b("t3",6,"akhir","Coba pikirkan, kalau ada tujuh keranjang yang berisi satu sampai tujuh buah, berapa rencana yang serasi? Tulis jawabanmu di kolom komentar. Sampai jumpa di soal berikutnya!",3.0)
S={"episode":"ON15","title":"Apel dan Jeruk","label":"Bedah Soal OSN-K Informatika","kind":"osn","tanpa_waktu_baca":True,
 "osn":{"tahun":"2026","tingkat":"Kabupaten/Kota","jenjang":"SMA","nomor":"23–25","judul":"Apel dan Jeruk","penyusun":"Tim Olimpiade Komputer Indonesia (TOKI)","jawaban":"D; 7; 58","sumber":[{"tahun":"2026","nomor":[23,24,25],"judul":"Apel dan Jeruk"}]},
 "coba":{"23":["5 pilihan · masing-masing 4 keranjang","Mana yang TIDAK serasi?"],"24":["keranjang keempat: x apel dan 4 jeruk","Ada berapa kemungkinan nilai x?"],"25":["6 keranjang berisi 1 sampai 6 buah sejenis · 64 rencana","Ada berapa rencana yang serasi?"]},
 "kunci":[["SOAL 23","mana yang tidak serasi","D","D"],["SOAL 24","banyak nilai x","7","tujuh"],["SOAL 25","rencana yang serasi","58","lima",2]],
 "kredit":[["“Apel dan Jeruk”","OSN-K Informatika 2026 · SMA · No. 23–25"]],
 "berikut":"Pembahasan lainnya di playlist Bedah Soal OSN-K Informatika","berikutLabel":"// TONTON JUGA",
 "_alur":[["Pahami ceritanya","keranjang, apel, dan jeruk"],["Kerjakan soalnya","nomor 23, 24, dan 25"],["Coba sendiri","pause, lalu bahas bersama"]],"alurJudul":"Satu cerita, tiga soal","alurKeys":[["pahami",1],["kerjakan",1],["coba",1]],
 "ajakan":"7 keranjang berisi 1 sampai 7 buah: berapa yang serasi? Tulis di komentar",
 "engine":["../_inti/osn-core.js","../_inti/osn-umum.js","scenes.js"],"parts":{"ON15":{"segs":[0,1,2,3,4,5,6]}},
 "segments":["Kait","Soal · Apel dan Jeruk","Soal 23 · Mana yang tidak serasi","Soal 24 · Nilai x","Soal 25 · Enam puluh empat rencana","Konsep · Subset sum","Penutup"],
 "tags":["KAIT","SOAL","SOAL 23","SOAL 24","SOAL 25","KONSEP","PENUTUP"],"recap":[],"next":{},"beats":B}
json.dump(S,open("script.json","w"),ensure_ascii=False,indent=1)
segn=S["segments"]; out=["# Naskah ON15 Apel dan Jeruk",""]; cur=-1
for x in B:
    if x["seg"]!=cur: cur=x["seg"]; out+=[f"## {cur}. {segn[cur]}",""]
    if x["text"]: out+=[x["text"],""]
open("naskah.md","w").write("\n".join(out))
print(len(B), sum(len(x["text"]) for x in B))
