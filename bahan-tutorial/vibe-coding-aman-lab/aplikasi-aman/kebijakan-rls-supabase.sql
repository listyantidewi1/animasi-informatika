-- Contoh kebijakan Row Level Security (RLS) untuk proyek PostgreSQL / Supabase.
-- Kunci publishable/anon memang ada di browser, jadi RLS di database adalah pagar utamanya.

ALTER TABLE public.pesanan ENABLE ROW LEVEL SECURITY;

-- HINDARI kebijakan longgar seperti: USING (true) untuk tabel data pribadi!
-- Setiap pengguna login hanya boleh melihat dan menambah baris miliknya sendiri:
CREATE POLICY "pengguna_lihat_pesanan_sendiri"
  ON public.pesanan
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY "pengguna_tambah_pesanan_sendiri"
  ON public.pesanan
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);
