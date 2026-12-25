#!/usr/bin/env bash
# siapkan-toko.sh: membuat situs dan database latihan "toko" di SERVER TOKO (dijalankan root).
set -euo pipefail
mkdir -p /var/www/toko/gambar
touch /var/www/toko/.latihan-backup
cat > /var/www/toko/index.php <<'PHP'
<?php
$db = new PDO('mysql:host=localhost;dbname=toko', 'toko', 'toko');
foreach ($db->query('SELECT id, menu, harga FROM pesanan') as $p) {
    echo "#{$p['id']} {$p['menu']} Rp{$p['harga']}\n";
}
PHP
printf 'Toko Kopi Senja, buka 07.00-22.00\n' > /var/www/toko/tentang.txt
head -c 20000 /dev/urandom > /var/www/toko/gambar/logo.png

mysql -e "CREATE DATABASE IF NOT EXISTS toko;
  CREATE USER IF NOT EXISTS 'toko'@'localhost' IDENTIFIED BY 'toko';
  GRANT ALL ON toko.* TO 'toko'@'localhost';"
mysql toko -e "CREATE TABLE IF NOT EXISTS pesanan (id INT PRIMARY KEY, menu VARCHAR(40), harga INT);
  REPLACE INTO pesanan VALUES (1,'kopi susu',18000),(2,'teh manis',8000),(3,'nasi uduk',15000);"
echo "Situs latihan siap di /var/www/toko, database 'toko' berisi $(mysql -N toko -e 'SELECT COUNT(*) FROM pesanan') pesanan."
