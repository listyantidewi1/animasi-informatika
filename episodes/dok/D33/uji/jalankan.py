#!/usr/bin/env python3
"""Menjalankan skenario tutorial D33 di dua kontainer (gudang, toko) + host (unduh), merekam keluaran asli.
Pemakaian: jalankan.py <bab>...  (urutan bab berurutan; 'ulang' = buat ulang kontainer bersih)."""
import json, subprocess, sys, os, time, pty, select, importlib.util
spec = importlib.util.spec_from_file_location('sk', '/tmp/d33/skenario.py'); sk = importlib.util.module_from_spec(spec); spec.loader.exec_module(sk)
OUT = '/home/user/animasi-informatika/episodes/dok/D33/log'

def ptyrun(m, cmd, inputs):
    pid, fd = pty.fork()
    if pid == 0:
        os.execvp('docker', ['docker', 'exec', '-it', '-w', '/root', m, 'bash', '-lc', 'umask 022; ' + cmd])
    buf = b''; inputs = list(inputs)
    while True:
        r, _, _ = select.select([fd], [], [], 0.5)
        if r:
            try: d = os.read(fd, 4096)
            except OSError: break
            if not d: break
            buf += d
            if inputs and buf.rstrip()[-1:] in (b':', b'?'):
                time.sleep(0.2); os.write(fd, (inputs.pop(0) + '\n').encode())
    _, st = os.waitpid(pid, 0)
    return buf.decode(errors='replace').replace('\r', ''), os.waitstatus_to_exitcode(st)

def ulang():
    for h, ip in (('gudang', 20), ('toko', 10)):
        subprocess.run(['docker', 'rm', '-f', h], capture_output=True)
        subprocess.run(['docker', 'run', '-d', '--name', h, '--hostname', h, '--network', 'internet-tiruan', '--ip', f'203.0.113.{ip}',
                        '--privileged', '--cgroupns=host', '-v', '/sys/fs/cgroup:/sys/fs/cgroup:rw', '--tmpfs', '/run', '--tmpfs', '/run/lock', 'vps:24.04'], check=True, capture_output=True)
    time.sleep(6)
    subprocess.run(['docker', 'exec', 'toko', 'bash', '-c', 'systemctl start mariadb'], check=True)

VARS = json.load(open('/tmp/d33/vars.json')) if os.path.exists('/tmp/d33/vars.json') else {}
def F(x): return x.format(**VARS) if isinstance(x, str) else x
for bab in sys.argv[1:]:
    if bab == 'ulang':
        ulang(); print('== kontainer baru ==', flush=True); continue
    hasil = []
    for st in sk.BAB[bab]:
        if st[0] == 'berkas':
            _, m, tujuan, sumber, mode = st[:5]
            isi = open(sumber).read()
            for a, b in (st[5] if len(st) > 5 else {}).items(): isi = isi.replace(a, F(b))
            tmp = '/tmp/d33/_berkas'; open(tmp, 'w').write(isi)
            subprocess.run(['docker', 'cp', tmp, f'{m}:{tujuan}'], check=True)
            subprocess.run(['docker', 'exec', m, 'chmod', mode, tujuan], check=True)
            hasil.append({'jenis': 'berkas', 'mesin': m, 'path': tujuan, 'isi': isi, 'sumber': os.path.relpath(sumber, '/home/user/animasi-informatika/bahan-tutorial/backup-offsite')})
            print(f'[{m}] (berkas) {tujuan}', flush=True); continue
        if st[0] == 'pty':
            _, m, cmd, inputs = st[:4]; cmd = F(cmd); inputs = [F(i) for i in inputs]
            out, rc = ptyrun(m, cmd, inputs); tampil = st[4] if len(st) > 4 else cmd
        else:
            m, cmd = st[0], F(st[1]); tampil = F(st[2]) if len(st) > 2 and st[2] else cmd
            if m == 'host':
                p = subprocess.run(['bash', '-c', cmd], cwd='/tmp/d33/unduh', capture_output=True, text=True)
            else:
                p = subprocess.run(['docker', 'exec', '-w', '/root', '-e', 'COLUMNS=80', '-e', 'TERM=dumb', m, 'bash', '-lc', 'umask 022; ' + cmd], capture_output=True, text=True)
            out, rc = p.stdout + p.stderr, p.returncode
            if len(st) > 3: VARS[st[3]] = p.stdout.strip()
        if tampil == '-': continue
        hasil.append({'jenis': 'perintah', 'mesin': m, 'cmd': tampil, 'out': out, 'rc': rc, 't': time.strftime('%H:%M:%S')})
        print(f'[{m}]# {tampil}\n{out}(rc={rc})', flush=True)
    json.dump(VARS, open('/tmp/d33/vars.json', 'w'))
    json.dump(hasil, open(f'{OUT}/{bab}.json', 'w'), ensure_ascii=False, indent=1)
