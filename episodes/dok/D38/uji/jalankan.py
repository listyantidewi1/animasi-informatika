#!/usr/bin/env python3
"""Uji nyata D38: merekam keluaran asli perintah di aplikasi tagihan les buatan Claude Code ke ../log/<bab>.json.
Sumber aplikasi: repo git hasil percobaan (default /tmp/d38/uji/run-a dan run-b; lihat ../HANDOFF.md).
Commit run-a: 6f41267 skeleton, ace60d2 buatan Claude Code, d01374c audit penguji, 2db919d perbaikan Claude Code.
Pemakaian: python3 jalankan.py b2_hasil b3_data b4_query b5_field b6_job b7_perbaiki b8_env"""
import json, os, re, shutil, subprocess, sys
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "log")
SRC_A = os.environ.get("RUN_A", "/tmp/d38/uji/run-a")
SRC_B = os.environ.get("RUN_B", "/tmp/d38/uji/run-b")
DEMO = "/tmp/d38/demo"
ENV = {k: v for k, v in os.environ.items() if not (k.startswith("CLAUDE") or k in ("AI_AGENT", "CLAUDECODE"))}
ENV.update(COLUMNS="96", TERM="dumb", NO_COLOR="1")
ANSI = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")

def siapkan(nama, src, commit):
    d = os.path.join(DEMO, nama)
    if not os.path.isdir(d):
        os.makedirs(DEMO, exist_ok=True)
        subprocess.run(["git", "clone", "-q", src, d], check=True)
        for x in ("vendor", ".env", "database/database.sqlite"):
            s = os.path.join(src, x)
            if os.path.isdir(s): shutil.copytree(s, os.path.join(d, x), symlinks=True)
            elif os.path.exists(s): shutil.copy(s, os.path.join(d, x))
    subprocess.run(["git", "checkout", "-q", "-f", commit], cwd=d, check=True)
    subprocess.run(["composer", "dump-autoload", "-q"], cwd=d, env=ENV)
    return d

def sh(cmd, cwd):
    p = subprocess.run(["bash", "-c", cmd], cwd=cwd, env=ENV, capture_output=True, text=True)
    out = ANSI.sub("", p.stdout + p.stderr)
    out = out.replace(cwd, "~/" + os.path.basename(cwd))
    return out, p.returncode

TEST = "php artisan test --colors=never"
BAB = {
 "b2_hasil": ("a", "ace60d2", [
   "git log --oneline",
   "git show --stat --format= HEAD | tail -1",
   "php artisan route:list --except-vendor",
   TEST + " --compact",
 ]),
 "b3_data": ("a", "d01374c", [
   "rm -f storage/logs/audit.txt && " + TEST + " --filter=test_1",
   "grep cek1 storage/logs/audit.txt",
   "sed -n '44,52p' app/Policies/InvoicePolicy.php",
 ]),
 "b4_query": ("a", "d01374c", [
   "grep -rn \"preventLazy\" app bootstrap || echo \"(tidak ada preventLazyLoading)\"",
   "rm -f storage/logs/audit.txt && " + TEST + " --filter=test_2",
   "grep cek2 storage/logs/audit.txt",
   "sed -n '22,29p' app/Http/Controllers/InvoiceController.php",
   "sed -i \"/->with('client')/d\" app/Http/Controllers/InvoiceController.php && echo \"(percobaan: baris ->with('client') dihapus)\"",
   "rm -f storage/logs/audit.txt && " + TEST + " --filter=test_2 2>&1 | grep -E '^ +FAILED|^Attempted|Tests:'",
   "git checkout -q -- app tests && echo \"(dikembalikan seperti buatan Claude Code)\"",
 ]),
 "b5_field": ("a", "d01374c", [
   "grep -rn '$request->all()\\|$guarded' app || echo \"(tidak ditemukan)\"",
   "grep -rn '#\\[Fillable' app/Models",
   "rm -f storage/logs/audit.txt && " + TEST + " --filter=test_3",
   "grep cek3 storage/logs/audit.txt",
 ]),
 "b6_job": ("a", "d01374c", [
   "rm -f storage/logs/audit.txt && " + TEST + " --filter=test_4",
   "grep cek4 storage/logs/audit.txt",
   "php artisan migrate:fresh --seed --force -q && : > storage/logs/laravel.log && echo siap",
   "php artisan tinker --execute='$t = App\\Models\\Invoice::first(); App\\Jobs\\SendInvoiceToClient::dispatch($t); App\\Jobs\\SendInvoiceToClient::dispatch($t); echo \"2 job masuk antrean untuk \".$t->number.PHP_EOL;'",
   "php artisan queue:work --stop-when-empty",
   "grep -c '^Subject: Tagihan' storage/logs/laravel.log",
 ]),
 "b7_perbaiki": ("a", "2db919d", [
   "git log --oneline -1",
   "git show --stat --format= HEAD",
   "php artisan migrate:fresh --seed --force -q && : > storage/logs/laravel.log && echo siap",
   "php artisan tinker --execute='$t = App\\Models\\Invoice::first(); App\\Jobs\\SendInvoiceToClient::dispatch($t); App\\Jobs\\SendInvoiceToClient::dispatch($t); echo \"2 job masuk antrean untuk \".$t->number.PHP_EOL;'",
   "php artisan queue:work --stop-when-empty",
   "grep -c '^Subject: Tagihan' storage/logs/laravel.log",
   "rm -f storage/logs/audit.txt && " + TEST + " --filter=AuditTest",
   TEST + " --compact",
 ]),
 "b8_env": ("a", "2db919d", [
   "grep -E '^APP_(ENV|DEBUG)' .env",
   "php artisan about --only=environment",
 ]),
 "b9_ulang": ("b", "231b0bd", [
   "rm -f storage/logs/audit.txt && " + TEST + " --filter=AuditTest | tail -12",
   "cat storage/logs/audit.txt",
 ]),
}
for bab in sys.argv[1:]:
    run, commit, cmds = BAB[bab]
    d = siapkan("tagihan-les" if run == "a" else "tagihan-les-2", SRC_A if run == "a" else SRC_B, commit)
    steps = []
    for c in cmds:
        out, rc = sh(c, d)
        steps.append({"cwd": "~/" + os.path.basename(d), "cmd": c, "out": out, "rc": rc})
        print(f"$ {c}\n{out}")
    json.dump(steps, open(os.path.join(OUT, bab + ".json"), "w"), ensure_ascii=False, indent=1)
