// ================================
// 1. NAVIGASI MOBILE & SMOOTH SCROLL
// ================================
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// Toggle menu saat tombol burger diklik
menuBtn.addEventListener("click", () => {
  menu.classList.toggle("show");
  // Ubah ikon burger menjadi X jika menu terbuka (opsional tapi bagus)
  if(menu.classList.contains('show')) {
      menuBtn.textContent = '✕';
  } else {
      menuBtn.textContent = '☰';
  }
});

// Tutup menu saat link diklik & Smooth Scroll
document.querySelectorAll(".menu a").forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");
    // Hanya proses jika itu adalah link internal (anchor)
    if (targetId.startsWith("#") && targetId !== "#") {
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      if(targetElement){
        // Scroll dengan offset sedikit agar tidak tertutup navbar
        const headerOffset = 80; 
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
             top: offsetPosition,
             behavior: "smooth"
        });
      }
      // Tutup menu mobile setelah klik
      menu.classList.remove("show"); 
      menuBtn.textContent = '☰';
    }
  });
});


// ================================
// 2. ANIMASI SCROLL (REVEAL)
// ================================
const sections = document.querySelectorAll("section");

const revealSections = () => {
  sections.forEach(sec => {
    const windowHeight = window.innerHeight;
    const elementTop = sec.getBoundingClientRect().top;
    // Elemen muncul ketika 150px dari bawah layar
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      sec.classList.add("show");
    }
    // Opsional: Hapus 'else' jika ingin elemen tetap terlihat setelah di-scroll melewati
    /* else {
      sec.classList.remove("show");
    } */
  });
};

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections); // Jalankan juga saat loading pertama


// ================================
// 3. MODAL IMAGE ARTIKEL (BARU!)
// ================================

// Ambil elemen yang dibutuhkan
const modalOverlay = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModalBtn = document.getElementById('closeModalBtn');
const readMoreBtns = document.querySelectorAll('.read-more-btn');

// Fungsi untuk membuka modal
readMoreBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault(); // Mencegah scroll ke atas

        // Ambil URL gambar dari atribut data-image tombol yang diklik
        const imageUrl = this.getAttribute('data-image');

        // Set src gambar di dalam modal
        modalImage.src = imageUrl;

        // Tampilkan modal
        modalOverlay.classList.add('active');
        
        // Nonaktifkan scroll pada body saat modal terbuka
        document.body.style.overflow = 'hidden';
    });
});

// Fungsi untuk menutup modal
const closeModal = () => {
    modalOverlay.classList.remove('active');
    // Hapus src gambar agar tidak loading di background
    setTimeout(() => {
        modalImage.src = '';
    }, 300); // Tunggu animasi selesai
    // Aktifkan kembali scroll pada body
    document.body.style.overflow = 'auto';
}

// Event listener untuk menutup modal
closeModalBtn.addEventListener('click', closeModal);

// Tutup modal jika area di luar gambar (overlay gelap) diklik
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});