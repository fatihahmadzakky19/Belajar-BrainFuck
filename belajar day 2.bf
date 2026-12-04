Materi Hari ke 2 Brainfuck
Bagian 1: Pindah jumlah copy dan reset memori
Bagian 2: Input dan konversi ASCII huruf kecil ke besar
Catatan: jangan pakai simbol perintah di dalam komentar

BAGIAN 1: PENJUMLAHAN DAN COPY MEMORI

1 Isi sel 0 dengan angka 2 dan sel 1 dengan angka 3
++
>+++
<

2 Pindahkan dan jumlahkan sel 0 ke sel 1 (hasilnya 5 di sel 1)
[
    ->+<
]

3 Salin nilai sel 1 ke sel 2 memakai sel 3 sebagai temp
>
[
    ->+>+<<
]
>>
[
    -<<+>>
]

4 Tambah 48 ke sel 2 (6 x 8) agar menjadi karakter ASCII angka 5
++++++
[
    <++++++++
    >-
]
<.

5 Cetak baris baru di sel 3 lalu reset sel 3 menjadi 0
>++++++++++
.
[
    -
]

//BAGIAN 2: INPUT KEYBOARD DAN KONVERSI ASCII//

6 Geser ke sel 4 lalu baca 1 karakter input dari keyboard
>
,

7 Kurangi nilai sel 4 sebanyak 32 (4 x 8) memakai loop di sel 5
Karena selisih ASCII huruf kecil ke besar adalah 32
>++++
[
    <--------
    >-
]

8 Geser kembali ke sel 4 lalu cetak hasilnya
<.

9 Cetak baris baru di sel 5 lalu reset sel 5 menjadi 0
>++++++++++
.
[
    -
]
