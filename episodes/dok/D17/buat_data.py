# Menyusun data17.js dari repo laravel-tiga-bahasa (cabang main = akhir Bab 5): isi berkas yang diketik di video.
import json, subprocess
REPO = "/home/user/laravel-tiga-bahasa"
def isi(cabang, path):
    s = subprocess.run(["git", "-C", REPO, "show", f"{cabang}:{path}"], capture_output=True, text=True, check=True).stdout
    return s.replace("\t", "    ").rstrip("\n").split("\n")
F = {
 "php_api": ("bab-5", "catatan-php/routes/api.php"), "php_ctrl": ("bab-5", "catatan-php/app/Http/Controllers/NoteController.php"),
 "php_model": ("bab-4", "catatan-php/app/Models/Note.php"), "php_mig": ("bab-4", "catatan-php/database/migrations/2026_12_04_152032_create_notes_table.php"),
 "rust_api": ("bab-5", "catatan-rust/src/routes/api.rs"), "rust_notes": ("bab-5", "catatan-rust/src/http/handlers/notes.rs"),
 "rust_hmod": ("bab-5", "catatan-rust/src/http/handlers/mod.rs"), "rust_mmod": ("bab-4", "catatan-rust/src/models/mod.rs"),
 "rust_model": ("bab-4", "catatan-rust/src/models/note.rs"), "rust_mig": ("bab-4", "catatan-rust/database/migrations/2026_12_04_160206_create_notes_table.rs"),
 "rust_cargo": ("bab-3", "catatan-rust/Cargo.toml"), "rust_env": ("bab-3", "catatan-rust/.env.example"), "rust_cfg": ("bab-3", "catatan-rust/.cargo/config.toml"),
 "go_api": ("bab-5", "catatan-go/routes/api.go"), "go_notes": ("bab-5", "catatan-go/handlers/notes/notes.go"),
 "go_model": ("bab-4", "catatan-go/models/note.go"), "go_mig": ("bab-4", "catatan-go/database/migrations/2026_12_04_152208_create_notes_table.go"),
 "go_migs": ("bab-4", "catatan-go/database/migrations/migrations.go"), "go_boot": ("bab-3", "catatan-go/bootstrap/app.go"),
 "go_env": ("bab-3", "catatan-go/.env.example"), "go_mod": ("bab-3", "catatan-go/go.mod"),
 "php_web": ("bab-3", "catatan-php/routes/web.php"), "rust_web": ("bab-3", "catatan-rust/src/routes/web.rs"), "go_web": ("bab-3", "catatan-go/routes/web.go"),
 "php_env": ("bab-3", "catatan-php/.env.example"), "rust_env0": ("bab-2", "catatan-rust/.env.example"), "go_env0": ("bab-2", "catatan-go/.env.example"),
 "rust_cargo0": ("bab-2", "catatan-rust/Cargo.toml"), "go_boot0": ("bab-2", "catatan-go/bootstrap/app.go"),
}

out = {k: {"cabang": c, "path": p, "lines": isi(c, p)} for k, (c, p) in F.items()}
open("data17.js", "w").write("/* D17 — isi berkas asli dari repo laravel-tiga-bahasa (dibuat buat_data.py; jangan disunting tangan). */\n"
    "(function (g) { g.Kiko.d17data = " + json.dumps(out, ensure_ascii=False, indent=0) + "; })(typeof window !== \"undefined\" ? window : globalThis);\n")
for k, v in out.items(): print(k, len(v["lines"]))
