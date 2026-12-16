# Birthday Experience (React + Vite + TypeScript)

Website ulang tahun interaktif, mobile-first. **Tanpa database, tanpa login, tanpa backend, tanpa mini game.**
Semua konten dari file lokal + config statis.

## Menjalankan
```bash
npm install
npm run dev        # buka alamat yang tampil (di HP: pakai IP laptop)
npm run build      # hasil di folder dist/
```
Saat `npm run dev`, kamu bisa lompat ke scene tertentu: `/?scene=memories`
(loading, gift, birthday, bouquet, letter, memories, playlist, feedback, closing). Fitur ini mati di build produksi.

## Alur
QR -> Loading (air mengisi hati kaca) -> Amplop (tekan) -> Kartu ulang tahun + chibi -> **Main Menu** (2x2):
Memories (icy blue), The Day (kalender), Playlist, Gift (kotak hadiah -> bouquet + lagu "18").
Halaman lain: Letter (A Letter For You) dan Feedback (Now It's Your Turn) -> Closing.
Semua halaman bisa dikunjungi bebas; bar bawah punya Previous, Home, indikator halaman, Next.

## Yang WAJIB kamu ganti
| Apa | Di mana |
|---|---|
| Nama (`recipientName`), tanggal (`birthdayDate`), pesan (`birthdayMessage`), `senderName`, nomor WhatsApp, semua teks | `src/config/birthday.ts` |
| Isi surat (`title`, `content`, `signature`) | `src/config/letter.ts` |
| Foto, caption, `description`, `focalPosition` | `src/config/memories.ts` + foto di `public/assets/photos/` |
| Lagu (`audioPath`, `artwork`) | `src/config/playlist.ts` + file di `public/audio/` |
| Cover lagu | `public/assets/music-artwork/` (sekarang placeholder tipografi) |

### Foto
Taruh foto di `public/assets/photos/`, lalu di `memories.ts` ubah `src`, `width`, `height` (ukuran asli piksel) agar proporsi asli terjaga (tidak di-crop). `focalPosition` (mis. `'50% 30%'`) mengatur titik fokus bila foto kebetulan ditampilkan di bingkai dengan rasio berbeda.

### Musik (tidak disertakan karena berhak cipta)
Taruh file milikmu sendiri persis di:
```
public/audio/birthday/18.mp3
public/audio/playlist/01-futile-devices.mp3
public/audio/playlist/02-wet-the-bed.mp3
public/audio/playlist/03-shut-it-down.mp3
public/audio/playlist/04-birthday-sex.mp3
public/audio/playlist/05-sex-with-me.mp3
```
Kalau file belum ada, player menampilkan pesan "Audio file not found", tidak error/blank.
Musik tidak autoplay; hanya mulai saat tombol play ditekan; lagu lama berhenti saat lagu baru dimulai.

**Cek artis "Shut It Down"**: ada dua lagu berjudul sama (Drake ft. The-Dream, dan Pitbull ft. Akon). Default di config: Drake. Ubah di `playlist.ts` kalau yang kamu maksud berbeda.

### Karakter chibi
File di `public/assets/characters/` (lapisan boy, girl, arm, face-blink, face-happy) dipotong dari gambar referensimu. Kalau mau ganti gambar, ganti file-file itu dengan ukuran kanvas yang sama (1000x790) dan sesuaikan posisi di `src/components/characters/ChibiCouple.tsx` (`META`).

### Fitur "Tell me what you feel"
Tidak ada server. Tombol **Send via WhatsApp** membuka WhatsApp dengan pesan terisi (isi `feedback.whatsappNumber` di `birthday.ts`, format `628123456789`). Tombol **Save on this phone only** menyimpan di browser HP-nya saja (localStorage).

## Deploy + QR
1. Upload ke GitHub, import di [vercel.com](https://vercel.com) (otomatis terdeteksi Vite), atau `npx vercel`.
2. `SITE_URL=https://alamat-kamu.vercel.app npm run qr` -> menghasilkan `qr.png` & `qr.svg`.

## Struktur
```
src/config/      birthday.ts letter.ts memories.ts playlist.ts
src/scenes/      Loading Opening Birthday MainMenu Memories TheDay Playlist Gift Letter Feedback Closing
src/app/         sceneRegistry.ts (daftar scene), sections.ts (urutan Prev/Next), SceneProvider.tsx (transisi GSAP)
src/components/  animations audio characters envelope illustrations navigation scrapbook transitions ui layout
public/assets/   characters flowers gift envelope photos scrapbook frozen calendar music-artwork
public/audio/    birthday playlist
```
Urutan Previous/Next diubah di `src/app/sections.ts`.

## Performa & aksesibilitas
HP lemah (CPU <= 4 core / RAM <= 3 GB) dan `prefers-reduced-motion` otomatis memakai transisi fade sederhana, partikel lebih sedikit, grain dan blur dimatikan.

## Catatan jujur
- Tema "Frozen" memakai dekorasi es/salju orisinal; karakter Disney tidak digambar.
- Three.js tidak dipakai: kotak hadiah dibuat dengan CSS 3D + GSAP.
- Lencana klub di jersey chibi adalah bagian dari gambar referensimu, tidak digambar ulang.

## Update: Photo Bouquet, Greeting Card, Blue Memories
- Gift: `src/scenes/Gift/PhotoBouquet.tsx` memakai layer terpisah di `public/assets/gift/bouquet/` (main, paper, bow, ribbon-flower, loose-polaroids) + 22 frame & 4 polaroid lepas berisi foto asli (`frames/`, posisi di `frames.json` / `loose.json`). Ketuk foto = lightbox foto utuh.
- Envelope: kartu `public/assets/envelope/greeting-card.webp` (1200x1600) keluar dari amplop lalu tampil penuh sebelum ke scene Birthday (ketuk untuk lanjut).
- Memories: tema biru es (`data-theme='icy'`), foto asli rasio asli, tanpa crop.
- Musik tetap harus kamu taruh sendiri sesuai `src/config/playlist.ts`.
