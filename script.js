// Mengambil semua elemen details
const detailsElements = document.querySelectorAll('details');

detailsElements.forEach((targetDetail) => {
  // Menambahkan event listener 'click' pada setiap elemen <details>
  targetDetail.addEventListener('click', (e) => {
    // Mengecek apakah elemen sedang dibuka
    if (targetDetail.hasAttribute('open')) return;

    // Menutup semua elemen <details> lainnya (Exclusive Accordion)
    detailsElements.forEach((detail) => {
      if (detail !== targetDetail) {
        detail.removeAttribute('open');
      }
    });
  });
});

// Opsional: Menambahkan efek transisi sederhana saat klik
// Karena <details> sulit dianimasikan dengan CSS murni tanpa JS