// [prioritas 1-4, kelompok, nama, alamat, penjelasan awam, kata kunci]
const BASE="https://siakad.widyatama.ac.id/siakad/";
const LV={1:["Kritis","Cek tiap minggu"],2:["Penting","Cek tiap bulan"],3:["Berkala","Sekali per semester atau per tahun"],4:["Jarang","Hanya kasus khusus"]};
const MENU=`1|Mahasiswa|Daftar Mahasiswa|list_mahasiswa|Cari mahasiswa, saring per angkatan, status, dan kelas|kontak hp telepon email orang tua biodata angkatan
1|Mahasiswa|Status Semester|set_semester|Siapa aktif, non aktif, cuti|akm tidak aktif bayar
1|Mahasiswa|Pembimbing Akademik|list_mhspa|Dosen wali dan persetujuan KRS|perwalian dosen wali validasi krs
1|Mahasiswa|Evaluasi Mahasiswa|list_evaluasimhs|Siapa berisiko putus studi atau terlambat lulus|do drop out kemajuan
1|Mahasiswa|Laporan Status Semester|repp_statussemester|Excel nama, HP, email, status, dosen wali. Centang "Tampilkan Kontak"|kontak excel nomor telepon
1|Kelas dan nilai|Kelas Kuliah|list_kelas|Kelas, dosen, peserta, dan kunci nilai|peserta mata kuliah mahasiswa per mata kuliah
1|Kelas dan nilai|Laporan Kunci Nilai|repp_kuncinilai|Kelas yang nilainya belum dikunci|
1|OBE|Monitoring OBE|repp_transkripobemhs|Nilai CPL per prodi, mahasiswa, dan mata kuliah|cpl cpmk transkrip obe
1|OBE|Manajemen Capaian|list_capaian|Profil lulusan, CPL, dan pemetaannya. Pilih jenjang S1|cpl pl
1|Pengaturan|Setting Prodi|list_settingprodi|Buka dan tutup KRS, nilai, kuesioner|jadwal krs
2|Kelas dan nilai|Jadwal & Presensi|list_jadwal|Pertemuan kuliah dan kehadiran|absen
2|Kelas dan nilai|Nilai Mahasiswa|repp_nilaimhs|Nilai semua peserta tiap kelas, termasuk nilai E|nilai e d
2|Kelas dan nilai|Distribusi Nilai|repp_distribusinilai|Sebaran nilai dan dosen yang belum mengisi|
2|Kelas dan nilai|MK Mengulang|repp_mkmengulang|Mata kuliah yang banyak diulang|remedial
2|Kelas dan nilai|Persentase Kehadiran|repp_prosentaseabs|Mahasiswa yang sering tidak masuk, bisa dengan kontak|absen presensi
2|Kelas dan nilai|Pelaksanaan Perkuliahan|repp_perkuliahan|Jurnal materi tiap pertemuan|berita acara
2|Kelas dan nilai|Monitoring Kelas|repp_monitoringkelas|Kemajuan tiap kelas|
2|Mahasiswa|IPK Mahasiswa|repp_ipk|Daftar IPK, bisa disaring dari dan sampai|ipk rendah
2|Mahasiswa|Jumlah Mahasiswa per Status|repp_statusmhs5thn|Rekap status tiap angkatan|akreditasi
2|Mahasiswa|Status Mahasiswa|repp_statusmhs|Rekap status akademik|
2|Mahasiswa|Rekap KRS|repp_rekapkrs|Jumlah yang sudah dan belum KRS|
2|Mahasiswa|Rekap Biodata Mahasiswa|repp_rekapbiodata|Kelengkapan alamat, email, dan HP|kontak
2|Mahasiswa|Cekal|set_cekal|Mahasiswa yang diblokir: akademik, keuangan, perpustakaan|belum bayar
2|Mahasiswa|Berhenti Studi|set_berhentistudi|Pengajuan cuti dan berhenti|cuti
2|Mahasiswa|Konsultasi|list_konsultasi|Percakapan mahasiswa dengan dosen wali|bimbingan
2|OBE|Mata Kuliah|list_matakuliah|Status isi RPS, CPL, dan CPMK tiap mata kuliah|rps
2|OBE|Distribusi RPS|repp_distrps|Mata kuliah yang RPS-nya belum terisi|rps
2|OBE|Template Evaluasi|list_tplevaluasi|Komponen nilai: tugas, UTS, UAS|bobot
2|OBE|Kurikulum Prodi|list_kurikulum|Susunan mata kuliah per semester|
2|Dosen|Rekap Presensi Dosen|repp_rekapabsendosen|Kehadiran mengajar dosen|absen
2|Dosen|Laporan EDOM per Dosen|repp_rekapedomdosen|Penilaian mahasiswa terhadap dosen|kuesioner
2|Dosen|Rekap Beban SKS Ajar|repp_babansksajar|Beban mengajar tiap dosen|bkd
2|Dosen|Jurnal Perwalian|repp_jurnalperwalian|Catatan pertemuan dosen wali|
2|Tugas akhir|Daftar Proposal|list_pengajuanta|Pengajuan judul tugas akhir|skripsi
2|Tugas akhir|Daftar Tugas Akhir|list_ta|Pembimbing, penguji, tahap, dan nilai|skripsi
2|Tugas akhir|Bimbingan TA|repp_bimbinganta|Riwayat bimbingan tiap mahasiswa|skripsi
2|Komunikasi|Pengumuman|list_berita|Berita untuk mahasiswa dan dosen|
2|Komunikasi|Broadcast|list_broadcast|Pesan massal|kirim pesan
2|Komunikasi|Pengajuan Surat|list_pengajuansurat|Permintaan surat|
3|Yudisium dan wisuda|Eligible Yudisium|list_eligibleyudisium|Mahasiswa yang sudah bisa yudisium|lulus
3|Yudisium dan wisuda|Validasi Pengajuan Yudisium|list_validasiyudisium|Periksa pendaftar yudisium|
3|Yudisium dan wisuda|Penetapan Yudisium|list_penetapanyudisium|SK yudisium|
3|Yudisium dan wisuda|Penomoran Dokumen|set_noyudisium|Nomor SK, ijazah, transkrip, SKPI|pisn
3|Yudisium dan wisuda|Daftar Yudisium|list_yudisium|Peserta dan predikat kelulusan|
3|Yudisium dan wisuda|Syarat Yudisium|ms_syaratwisuda|Daftar syarat|
3|Yudisium dan wisuda|Syarat Yudisium per Prodi|list_syaratperiodeyudisium|Syarat khusus prodi|
3|Yudisium dan wisuda|Periode Yudisium|ms_periodewisuda|Jadwal yudisium|
3|Yudisium dan wisuda|Periode Wisuda|list_wisuda|Jadwal wisuda|
3|Yudisium dan wisuda|Peserta Wisuda|list_pesertawisuda|Daftar peserta|
3|Yudisium dan wisuda|Laporan Daftar Wisuda / Yudisium|repp_daftarwisuda|Cetak daftar|
3|Yudisium dan wisuda|Laporan Yudisium|repp_yudisium|Cetak daftar yudisium|
3|Yudisium dan wisuda|Buku Wisuda|repp_bukuwisuda|Bahan buku wisuda|
3|Tugas akhir|Jadwal Ujian TA|repp_jadwalujita|Jadwal sidang|
3|Tugas akhir|Laporan Proposal TA|repp_proposalskripsi|Rekap proposal|
3|Tugas akhir|Laporan Tugas Akhir|repp_skripsi|Rekap tugas akhir|
3|Tugas akhir|Jumlah Mahasiswa TA|repp_totalmhsskripsi|Total per periode|
3|Tugas akhir|Rekap Mahasiswa TA|repp_mhsskripsi|Rekap per tahap|
3|Tugas akhir|Rekap Pembimbing TA|repp_rekappembimbingta|Pembimbing tiap mahasiswa|
3|Tugas akhir|Distribusi Dosen TA|repp_distgsakhir|Beban membimbing dan menguji|
3|Tugas akhir|Nilai Uji TA|repp_nilaiujiskripsi|Nilai sidang|
3|Tugas akhir|Nilai Uji Proposal|repp_nilaiproposalta|Nilai seminar proposal|
3|Tugas akhir|Berita Acara TA|repp_beritaacarata|Cetak berita acara sidang|
3|Tugas akhir|Berita Acara Proposal|repp_beritaacaraajuta|Cetak berita acara proposal|
3|Tugas akhir|SK Pembimbing|repp_skpembimbingta|Cetak SK|
3|Tugas akhir|SK Penguji|repp_skpengujita|Cetak SK|
3|Tugas akhir|Monitoring Syarat TA|repp_monitoringsyaratta|Kelengkapan syarat sidang|
3|Tugas akhir|Monitoring Syarat Proposal|repp_monitoringproporsalta|Kelengkapan syarat proposal|
3|Kelas dan nilai|Jadwal Kuliah Semester Ini|repp_jadwalkuliah|Cetak jadwal|
3|Kelas dan nilai|Jadwal Mingguan Prodi|repp_jadwalmingguanprodi|Jadwal satu minggu|
3|Kelas dan nilai|Isi Absensi Mahasiswa|repp_isiabsensi|Kehadiran rinci|
3|Kelas dan nilai|Kapasitas Kelas|repp_kapasitaskelas|Isi dan daya tampung kelas|
3|Kelas dan nilai|Distribusi KRS|repp_distribusikrsmhs|Mata kuliah yang diambil tiap mahasiswa|
3|Kelas dan nilai|Cetak Nilai Perkuliahan|repp_nilaikuliah|Daftar nilai kelas|dpna
3|Kelas dan nilai|Nilai MK per Periode|repp_nilaimk|Nilai satu mata kuliah|
3|Kelas dan nilai|Rekap IPK|repp_rekapipk|Ringkasan IPK|
3|Kelas dan nilai|Rangking IPK|repp_ipktertinggi|IPK tertinggi|cumlaude beasiswa
3|Kelas dan nilai|Berita Acara Ujian|repp_absensiujian|Daftar hadir ujian|uts uas
3|Kelas dan nilai|Kartu Ujian|repp_kartuujian|Cetak kartu ujian|uts uas
3|Kelas dan nilai|Mahasiswa Tercekal Ujian|repp_cekalujian|Tidak boleh ikut ujian|
3|Dosen|Daftar Dosen|repp_daftardosen|Data dosen|
3|Dosen|Rasio Dosen|repp_rasiodosenins|Perbandingan dosen dan mahasiswa|akreditasi
3|Dosen|Jadwal Mengajar Dosen|repp_jadwalajar|Jadwal satu dosen|
3|Dosen|SK Jadwal Mengajar|repp_jadwalmengajar|Cetak SK mengajar|
3|Dosen|Rekap Jadwal Mengajar|repp_rekapmengajar|Rekap semua dosen|
3|Dosen|Distribusi Dosen Wali|repp_distribusidosenwali|Jumlah mahasiswa tiap dosen wali|perwalian
3|Dosen|Dosen Pembimbing|repp_dpa|Mahasiswa bimbingan tiap dosen|
3|Dosen|Distribusi Pengajar|repp_distribusipengajar|Sebaran dosen di kelas|
3|Dosen|Detail Presensi Dosen|repp_isiabsensidosen|Kehadiran rinci|
3|Dosen|Kelengkapan Biodata Dosen|repp_kelengkapanbiodosen|Biodata yang belum lengkap|
3|Dosen|Honorarium Dosen|repp_honordosen|Rekap honor|
3|Dosen|Data Pegawai|list_pegawai|Kontak dosen dan kuota bimbingan|telepon email
3|Kemahasiswaan|Aktivitas dan Prestasi|list_aktivitasmhs|Lomba, organisasi, kegiatan|simkatmawa
3|Kemahasiswaan|Validasi Aktivitas|set_validasiaktivitas|Setujui kegiatan mahasiswa|
3|Kemahasiswaan|Rekap Prestasi|repp_prestasimhs|Laporan prestasi|akreditasi
3|Kemahasiswaan|SKPI Mahasiswa|repp_skpi|Surat keterangan pendamping ijazah|
3|Kemahasiswaan|Laporan SKPI|repp_skpi_mahasiswa|Rekap SKPI|
3|Kemahasiswaan|Informasi Prodi untuk SKPI|list_settingskpiprodi|Isi SKPI prodi|
3|Kuesioner|Laporan Kuesioner|repp_angket|Hasil per kelas|edom
3|Kuesioner|Rekap Kuesioner|repp_rekapangket|Ringkasan per dosen|edom
3|Kuesioner|Rekap EDOM Mahasiswa|repp_rekapedommhs|Siapa yang sudah mengisi|
3|Kuesioner|Rekap per Pertanyaan|repp_rekapangketperpertanyaan|Nilai tiap pertanyaan|
3|Kuesioner|Rekap Kuesioner Layanan|repp_kuesionerlayanan|Kepuasan layanan|
3|OBE|Laporan Kurikulum|repp_kurikulumprodi|Cetak kurikulum|
3|OBE|Silabus|repp_silabus|Cetak silabus|
3|OBE|Laporan Daftar Mata Kuliah|repp_matakuliah|Cetak daftar mata kuliah|
3|OBE|Tahun Kurikulum|ms_thnkurikulum|Aturan tiap kurikulum|
3|Mahasiswa|Rekap Mahasiswa|repp_rekapmhsprodi|Jumlah per jalur dan kelas|
3|Mahasiswa|Paket Kuliah|set_paket|KRS paket per angkatan|
3|Komunikasi|Kalender Akademik|ms_kalender|Tanggal penting|jadwal
3|Komunikasi|Monitoring Kalender|data_monitorkalender|Pelaksanaan kalender|
3|Komunikasi|Laporan Kalender|repp_kalender|Cetak kalender|
3|Komunikasi|Kelas EdLink|list_forumedlink|Kelas daring|lms
3|Semester pendek|Konfigurasi|list_settingsemesterpendek|Aturan semester pendek|sp
3|Semester pendek|Periode|list_semesterpendek|Jadwal semester pendek|sp
3|Semester pendek|Buka Mata Kuliah|list_mkpendek|Kelas yang dibuka|sp
3|Semester pendek|Peserta|list_pesertapendek|Peserta dan pembayaran|sp
4|Mahasiswa|Mahasiswa Pindahan|set_transfermhs|Transfer dan pengakuan SKS|rpl
4|Mahasiswa|Konversi Nilai|list_ekivnilai|Penyetaraan nilai|rpl
4|Mahasiswa|Mahasiswa Keluar|list_mhskeluar|Sudah keluar|
4|Kelas dan nilai|Pemutihan Nilai|set_pemutihannilai|Nilai bawaan. Hati-hati, mengubah nilai|
4|Kelas dan nilai|Tahun Ajaran|ms_tahunajaran|Daftar tahun ajaran|
4|Kelas dan nilai|Monitoring Ruang|data_monitorruang|Pemakaian ruang|
4|Kelas dan nilai|Rekap Penggunaan Ruang|list_rekapruang|Jam pakai ruang|
4|Kelas dan nilai|Kegiatan Pendukung|list_kkn|KKN dan sejenisnya|kkn
4|Kelas dan nilai|Laporan Kegiatan Pendukung|repp_kegiatanpendukung|Rekap kegiatan|kkn
4|Kelas dan nilai|Nilai KKN|repp_nilaikkn|Rekap nilai KKN|
4|OBE|Grup MK Wajib Pilihan|set_grupmk|Kelompok mata kuliah pilihan|
4|Tugas akhir|Tahap Proposal|ms_reftahapajuta|Pengaturan tahap|
4|Tugas akhir|Aturan Ujian Proposal|ms_syaratajuta|Pengaturan syarat|
4|Tugas akhir|Unsur Nilai Proposal|ms_refnilaiajuta|Pengaturan nilai|
4|Tugas akhir|Komposisi Nilai Proposal|ms_proporsinilaiajuta|Pengaturan bobot|
4|Tugas akhir|Tahap TA|ms_reftahapskripsi|Pengaturan tahap|
4|Tugas akhir|Aturan Ujian TA|ms_syaratskripsi|Pengaturan syarat|
4|Tugas akhir|Unsur Nilai TA|ms_refnilaiskripsi|Pengaturan nilai|
4|Tugas akhir|Referensi Syarat|ms_refsyaratskripsi|Daftar syarat|
4|Kuesioner|Daftar Pertanyaan|ms_pertanyaanangket|Pertanyaan kuesioner|
4|Kuesioner|Daftar Jawaban|ms_jawabanangket|Pilihan jawaban|
4|Kuesioner|Kategori EDOM|ms_katedom|Kelompok pertanyaan|
4|Kuesioner|Angket Layanan (Lama)|repp_rekapangketlayanan|Versi lama|
4|Kemahasiswaan|Pelanggaran|list_pelanggaranmhs|Catatan pelanggaran|
4|Kemahasiswaan|Laporan SKKM|repp_skkm|Poin kegiatan|
4|Kampus Berdampak|Mahasiswa|list_mahasiswakm|Peserta program|mbkm
4|Kampus Berdampak|Kelas Kuliah|list_kelaskm|Kelas program|mbkm
4|Kampus Berdampak|Nilai per Mahasiswa|repp_nilaimhskm|Laporan nilai|mbkm
4|Kampus Berdampak|Nilai per Kelas|repp_nilaikelaskm|Laporan nilai|mbkm
4|Kampus Berdampak|KRS Mahasiswa|repp_krsmahasiswakm|Laporan KRS|mbkm
4|Dosen|Daftar Pegawai (cetak)|repp_daftarpeg|Cetak data pegawai|
4|Komunikasi|Forum Kelas (Lama)|list_forum|Versi lama|
4|Komunikasi|Riwayat Meet|repp_riwayatmeet|Rapat daring|
4|Pengaturan|Program Studi|list_prodi|Identitas prodi|
4|Pengaturan|Konsentrasi|ms_bidangstudi|Peminatan|
4|Pengaturan|Periode Akademik|list_periode|Tanggal semester|
4|Pengaturan|Laporan Manual|repp_laporan|Laporan khusus|`.split("\n").map((l,i)=>{const [p,g,n,u,d,k]=l.split("|");return{i,p:+p,g,n,u,d,k:k||""}});
