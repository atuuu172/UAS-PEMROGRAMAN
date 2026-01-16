const form = document.getElementById("registrationForm");
const listPeserta = document.getElementById("listPeserta");
const message = document.getElementById("message");
const totalPeserta = document.getElementById("totalPeserta");

let peserta = [];
const MAX_KUOTA = 50;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const hp = document.getElementById("hp").value.trim();
  const kategori = document.getElementById("kategori").value;

  // VALIDASI WAJIB
  if (!nama || !email || !hp || !kategori) {
    message.textContent = "Semua data wajib diisi!";
    message.style.color = "yellow";
    return;
  }

  // VALIDASI EMAIL
  if (!email.includes("@")) {
    message.textContent = "Email tidak valid!";
    message.style.color = "red";
    return;
  }

  // VALIDASI NOMOR HP (HANYA ANGKA)
  if (!/^[0-9]+$/.test(hp)) {
    message.textContent = "Nomor HP hanya boleh berisi angka!";
    message.style.color = "red";
    return;
  }

  // CEK KUOTA
  if (peserta.length >= MAX_KUOTA) {
    message.textContent = "Pendaftaran ditutup, kuota penuh!";
    message.style.color = "red";
    return;
  }

  // SIMPAN DATA
  peserta.push({ nama, email, hp, kategori });
  updateDOM();

  message.textContent = "Pendaftaran berhasil!";
  message.style.color = "#22c55e";

  form.reset();
});

function updateDOM() {
  listPeserta.innerHTML = "";

  peserta.forEach((p, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${p.nama} - ${p.kategori}`;
    listPeserta.appendChild(li);
  });

  totalPeserta.textContent = peserta.length;
}
