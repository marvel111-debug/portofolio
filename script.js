// ============================================================
//  script.js — INTERAKSI WEBSITE PORTOFOLIO
//  Dikerjakan oleh: Anggota 3
// ============================================================


// ── 1. SMOOTH SCROLL ─────────────────────────────────────
// Fungsi untuk scroll halus ke section tertentu
function gulirKe(id) {
  var el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return false;
}

// Klik link navbar → scroll + highlight link aktif
function klikNav(el, id) {
  gulirKe(id);
  document.querySelectorAll('.nav-menu a').forEach(function(a) {
    a.classList.remove('aktif');
  });
  el.classList.add('aktif');
  return false;
}


// ── 2. HAMBURGER MENU (untuk HP) ─────────────────────────
function toggleMenu() {
  document.getElementById('hamburger').classList.toggle('buka');
  document.getElementById('mobileMenu').classList.toggle('buka');
}

function tutupMenu() {
  document.getElementById('hamburger').classList.remove('buka');
  document.getElementById('mobileMenu').classList.remove('buka');
}


// ── 3. EVENT SAAT SCROLL ─────────────────────────────────
var keAtas  = document.getElementById('ke-atas');
var progBar = document.getElementById('progress-scroll');

window.addEventListener('scroll', function () {
  var st    = window.scrollY;
  var total = document.documentElement.scrollHeight - window.innerHeight;

  // Isi progress bar sesuai posisi scroll
  progBar.style.width = (st / total * 100) + '%';

  // Tampilkan / sembunyikan tombol "ke atas"
  if (st > 400) {
    keAtas.classList.add('tampil');
  } else {
    keAtas.classList.remove('tampil');
  }

  // Update link navbar yang aktif sesuai section
  var sections = ['home', 'about', 'skills', 'projects', 'contact'];
  var aktif = 'home';
  sections.forEach(function (id) {
    var s = document.getElementById(id);
    if (s && s.getBoundingClientRect().top <= 90) {
      aktif = id;
    }
  });
  document.querySelectorAll('.nav-menu a').forEach(function (a) {
    a.classList.toggle('aktif', a.getAttribute('href') === '#' + aktif);
  });

  // Jalankan animasi scroll reveal
  document.querySelectorAll('.reveal').forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('muncul');
    }
  });

  // Cek apakah skill bars perlu dianimasikan
  cekSkillBar();
});


// ── 4. ANIMASI SKILL BAR ─────────────────────────────────
var sudahAnimasi = false;

function cekSkillBar() {
  if (sudahAnimasi) return; // hanya animasi 1 kali

  var grid = document.getElementById('skillGrid');
  if (!grid) return;

  var rect = grid.getBoundingClientRect();
  if (rect.top < window.innerHeight - 50) {
    sudahAnimasi = true;
    document.querySelectorAll('.skill-isi').forEach(function (bar, i) {
      // Setiap bar muncul satu per satu (staggered)
      setTimeout(function () {
        bar.style.width = bar.getAttribute('data-lebar') + '%';
      }, i * 100);
    });
  }
}


// ── 5. FILTER PROYEK ─────────────────────────────────────
function filterProyek(btn, kat) {
  // Hapus kelas aktif dari semua tombol filter
  document.querySelectorAll('.filter-btn').forEach(function (b) {
    b.classList.remove('aktif');
  });
  // Aktifkan tombol yang diklik
  btn.classList.add('aktif');

  // Tampilkan/sembunyikan kartu sesuai kategori
  document.querySelectorAll('.proyek-card').forEach(function (card) {
    var tampil = (kat === 'semua') || (card.getAttribute('data-kat') === kat);
    card.classList.toggle('tersembunyi', !tampil);
  });
}


// ── 6. FORM KONTAK + VALIDASI ─────────────────────────────
function kirimPesan() {
  var nama   = document.getElementById('inp-nama').value.trim();
  var email  = document.getElementById('inp-email').value.trim();
  var pesan  = document.getElementById('inp-pesan').value.trim();
  var status = document.getElementById('statusPesan');
  var btn    = document.getElementById('btnKirim');
  var teks   = document.getElementById('teksKirim');
  var anim   = document.getElementById('putarAnim');

  // Reset pesan status sebelumnya
  status.className = 'status-pesan';

  // --- VALIDASI ---
  if (!nama) {
    tampilError('⚠ Nama tidak boleh kosong!');
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    tampilError('⚠ Format email tidak valid!');
    return;
  }
  if (!pesan) {
    tampilError('⚠ Pesan tidak boleh kosong!');
    return;
  }

  // --- LOADING STATE ---
  btn.disabled = true;
  anim.style.display = 'block';
  teks.textContent = 'Mengirim...';

  // Simulasi pengiriman (ganti dengan fetch ke backend/Formspree)
  setTimeout(function () {
    btn.disabled = false;
    anim.style.display = 'none';
    teks.textContent = 'Kirim Pesan ✉';

    // Tampilkan pesan sukses
    status.className = 'status-pesan sukses';
    status.textContent = '✓ Pesan berhasil dikirim! Terima kasih, ' + nama + '!';

    // Kosongkan semua input form
    document.getElementById('inp-nama').value    = '';
    document.getElementById('inp-email').value   = '';
    document.getElementById('inp-subjek').value  = '';
    document.getElementById('inp-pesan').value   = '';

    // Alert konfirmasi (contoh penggunaan JS alert)
    setTimeout(function () {
      alert('Halo ' + nama + '!\nPesan kamu sudah diterima.\nKami akan segera membalas ke: ' + email + ' 😊');
    }, 300);

  }, 1600);
}

// Tampilkan pesan error + alert
function tampilError(msg) {
  var s = document.getElementById('statusPesan');
  s.className = 'status-pesan error';
  s.textContent = msg;
  alert(msg);
}


// ── 7. HOVER EFFECT BADGE (interaksi JS) ─────────────────
document.querySelectorAll('.badge').forEach(function (b) {
  b.addEventListener('mouseenter', function () {
    b.style.transform = 'scale(1.1)';
  });
  b.addEventListener('mouseleave', function () {
    b.style.transform = 'scale(1)';
  });
});


// ── 8. TOMBOL DEMO & KODE PROJECT ────────────────────────
function klikDemo(namaProjek) {
  alert('🚀 Membuka demo: ' + namaProjek + '\n\nGanti baris ini dengan:\nwindow.open("https://link-demo-kamu.com", "_blank")');
}

function klikKode(namaProjek) {
  alert('💻 Membuka kode: ' + namaProjek + '\n\nGanti baris ini dengan:\nwindow.open("https://github.com/username/repo", "_blank")');
}


// ── Jalankan scroll pertama kali supaya elemen langsung muncul
window.dispatchEvent(new Event('scroll'));