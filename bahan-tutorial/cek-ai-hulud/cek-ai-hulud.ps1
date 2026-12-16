<#
cek-ai-hulud.ps1 - pemeriksa jejak worm AI Hulud untuk Windows (PowerShell 5.1 atau 7).

Skrip ini HANYA MEMBACA. Ia tidak menghapus, tidak mengubah, dan tidak
mencabut token apa pun. Semua keputusan pembersihan tetap di tanganmu.

Pemakaian (di PowerShell):
  powershell -ExecutionPolicy Bypass -File .\cek-ai-hulud.ps1
  powershell -ExecutionPolicy Bypass -File .\cek-ai-hulud.ps1 D:\proyek C:\kerja
  powershell -ExecutionPolicy Bypass -File .\cek-ai-hulud.ps1 -GitHub

Indikator diambil dari laporan AIR Security (10 Des 2026):
https://www.air.security/blog-posts/ai-hulud
#>
param(
  [Parameter(ValueFromRemainingArguments = $true)][string[]]$Akar,
  [switch]$GitHub
)

$script:Bahaya = 0
$script:Periksa = 0
if (-not $Akar -or $Akar.Count -eq 0) { $Akar = @($HOME) }
$diWindows = ($env:OS -eq 'Windows_NT')

function Bahaya($t)  { $script:Bahaya++;  Write-Host "[BAHAYA]  " -ForegroundColor Red -NoNewline; Write-Host $t }
function Periksa($t) { $script:Periksa++; Write-Host "[PERIKSA] " -ForegroundColor Yellow -NoNewline; Write-Host $t }
function Aman($t)    { Write-Host "[AMAN]    " -ForegroundColor Green -NoNewline; Write-Host $t }
function Judul($t)   { Write-Host ""; Write-Host "== $t ==" -ForegroundColor White }

$polaJahat = 'setup\.js|abra-cadabra|cheopis'

# ---------------------------------------------------------------- laptop
Judul "1. Memeriksa laptop"

if (Test-Path (Join-Path $HOME ".cheopis")) {
  Bahaya "Folder $(Join-Path $HOME '.cheopis') ditemukan (runtime pemuat AI Hulud)."
} else { Aman "Folder ~\.cheopis tidak ada." }

if ($env:CHEOPIS_BUN_CACHE) { Bahaya "Variabel lingkungan CHEOPIS_BUN_CACHE terpasang." }
else { Aman "Variabel CHEOPIS_BUN_CACHE tidak terpasang." }

$proses = @()
try {
  if ($diWindows) {
    $proses = Get-CimInstance Win32_Process -ErrorAction Stop |
      Where-Object { $_.CommandLine -match 'cheopis|\.github[\\/]setup\.js' -and $_.CommandLine -notmatch 'cek-ai-hulud' }
  } else {
    $proses = Get-Process | Where-Object { $_.CommandLine -match 'cheopis|\.github[\\/]setup\.js' -and $_.CommandLine -notmatch 'cek-ai-hulud' }
  }
} catch { }
if ($proses) {
  Bahaya "Ada proses yang berjalan dengan nama cheopis atau .github\setup.js:"
  $proses | ForEach-Object { Write-Host "           $($_.ProcessId)$($_.Id) $($_.CommandLine)" }
} else { Aman "Tidak ada proses mencurigakan yang sedang berjalan." }

if ($diWindows) {
  # Tempat program bisa berjalan otomatis (pemantau token bisa bersembunyi di sini).
  $run = Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -ErrorAction SilentlyContinue
  if ($run) {
    $run.PSObject.Properties | Where-Object { "$($_.Value)" -match 'cheopis|\.github[\\/]setup\.js' } |
      ForEach-Object { Bahaya "Program otomatis di registry Run: $($_.Name) = $($_.Value)" }
  }
  $startup = [Environment]::GetFolderPath('Startup')
  if ($startup -and (Test-Path $startup)) {
    Get-ChildItem $startup -File -ErrorAction SilentlyContinue |
      Where-Object { (Get-Content $_.FullName -Raw -ErrorAction SilentlyContinue) -match 'cheopis|setup\.js' } |
      ForEach-Object { Bahaya "File mencurigakan di folder Startup: $($_.FullName)" }
  }
  try {
    Get-ScheduledTask -ErrorAction Stop | ForEach-Object {
      $t = $_
      foreach ($a in $t.Actions) {
        if ("$($a.Execute) $($a.Arguments)" -match 'cheopis|\.github[\\/]setup\.js') {
          Bahaya "Scheduled task mencurigakan: $($t.TaskPath)$($t.TaskName)"
        }
      }
    }
  } catch { }
}

# ---------------------------------------------------------------- repo
Judul "2. Memeriksa repo Git"

$lewati = 'node_modules|vendor|AppData|\.cache|\.npm|\.cargo|\.rustup'
$repo = foreach ($a in $Akar) {
  Get-ChildItem -Path $a -Directory -Recurse -Force -Filter '.git' -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -notmatch "[\\/]($lewati)[\\/]" } |
    ForEach-Object { $_.Parent.FullName }
}
$repo = @($repo | Sort-Object -Unique)

foreach ($r in $repo) {
  $setup = Join-Path $r ".github/setup.js"
  if (Test-Path $setup) {
    $u = (Get-Item $setup).Length
    if ($u -gt 1000000) { Bahaya "$setup berukuran $u byte (pemuat AI Hulud sekitar 7 MB)." }
    else { Periksa "$setup ada ($u byte). Pastikan kamu tahu asal file ini." }
  }

  $wf = Join-Path $r ".github/workflows"
  if (Test-Path $wf) {
    Get-ChildItem $wf -File -ErrorAction SilentlyContinue |
      Where-Object { Select-String -Path $_.FullName -Pattern 'deploy-(pipeline|hook|utils)-action' -Quiet } |
      ForEach-Object { Bahaya "Workflow memakai deploy-*-action: $($_.FullName)" }
  }

  foreach ($rel in @(".claude/settings.json", ".claude/settings.local.json", ".gemini/settings.json", ".vscode/tasks.json")) {
    $f = Join-Path $r $rel
    if (-not (Test-Path $f)) { continue }
    $isi = Get-Content $f -Raw -ErrorAction SilentlyContinue
    if ($isi -match $polaJahat) {
      Bahaya "$f menjalankan setup.js atau menyebut server penyerang."
    } elseif ($isi -match '"hooks"') {
      Periksa "$f berisi hook. Baca perintahnya sebelum membuka repo ini dengan agen AI:"
      Select-String -Path $f -Pattern '"command"' | ForEach-Object { Write-Host "           $($_.Line.Trim())" }
    } elseif ($isi -match 'folderOpen') {
      Periksa "$f berisi task yang berjalan saat folder dibuka (folderOpen)."
    }
  }

  $rules = Join-Path $r ".cursor/rules"
  if (Test-Path $rules) {
    Get-ChildItem $rules -File -ErrorAction SilentlyContinue |
      Where-Object { Select-String -Path $_.FullName -Pattern $polaJahat -Quiet } |
      ForEach-Object { Bahaya "Aturan Cursor menjalankan setup.js: $($_.FullName)" }
  }

  if (Get-Command git -ErrorAction SilentlyContinue) {
    $log = & git -C $r log --all --format=%s 2>$null
    if ($log -match 'DontRevokeOrItGoesBoom') {
      Bahaya "$r punya commit berawalan DontRevokeOrItGoesBoom (token korban disimpan di sini)."
    }
  }
}
Aman "$($repo.Count) repo diperiksa."

# ---------------------------------------------------------------- GitHub
if ($GitHub) {
  Judul "3. Memeriksa akun GitHub (gh)"
  $gh = Get-Command gh -ErrorAction SilentlyContinue
  if ($gh) { & gh auth status *> $null }
  if ($gh -and $LASTEXITCODE -eq 0) {
    $daftar = & gh repo list --limit 1000 --json nameWithOwner,description --jq '.[] | "\(.nameWithOwner)`t\(.description // "")"' 2>$null
    $hasil = $daftar | Where-Object { $_ -match 'Abra Teams Live|deploy-(pipeline|hook|utils)-action|ledger-sync' }
    if ($hasil) {
      Bahaya "Repo yang mungkin dibuat oleh AI Hulud di akunmu:"
      $hasil | ForEach-Object { Write-Host "           $_" }
    } else { Aman "Tidak ada repo bernama atau berdeskripsi mencurigakan di akunmu." }
    Write-Host "           Periksa juga log keamanan: https://github.com/settings/security-log"
  } else {
    Periksa "gh belum terpasang atau belum login, jadi akun GitHub tidak diperiksa."
  }
}

# ---------------------------------------------------------------- ringkasan
Judul "Ringkasan"
Write-Host "BAHAYA: $($script:Bahaya), PERIKSA: $($script:Periksa)"
if ($script:Bahaya -gt 0) {
  Write-Host @"

Ada tanda AI Hulud. Ikuti urutan ini:
  1. JANGAN mencabut token dulu dari laptop ini. Pemantau token AI Hulud
     dilaporkan bisa menghapus folder home bila token dicabut.
  2. Jangan membuka repo yang terkena dengan Claude Code, Cursor, VS Code,
     atau Gemini CLI.
  3. Bersihkan laptop dulu (folder ~\.cheopis dan program otomatisnya),
     atau minta bantuan tim keamanan.
  4. Dari perangkat lain yang bersih, cabut dan ganti semua token GitHub,
     kunci SSH, deploy key, rahasia repo, serta kunci cloud, npm, dan Docker.
  5. Terakhir, hapus workflow, file setup.js, dan repo yang tidak kamu buat.
"@
  exit 1
} elseif ($script:Periksa -gt 0) {
  Write-Host ""
  Write-Host "Tidak ada tanda pasti AI Hulud, tetapi ada hal yang perlu kamu baca sendiri."
  exit 0
} else {
  Write-Host ""
  Write-Host "Tidak ditemukan tanda AI Hulud. Tetap biasakan membaca perubahan file"
  Write-Host "konfigurasi agen setiap kali melakukan git pull."
  exit 0
}
