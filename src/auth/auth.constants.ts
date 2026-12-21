// Muat file .env lebih awal, karena file ini dibaca saat modul di-import
// (sebelum ConfigModule sempat memuat .env).
import 'dotenv/config';

// Soal 4 Bagian A: JWT_SECRET dibaca dari environment variable, tanpa nilai bawaan.
// Kalau belum diset, aplikasi sengaja berhenti supaya tidak jalan dengan secret lemah.
const secret = process.env.JWT_SECRET;
if (!secret) {
  throw new Error('JWT_SECRET belum diset. Isi di file .env (lokal) atau Environment di Render.');
}

export const JWT_SECRET: string = secret;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d';
