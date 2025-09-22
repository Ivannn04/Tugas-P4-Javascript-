// class pelanggan
class Pelanggan {
    constructor(nama, nomorTelepon, kendaraanDisewa) {
        this.nama = nama;
        this.nomorTelepon = nomorTelepon;
        this.kendaraanDisewa = kendaraanDisewa;
    }

    catatPenyewaan() {
        return `${this.nama} (${this.nomorTelepon}) menyewa: ${this.kendaraanDisewa}`;
    }
}

// array untuk menampung data pelanggan
let daftarPelanggan = [
    new Pelanggan("Ivan", "08220822", "Vario")
];

// fungsi untuk menambahkan pelanggan baru
function tambahPelanggan(nama, nomorTelepon, kendaraanDisewa) {
    let pelangganBaru = new Pelanggan(nama, nomorTelepon, kendaraanDisewa);
    daftarPelanggan.push(pelangganBaru);
    tampilkanDaftarPelanggan();
}

// fungsi untuk menampilkan daftar pelanggan di halaman
function tampilkanDaftarPelanggan() {
    const daftarElement = document.getElementById("daftarPelanggan");
    daftarElement.innerHTML = "";

    if (daftarPelanggan.length === 0) {
        daftarElement.innerHTML = "<li>Tidak ada pelanggan yang sedang menyewa.</li>";
    } else {
        daftarPelanggan.forEach((p) => {
            let li = document.createElement("li");
            li.textContent = p.catatPenyewaan();
            daftarElement.appendChild(li);
        });
    }
}

// untuk submit formulir ketika menginput pelanggan baru
document.getElementById("formPelanggan").addEventListener("submit", function (e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let nomorTelepon = document.getElementById("nomorTelepon").value;
    let kendaraan = document.getElementById("kendaraan").value;

    tambahPelanggan(nama, nomorTelepon, kendaraan);

    // untuk reset formulir ketika refresh
    this.reset();
});

//memanggil fungsi untuk menampilkan daftar pelanggan secara statis
tampilkanDaftarPelanggan();
