<#
cek-tes-coding.ps1 - periksa repository tes coding SEBELUM kamu menjalankannya
(Windows PowerShell 5.1 atau PowerShell 7).

Skrip ini HANYA MEMBACA file. Ia tidak menjalankan npm, composer, pip,
atau kode apa pun dari repository yang diperiksa.

Pemakaian (di PowerShell):
  powershell -ExecutionPolicy Bypass -File .\cek-tes-coding.ps1
  powershell -ExecutionPolicy Bypass -File .\cek-tes-coding.ps1 D:\tes-kerja

Label:
  [BAHAYA]  pola yang sering dipakai tes coding palsu. Jangan jalankan dulu.
  [PERIKSA] belum tentu jahat, tetapi baca sendiri perintahnya.
  [AMAN]    pemeriksaan itu tidak menemukan apa-apa.

Alat ini BUKAN antivirus. Hasil AMAN bukan jaminan repository itu aman.
Dibuat untuk video @iTeachSWE tentang tes coding palsu (Desember 2026).
#>
param([string]$Akar = ".")

$script:Bahaya = 0
$script:Periksa = 0
if (-not (Test-Path -LiteralPath $Akar -PathType Container)) { Write-Host "Folder tidak ditemukan: $Akar"; exit 2 }
$Akar = (Resolve-Path -LiteralPath $Akar).ProviderPath.TrimEnd('\', '/')

function Bahaya($t)  { $script:Bahaya++;  Write-Host "[BAHAYA]  " -ForegroundColor Red -NoNewline; Write-Host $t }
function Periksa($t) { $script:Periksa++; Write-Host "[PERIKSA] " -ForegroundColor Yellow -NoNewline; Write-Host $t }
function Aman($t)    { Write-Host "[AMAN]    " -ForegroundColor Green -NoNewline; Write-Host $t }
function Judul($t)   { Write-Host ""; Write-Host "== $t ==" -ForegroundColor White }
function Isi($t)     { Write-Host "           $t" }

# Pola perintah yang mengunduh, menyamarkan, atau menjalankan kode lain.
$polaJahat = 'curl[^|]*\|\s*(ba|z)?sh|wget[^|]*\|\s*(ba|z)?sh|curl .*-o|wget |Invoke-WebRequest|iwr |Invoke-Expression|iex\s*\(|powershell|base64|atob\(|eval\(|node -e|python3? -c|https?://'
# Pola paling berbahaya: unduh lalu langsung jalankan.
$polaPipa = '(curl|wget)[^|]*\|\s*(sudo\s+)?(ba|z)?sh|Invoke-Expression|iex\s*\(|\|\s*iex'

function Relatif($p) {
  if ($p.StartsWith($Akar)) { return $p.Substring($Akar.Length).TrimStart('\', '/') -replace '\\', '/' }
  return $p
}

# Semua file kecuali folder node_modules, vendor, dan .git.
$lewati = '[\\/](node_modules|vendor|\.git)([\\/]|$)'
$semua = @(Get-ChildItem -LiteralPath $Akar -Recurse -File -Force -ErrorAction SilentlyContinue |
  Where-Object { (Relatif $_.FullName) -notmatch '(^|/)(node_modules|vendor|\.git)/' })

function Baca($f) { try { return [IO.File]::ReadAllText($f) } catch { return "" } }
function BacaJson($f) {
  try { return (Get-Content -LiteralPath $f -Raw -ErrorAction Stop | ConvertFrom-Json -ErrorAction Stop) } catch { return $null }
}
function Pasangan($obj) {
  if ($null -eq $obj) { return @() }
  $hasil = @()
  foreach ($p in $obj.PSObject.Properties) {
    $v = $p.Value
    if ($v -isnot [string]) { $v = (ConvertTo-Json -InputObject $v -Compress -Depth 5) }
    $hasil += [pscustomobject]@{ Nama = $p.Name; Nilai = "$v" }
  }
  return $hasil
}

Write-Host "Memeriksa: $Akar"

# ------------------------------------------------------------ 1. npm
Judul "1. Script yang berjalan saat npm install (package.json)"
$pkgs = @($semua | Where-Object { $_.Name -eq 'package.json' })
$otomatis = 'preinstall','install','postinstall','prepare','preprepare','postprepare','prepublish','prepack','postpack'
foreach ($pkg in $pkgs) {
  $rel = Relatif $pkg.FullName
  $j = BacaJson $pkg.FullName
  if ($null -eq $j) { continue }
  foreach ($s in (Pasangan $j.scripts)) {
    if ($otomatis -contains $s.Nama) {
      if ($s.Nilai -match $polaJahat) { Bahaya "${rel}: script `"$($s.Nama)`" berjalan otomatis saat npm install DAN mengunduh atau menyamarkan kode." }
      else { Periksa "${rel}: script `"$($s.Nama)`" berjalan otomatis saat npm install." }
      Isi "$($s.Nama): $($s.Nilai)"
    } elseif ($s.Nilai -match $polaPipa) {
      Bahaya "${rel}: script `"$($s.Nama)`" mengunduh kode lalu langsung menjalankannya (npm run $($s.Nama))."
      Isi "$($s.Nama): $($s.Nilai)"
    } elseif ($s.Nilai -match $polaJahat) {
      Periksa "${rel}: script `"$($s.Nama)`" berisi perintah yang mengunduh atau menyamarkan kode (berjalan saat npm run $($s.Nama))."
      Isi "$($s.Nama): $($s.Nilai)"
    }
  }
  foreach ($bagian in 'dependencies','devDependencies','optionalDependencies') {
    foreach ($d in (Pasangan $j.$bagian)) {
      if ($d.Nilai -match '^(http|git)|github\.com|^file:|^link:|\.tgz$') {
        Periksa "${rel}: dependensi `"$($d.Nama)`" diambil dari alamat atau file langsung, bukan dari registry npm."
        Isi "$($d.Nama): $($d.Nilai)"
      }
    }
  }
}
if ($pkgs.Count -eq 0) { Aman "Tidak ada package.json." }
foreach ($rc in ($semua | Where-Object { $_.Name -eq '.npmrc' })) {
  $baris = @(Get-Content -LiteralPath $rc.FullName -ErrorAction SilentlyContinue | Where-Object { $_ -match '^\s*(registry|@[^:]+:registry)\s*=' })
  if ($baris.Count -gt 0) { Periksa "$(Relatif $rc.FullName): mengganti alamat registry npm."; $baris | ForEach-Object { Isi $_ } }
}

# ------------------------------------------------------------ 2. VS Code
Judul "2. Task yang berjalan saat folder dibuka (VS Code, Cursor)"
$tasks = @($semua | Where-Object { (Relatif $_.FullName) -match '(^|/)\.vscode/tasks\.json$' })
foreach ($tj in $tasks) {
  $teks = Baca $tj.FullName
  if ($teks -match '"runOn"\s*:\s*"folderOpen"') {
    Bahaya "$(Relatif $tj.FullName): ada task yang berjalan otomatis saat folder dibuka (runOn: folderOpen)."
    ($teks -split "`n") | Where-Object { $_ -match '"command"|"args"' } | Select-Object -First 5 | ForEach-Object { Isi $_.Trim() }
  } else {
    Periksa "$(Relatif $tj.FullName): ada file tasks.json. Baca isinya sebelum menjalankan task."
  }
}
foreach ($st in ($semua | Where-Object { (Relatif $_.FullName) -match '(^|/)\.vscode/settings\.json$' })) {
  if ((Baca $st.FullName) -match 'allowAutomaticTasks') {
    Bahaya "$(Relatif $st.FullName): repository mencoba mengizinkan task otomatis (task.allowAutomaticTasks)."
  }
}
if ($tasks.Count -eq 0) { Aman "Tidak ada .vscode/tasks.json." }

# ------------------------------------------------------------ 3. devcontainer
Judul "3. Perintah dev container"
$adaDc = $false
foreach ($dc in ($semua | Where-Object { $_.Name -eq 'devcontainer.json' -or $_.Name -eq '.devcontainer.json' })) {
  $baris = @(Get-Content -LiteralPath $dc.FullName -ErrorAction SilentlyContinue)
  foreach ($kunci in 'initializeCommand','onCreateCommand','postCreateCommand','postStartCommand','postAttachCommand') {
    $b = $baris | Where-Object { $_ -match "`"$kunci`"" } | Select-Object -First 1
    if ($b) {
      $adaDc = $true
      $rel = Relatif $dc.FullName
      if ($kunci -eq 'initializeCommand') { Bahaya "${rel}: initializeCommand berjalan di komputermu sendiri, bukan di dalam container." }
      elseif ($b -match $polaJahat) { Periksa "${rel}: $kunci mengunduh atau menyamarkan kode (berjalan di dalam container)." }
      else { Periksa "${rel}: $kunci akan berjalan saat container dibuat atau dibuka." }
      Isi $b.Trim()
    }
  }
}
if (-not $adaDc) { Aman "Tidak ada perintah dev container." }

# ------------------------------------------------------------ 4. PHP dan Python
Judul "4. Script install Composer (PHP) dan Python"
$adaLain = $false
$composerOtomatis = 'pre-install-cmd','post-install-cmd','pre-update-cmd','post-update-cmd','post-autoload-dump','post-root-package-install','post-create-project-cmd'
foreach ($cj in ($semua | Where-Object { $_.Name -eq 'composer.json' })) {
  $j = BacaJson $cj.FullName
  if ($null -eq $j) { continue }
  foreach ($s in (Pasangan $j.scripts)) {
    if ($composerOtomatis -contains $s.Nama) {
      $adaLain = $true
      $rel = Relatif $cj.FullName
      if ($s.Nilai -match $polaJahat) { Bahaya "${rel}: script Composer `"$($s.Nama)`" berjalan saat composer install DAN mengunduh atau menyamarkan kode." }
      else { Periksa "${rel}: script Composer `"$($s.Nama)`" berjalan saat composer install (di proyek Laravel, artisan package:discover itu normal)." }
      Isi "$($s.Nama): $($s.Nilai)"
    }
  }
}
foreach ($sp in ($semua | Where-Object { $_.Name -eq 'setup.py' })) {
  $adaLain = $true
  Periksa "$(Relatif $sp.FullName): setup.py menjalankan kode Python saat pip install. Baca isinya."
}
if (-not $adaLain) { Aman "Tidak ada script install Composer atau setup.py." }

# ------------------------------------------------------------ 5. kode
Judul "5. Pola kode yang sering dipakai malware"
$adaKode = $false
$ekstensi = '.js','.cjs','.mjs','.ts','.jsx','.tsx','.py','.php','.sh','.ps1'
foreach ($f in ($semua | Where-Object { $ekstensi -contains $_.Extension.ToLower() -and $_.Name -notmatch '\.min\.m?js$' })) {
  $rel = Relatif $f.FullName
  $teks = Baca $f.FullName
  if (($teks -split "`n") | Where-Object { $_.Length -gt 1500 } | Select-Object -First 1) {
    $adaKode = $true; Periksa "${rel}: ada baris yang sangat panjang (lebih dari 1.500 karakter), tanda kode yang disamarkan."
  }
  $ket = @()
  if ($teks -match 'eval\s*\(|new\s+Function\s*\(') { $ket += 'eval/Function' }
  if ($teks -match 'atob\s*\(|base64|fromCharCode') { $ket += 'base64' }
  if ($teks -match 'child_process|subprocess|os\.system|shell_exec|proc_open|passthru') { $ket += 'menjalankan perintah' }
  if ($teks -match 'https?://[0-9]{1,3}(\.[0-9]{1,3}){3}|socket\.io-client|new\s+WebSocket') { $ket += 'koneksi ke IP atau socket' }
  if ($teks -match '\.ssh/|id_rsa|id_ed25519|Login Data|Local State|keychain|wallet|metamask|\.env\b') { $ket += 'membaca kunci, dompet, atau .env' }
  if ($ket.Count -ge 2) { $adaKode = $true; Bahaya "${rel}: gabungan pola mencurigakan: $($ket -join ', ')." }
  elseif ($ket.Count -eq 1) { $adaKode = $true; Periksa "${rel}: pola yang perlu dibaca: $($ket[0])." }
}
if (-not $adaKode) { Aman "Tidak menemukan pola kode mencurigakan." }

# ------------------------------------------------------------ 6. file biner
Judul "6. File program siap jalan di dalam repository"
$adaBin = $false
foreach ($f in ($semua | Where-Object { $_.Length -gt 1024 })) {
  try {
    $fs = [IO.File]::OpenRead($f.FullName); $b = New-Object byte[] 4; [void]$fs.Read($b, 0, 4); $fs.Close()
  } catch { continue }
  $hex = ($b | ForEach-Object { $_.ToString('x2') }) -join ''
  if ($hex -match '^(7f454c46|4d5a|cffaedfe|cefaedfe|feedface|feedfacf|cafebabe)') {
    $adaBin = $true; Periksa "$(Relatif $f.FullName): file program (biner) yang bisa dijalankan."
  }
}
if (-not $adaBin) { Aman "Tidak ada file program biner." }

# ------------------------------------------------------------ ringkasan
Judul "Ringkasan"
Write-Host "BAHAYA: $($script:Bahaya)   PERIKSA: $($script:Periksa)"
if ($script:Bahaya -gt 0) {
  Write-Host "Jangan jalankan npm install, composer install, atau membuka folder ini dalam mode trusted dulu." -ForegroundColor Red
  Write-Host "Kerjakan di mesin virtual, Dev Container, atau Codespaces tanpa token pribadi, dan tanyakan ke perusahaan lewat kontak resminya."
  exit 1
} elseif ($script:Periksa -gt 0) {
  Write-Host "Baca setiap baris berlabel PERIKSA. Bila ragu, pakai npm install --ignore-scripts dan Restricted Mode di VS Code."
} else {
  Write-Host "Tidak ada temuan. Tetap kerjakan tes di tempat yang terpisah dari token dan kunci kerjamu."
}
exit 0
