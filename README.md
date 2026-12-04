# Belajar Brainfuck

Repositori catatan dan latihan belajar bahasa pemrograman **Brainfuck**.
https://gist.github.com/roachhd/dce54bec8ba55fb17d3a

## Apa itu Brainfuck?

**Brainfuck** adalah bahasa pemrograman esoterik (*esolang*) yang sangat minimalis. Bahasa ini tidak dirancang untuk membuat aplikasi sehari-hari, melainkan untuk menguji seberapa kecil sebuah bahasa pemrograman bisa dibuat sambil tetap *Turing-complete* (secara teori mampu menyelesaikan komputasi apa pun).

Berbeda dengan bahasa modern seperti JavaScript atau Python yang memiliki nama variabel, fungsi, atau tipe data kompleks, Brainfuck bekerja langsung di atas **memori mentah** (mirip konsep *Mesin Turing* dan array byte tingkat rendah):

- **Tape (Memori):** Deretan **30.000 kotak memori** (`[0]` sampai `[29999]`), masing-masing menyimpan angka bulat 1 byte (`0` hingga `255`). Awalnya semua kotak bernilai `0`.
- **Pointer:** Satu penunjuk posisi aktif di memori (awalnya berada di kotak `[0]`).
- **Tanpa Variabel:** Untuk menyimpan atau mengubah data, programmer harus menggeser *pointer* ke kotak memori tertentu lalu menaikkan atau menurunkan angkanya secara manual.

## 8 Perintah Dasar

Brainfuck hanya mengenal **8 simbol perintah**. Semua karakter lain (huruf, spasi, baris baru, angka) dianggap sebagai komentar dan diabaikan.

| Perintah | Fungsi |
| :---: | :--- |
| `>` | Geser *pointer* 1 langkah ke kanan |
| `<` | Geser *pointer* 1 langkah ke kiri |
| `+` | Tambah nilai di sel saat ini (`+1`) |
| `-` | Kurangi nilai di sel saat ini (`-1`) |
| `.` | Cetak karakter berdasarkan kode ASCII dari nilai sel saat ini |
| `,` | Baca 1 byte input dan simpan ke sel saat ini |
| `[` | Jika nilai sel saat ini `0`, lompat ke pasangan `]` setelahnya |
| `]` | Jika nilai sel saat ini bukan `0`, lompat kembali ke pasangan `[` sebelumnya |

> **Catatan:** Karena selain 8 simbol di atas dianggap komentar, hindari menulis tanda titik (`.`), koma (`,`), tanda hubung (`-`), atau kurung siku (`[` `]`) di dalam teks komentar agar tidak ikut dieksekusi.

## Cara Menjalankan di Repo Ini

Repositori ini menyertakan interpreter lokal berbasis Node.js ([`bf.js`](bf.js)):

```bash
# Menjalankan file Brainfuck
node bf.js "belajar day 1.bf"

# Menjalankan sekaligus melihat isi memori (tape) dan posisi pointer
node bf.js "belajar day 1.bf" --debug
```

## Isi Repositori

- `bf.js` — Interpreter Brainfuck sederhana menggunakan Node.js (`30.000` sel `Uint8Array`, mode `--debug`).
- `belajar day 1.bf` — Latihan hari pertama mencetak `Hello World!`.
