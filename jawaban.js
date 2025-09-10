// tugas 1
// mengganti kendaraan tertentu di daftar
let transportasi = ["mobil", "motor", "sepeda"];
transportasi[1] = "helikopter";
console.log(transportasi);

// tugas 2
// menambahkan produk terbaru ke keranjang belanja
let keranjang = ["sabun", "shampoo"];
keranjang.push("pasta gigi");
console.log(keranjang);

// tugas 3
// menghapus produk terakhir dari keranjang belanja
let belanja = ["sabun", "shampoo", "pasta gigi"];
let batal = belanja.pop();
console.log(keranjang);
console.log(batal);

// tugas 4
// menghapus antrian pertama di loket tiket
let antrian = ["rina", "joko", "lina"];
let dilayani = antrian.shift();
console.log(antrian); 
console.log(dilayani); 

// tugas 5
// menambahkan orang baru di antrian vip
let urutan = ["joko", "lina"];
antrian.unshift("rina");
console.log(urutan); 

// tugas 6
// menghapus siswa ke 2 dan menyisipkan nama baru
let siswa = ["wafa", "rian", "rio"];
siswa.splice(1,1,"agus");
console.log(siswa);

// tugas 7
// mengambil daftar menu sarapan saja
let menu = ["nasi goreng", "nasi uduk", "mie ayam"];
let sarapan = menu.slice(0,2);
console.log(sarapan);

// tugas 8
// mengalikan semua nilai harga dengan pajak 
let harga = [10000, 20000, 30000];
let pajak = 1.1;
console.log(harga);

// tugas 9
// menampilkan semua nama siswa satu persatu
let nama = ["wafa", "xena", "kahfi"];
nama.forEach((s, i) => console.log(`${i+1}. ${s}`));

// tugas 10
// mencari posisi barang di rak
let rak = ["buku", "pulpen", "pensil"];
console.log(rak.indexOf("pulpen"));

// tugas 11
// mengecek apakah barang ada di keranjang
let barang = ["buku", "pulpen", "pensil"];
console.log(barang.includes("pulpen"));
console.log(barang.includes("penghapus"));

// tugas 12
// menggabungkan dua daftar belanja
let buah = ["apel", "jeruk"];
let sayur = ["kangkung", "wortel"];
let semua = buah.concat(sayur);
console.log(semua);

// tugas 13
// membuat kalimat dari daftar kata 
let kata = ["saya", "belajar", "javascript"];
let kalimat = kata.join(" ");
console.log(kalimat);

// tugas 14
// membalik urutan antri
let urutanAntrian = ["farid", "irgi", "xena"];
urutanAntrian.reverse();
console.log(urutanAntrian);

// tugas 15
// mengurutkan nama orang
let namaOrang = ["farid", "irgi", "xena"];
namaOrang.sort();
console.log(nama);

// tugas 16
// mencari harga di atas 2000
let hargaBarang = [1000, 2000, 3000];
let mahal = hargaBarang.filter(h => h > 2000);
console.log(mahal);

// tugas 17
// menjumlahkan semua harga belanja
let belanjaan = [23000, 72000, 32000];
let totalBelanja = belanjaan.reduce((a, b) => a + b, 0);
console.log(totalBelanja);

// tugas 18
// mencari harga termahal
let hargaTermahal = [1000, 2000, 3000];
let termahal = harga.find(h => h > 2000);
console.log(termahal);

// tugas 19
// mengecek apakah ada harga di bawah 5000
let hargaMurah = [1000, 2000, 3000];
let murah = hargaMurah.some(h => h < 5000);
console.log(murah);

// tugas 20
// mengecek apakah semua harga dibawah 5000
let hargaTermurah = [1000, 2000, 3000];
let semuaMurah = hargaMurah.every(h => h < 5000);
console.log(semuaMurah);

// tugas 21
// mencari posisi barang di rak
let rakBarang = ["buku", "pulpen", "pensil"];
let posisi = rakBarang.findIndex(r => r === "pulpen");
console.log(posisi);

// tugas 22
// mengubah array jadi datar
let angka = [1, [2, [3, 4]]];
let datar = angka.flat(2);
console.log(datar);

// tugas 23
// mengalikan harga lalu di datarkan
let hargaBaru = [1000, 2000, 3000];
let hargaDatar = hargaBaru.flatMap(h => h * 2);
console.log(hargaDatar);

// tugas 24
// menggabungkan harga belanja tanpa concat()
let makanan = ["nasi goreng", "nasi uduk"];
let minuman = ["es teh", "es jeruk"];
let minumanMakanan = [...makanan, ...minuman];
console.log(minumanMakanan);

// tugas 25
// mengambil nilai dari array ke variable
let nilai = [10, 20, 30];
let a = nilai[0];
let b = nilai[1];
let c = nilai[2];
console.log(a, b, c);


