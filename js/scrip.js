// Menunggu dokumen selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Ambil elemen tombol dan menu
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.getElementById('nav-links');

    // Tambahkan event klik pada tombol hamburger
    menuToggle.addEventListener('click', function() {
        // Toggle class 'active' pada tombol (untuk animasi X)
        this.classList.toggle('active');
        // Toggle class 'active' pada menu (untuk memunculkan menu)
        navLinks.classList.toggle('active');
    });

    // Opsional: Tutup menu jika salah satu link diklik
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
});

