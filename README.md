# Dashboard Prodi SI UTama

Aplikasi PWA untuk pengelola Prodi Sistem Informasi. Perlu login.

- Kunci dibuat dengan Argon2id (64 MB) dari email, kata sandi, dan kode aktivasi acak 256-bit.
- `data.enc` diacak dengan AES-256-GCM. Kode aktivasi tidak ada di repositori ini.
- Jangan mengunggah berkas `.json`, `.csv`, `.vcf`, `.xls`, `.kaprodi`, atau berkas AKTIVASI ke sini.
- Email dikirim lewat Google Apps Script milik akun prodi. Alamat dan kuncinya hanya tersimpan terenkripsi di perangkat.

## Tanda tangan digital

PDF dibuat dan ditandatangani di browser (folder `tte`). Berkas sertifikat dan kata sandinya tidak pernah diunggah ke repositori ini. Lisensi komponen ada di `tte/LISENSI.txt`.
