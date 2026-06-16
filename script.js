// Borang daftar
const daftarForm = document.getElementById("daftarForm");

if (daftarForm) {
  daftarForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const mesej = document.getElementById("mesej");

    if (!validasiNama(nama)) {
      mesej.innerHTML = "Nama mesti sekurang-kurangnya 3 aksara.";
      mesej.className = "error";
      return;
    }

    if (username.length < 3) {
      mesej.innerHTML = "Username mesti sekurang-kurangnya 3 aksara.";
      mesej.className = "error";
      return;
    }

    if (!validasiEmail(email)) {
      mesej.innerHTML = "Format email tidak sah.";
      mesej.className = "error";
      return;
    }

    // Simpan ke localStorage
    const pelajarBaru = { name: nama, username: username, email: email };
    const sediaAda = JSON.parse(localStorage.getItem("pelajarDaftar") || "[]");

    // Elak duplikasi username atau email
    const duplikat = sediaAda.find(
      p => p.username.toLowerCase() === username.toLowerCase() ||
           p.email.toLowerCase() === email.toLowerCase()
    );

    if (duplikat) {
      mesej.innerHTML = "Username atau email ini sudah didaftarkan.";
      mesej.className = "error";
      return;
    }

    sediaAda.push(pelajarBaru);
    localStorage.setItem("pelajarDaftar", JSON.stringify(sediaAda));

    mesej.innerHTML = "Pendaftaran berjaya. Mengalihkan ke halaman utama...";
    mesej.className = "success";
    daftarForm.reset();

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  });
}

// Borang login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("loginUsername").value.trim();
    const email = document.getElementById("loginEmail").value.trim();
    const loginMesej = document.getElementById("loginMesej");

    if (username.length < 3) {
      loginMesej.innerHTML = "Sila masukkan username yang sah.";
      loginMesej.className = "error";
      return;
    }

    if (!validasiEmail(email)) {
      loginMesej.innerHTML = "Sila masukkan email yang sah.";
      loginMesej.className = "error";
      return;
    }

    loginMesej.innerHTML = "Mengesahkan maklumat...";
    loginMesej.className = "";

    try {
      // Semak localStorage dulu
      const tempData = JSON.parse(localStorage.getItem("pelajarDaftar") || "[]");
      let pelajar = tempData.find(
        p => p.username.toLowerCase() === username.toLowerCase() &&
             p.email.toLowerCase() === email.toLowerCase()
      );

      // Kalau tak jumpa, semak API
      if (!pelajar) {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const apiData = await response.json();
        pelajar = apiData.find(
          u => u.username.toLowerCase() === username.toLowerCase() &&
               u.email.toLowerCase() === email.toLowerCase()
        );
      }

      if (pelajar) {
        sessionStorage.setItem("loginPelajar", JSON.stringify(pelajar));
        loginMesej.innerHTML = "Log masuk berjaya. Mengalihkan...";
        loginMesej.className = "success";

        setTimeout(() => {
          window.location.href = "carian.html";
        }, 1000);

      } else {
        loginMesej.innerHTML = "Username atau email tidak sepadan. Log masuk gagal.";
        loginMesej.className = "error";
      }

    } catch (err) {
      loginMesej.innerHTML = "Ralat: Tidak dapat menghubungi pelayan.";
      loginMesej.className = "error";
    }
  });
}

// Fetch API — gabung data API + localStorage
async function dapatkanData() {
  const status = document.getElementById("status");
  const senarai = document.getElementById("senaraiPelajar");

  status.innerHTML = "Sedang mendapatkan data...";
  status.className = "";
  senarai.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) throw new Error("Gagal mendapatkan data daripada API.");

    const apiData = await response.json();

    // Ambil data tempatan
    const tempData = JSON.parse(localStorage.getItem("pelajarDaftar") || "[]");

    // Gabungkan — tempatan dulu, kemudian API
    const semuaData = [...tempData, ...apiData];

    semuaData.forEach(user => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Username:</strong> ${user.username}</p>
        <p><strong>Email:</strong> ${user.email}</p>
      `;

      senarai.appendChild(card);
    });

    status.innerHTML = `Data berjaya dipaparkan. Jumlah pelajar: ${semuaData.length}`;
    status.className = "success";

  } catch (error) {
    status.innerHTML = "Ralat: " + error.message;
    status.className = "error";
  }
}

// Papar maklumat pelajar yang log masuk
function paparPelajarLogin() {
  const senarai = document.getElementById("senaraiPelajar");
  const status = document.getElementById("status");
  if (!senarai) return;

  const data = sessionStorage.getItem("loginPelajar");
  if (!data) return;

  const pelajar = JSON.parse(data);

  senarai.innerHTML = "";

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${pelajar.name}</h3>
    <p><strong>Username:</strong> ${pelajar.username}</p>
    <p><strong>Email:</strong> ${pelajar.email}</p>
  `;

  senarai.appendChild(card);

  if (status) {
    status.innerHTML = `Selamat datang, ${pelajar.name}!`;
    status.className = "success";
  }

  sessionStorage.removeItem("loginPelajar");
}

paparPelajarLogin();