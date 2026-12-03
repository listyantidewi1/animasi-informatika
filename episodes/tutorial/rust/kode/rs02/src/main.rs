fn hitung_poin(suka: u32, komentar: u32) -> u32 {
    suka + komentar * 2
}

fn main() {
    let judul = "Besok ulangan Matematika";
    let penulis = "Sinta";
    let mut suka = 5;
    suka += 1;

    let komentar = "3";
    let komentar: u32 = komentar.trim().parse().unwrap();

    let poin = hitung_poin(suka, komentar);
    let label = if poin >= 10 { "populer" } else { "biasa" };

    println!("==============================");
    println!("   KABAR KELAS  XI RPL 1");
    println!("==============================");
    println!("{penulis}: {judul}");
    println!("Suka: {suka} | Komentar: {komentar} | Poin: {poin} ({label})");
}
