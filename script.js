// ================================
// CLASS OBJECT
// ================================
class Tugas {
    constructor(namaTugas, status = "Belum Selesai") {
        this.namaTugas = namaTugas;
        this.status = status;
    }
}

// ================================
// ARRAY 1 DIMENSI
// ================================
let hari = ["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"];

// Menampilkan hari ke dalam <select>
let selectHari = document.getElementById("hari");
hari.forEach(h => {
    let option = document.createElement("option");
    option.textContent = h;
    selectHari.appendChild(option);
});

// ================================
// ARRAY 2 DIMENSI
// daftarTugas[hariKe][listTugas]
// ================================
let daftarTugas = [
    [],[],[],[],[],[],[]
];

// ================================
// FUNGSI TAMBAH TUGAS
// ================================
function tambahTugas() {
    let namaTugas = document.getElementById("tugasInput").value;
    let indexHari = selectHari.selectedIndex;

    if (namaTugas === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    let tugasBaru = new Tugas(namaTugas);

    daftarTugas[indexHari].push(tugasBaru);

    tampilkanTugas();

    document.getElementById("tugasInput").value = "";
}

// ================================
// FUNGSI MENAMPILKAN TUGAS
// ================================
function tampilkanTugas() {
    let area = document.getElementById("tampilTugas");
    area.innerHTML = "";

    for (let i = 0; i < hari.length; i++) {

        if (daftarTugas[i].length > 0) {
            let judul = document.createElement("h4");
            judul.textContent = hari[i] + ":";
            area.appendChild(judul);
        }

        daftarTugas[i].forEach((tugas, index) => {
            let box = document.createElement("div");
            box.className = "task";

            // Checkbox
            let checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = (tugas.status === "Selesai");

            checkbox.addEventListener("change", () => {
                tugas.status = checkbox.checked ? "Selesai" : "Belum Selesai";
                tampilkanTugas(); // Refresh tampilan
            });

            // Nama tugas
            let spanTugas = document.createElement("span");
            spanTugas.textContent = tugas.namaTugas;

            if (tugas.status === "Selesai") {
                spanTugas.classList.add("done");
            }

            box.appendChild(checkbox);
            box.appendChild(spanTugas);
            area.appendChild(box);
        });
        
    }
}