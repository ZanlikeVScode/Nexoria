# DESIGN.md - NEXORIA Output Kaderisasi Deck

**Direction:** laporan lapangan organisasi, bukan pitch deck startup. Tenang, terukur, dan hangat. Warna dan bentuk diambil dari logo HIMADATA-ITS, lalu dipertemukan dengan logo NEXORIA sebagai identitas angkatan.

**Design Read:** Reading this as: a graduation report deck for HIMADATA-ITS members and faculty, in a calm editorial report language, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

**Dials:** ENERGY 2 / RHYTHM 2 / MOTION 2.

## Palette

| Token | Value | Reason |
|---|---|---|
| `--cobalt` | `#0B4EA2` | Warna utama logo HIMADATA-ITS. Dipakai untuk bidang besar, garis, dan penanda utama. |
| `--ink` | `#071A2E` | Biru malam untuk teks dan bidang gelap. Lebih tenang dari hitam murni dan masih satu keluarga dengan cobalt. |
| `--paper` | `#F4F0E7` | Kertas hangat untuk bidang baca. Memberi kesan laporan yang dicetak, bukan layar dashboard. |
| `--gold` | `#F2B705` | Aksen dari identitas NEXORIA. Hanya untuk penanda nilai, garis pendek, dan momen kunci. |
| `--muted` | `#586273` | Teks sekunder. Kontras di atas paper tetap di atas 4.5:1. |

Purple dari logo NEXORIA hanya muncul di dalam file logo. UI tidak memakai purple sebagai warna permukaan.

## Typography

- **Archivo** untuk judul dan angka. Grotesque yang tegas dan sedikit kaku, seirama dengan gerigi pada logo HIMADATA.
- **Source Sans 3** untuk badan teks. Humanis dan tetap nyaman untuk paragraf panjang berbahasa Indonesia.
- Keduanya di-host lokal di `assets/fonts/`. Tidak ada request font ke pihak ketiga.
- Judul utama memakai huruf kapital tanpa letter-spacing lebar. Ini suara dari wordmark HIMADATA, bukan label template.

## Layout

- Tanpa header. Navigasi hanya di footer tipis dan dialog daftar slide.
- Halaman 1 adalah ucapan selamat untuk angkatan; judul laporan dan angka ringkasan mulai di halaman 2.
- Panggung 16:9 di desktop, reflow menjadi satu kolom di layar sempit.
- Komposisi asimetris 5/7 atau 7/5, tanpa grid 12 kolom yang kaku.
- Roadmap disusun sebagai fase berurutan, bukan tiga kartu fitur.
- Detail kegiatan memakai lembar berdampingan, bukan card grid.

## Shapes and Motif

- Sudut hampir tajam (`2px`); tidak ada kartu membulat, glassmorphism, atau shadow lembut.
- Motif identitas: potongan gerigi pada sudut panel, penanda bagian, dan garis gerigi pada penutup.
- Tidak ada background grid, orb, atau gradient UI di semua elemen.

## Motion

- Sampul: logo HIMADATA masuk, lalu memudar ke logo NEXORIA dalam sekitar 3,4 detik.
- Perpindahan slide: 300ms, opacity dan geser 12px.
- Elemen isi masuk dengan rise 560ms; tidak ada animasi yang berulang terus-menerus.
- `prefers-reduced-motion` mematikan semua transisi dan langsung menampilkan keadaan akhir.

## Content Rules

- Semua angka berasal dari laporan `Output Kaderisasi NEXORIA 2025`: 9 penugasan, 10 pelatihan, 3 bonding kelompok, 1 bonding komunal, bendera 7 x 9 meter, 5 Kumang, 5 asistensi, 3 forum, 2 panti asuhan.
- Tidak ada nama, kutipan, atau klaim dampak yang dibuat-buat.
- Bahasa Indonesia langsung. Tidak ada em dash. Tidak ada buzzword.
- Nilai besar dan istilah kegiatan mengikuti tabel benang merah pada laporan sumber.

## Why This Does Not Look Like a Template

If the HIMADATA and NEXORIA logos were swapped out, the deck would still read as a report from this department: cobalt paper, gear-notch markers, a route board, and a cover that starts with the himpunan mark before revealing the angkatan mark.
