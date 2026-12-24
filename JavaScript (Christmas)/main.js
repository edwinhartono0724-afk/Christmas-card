function tampilkanUcapan() {
  // Mengambil nama pengunjung
  const nama = document.getElementById("nameInput").value;

  // Memeriksa apakah nama kosong
  if (nama.trim() === "") {
    alert("Please enter your name!");
    return;
  }

  // Memasukkan nama ke tulisan
  document.getElementById("username").textContent = nama;

  // Menyembunyikan input nama
  document.getElementById("input-container").style.display = "none";

  // Menampilkan kartu Natal
  document.getElementById("card").style.display = "block";

  // Menjalankan animasi warna
  mulaiAnimasiWarna();
}

function mulaiAnimasiWarna() {
  const merry = document.getElementById("merry");
  const christmas = document.getElementById("christmas");
  const username = document.getElementById("username");

  const polaWarna = [
    ["red", "white", "green"],
    ["green", "red", "white"],
    ["white", "green", "red"],
  ];

  let index = 0;

  function gantiWarna() {
    merry.style.color = polaWarna[index][0];
    christmas.style.color = polaWarna[index][1];
    username.style.color = polaWarna[index][2];

    index = (index + 1) % polaWarna.length;

    setTimeout(gantiWarna, 500);
  }

  gantiWarna();
}
