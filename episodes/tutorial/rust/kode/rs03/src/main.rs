fn hitung_poin(suka: u32, komentar: u32) -> u32 {
    suka + komentar * 2
}

fn tampilkan(judul: String) {
    println!("[KABAR] {judul}");
}

fn tandai_penting(judul: String) -> String {
    format!("PENTING! {judul}")
}

fn main() {
    println!("==============================");
    println!("   KABAR KELAS  XI RPL 1");
    println!("==============================");

    let judul = String::from("Besok ulangan Matematika");
    let penulis = "Sinta";
    let mut suka = 5;
    suka += 1;

    let komentar = "3";
    let komentar: u32 = komentar.trim().parse().unwrap();

    tampilkan(judul.clone());
    tampilkan(judul.clone());

    let judul = tandai_penting(judul);
    tampilkan(judul);

    let poin = hitung_poin(suka, komentar);
    let label = if poin >= 10 { "populer" } else { "biasa" };
    println!("Ditulis oleh {penulis}");
    println!("Suka: {suka} | Komentar: {komentar} | Poin: {poin} ({label})");
}
