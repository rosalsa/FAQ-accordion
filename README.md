# Frontend Mentor - Solusi FAQ Accordion

Ini adalah solusi untuk [tantangan FAQ accordion di Frontend Mentor](https://www.frontendmentor.io/challenges/faq-accordion-wyfFpDIXUC). Proyek ini membantu saya mengasah kemampuan HTML, CSS, dan JavaScript dengan membangun komponen yang realistis.

## Daftar Isi

- [Ringkasan](#ringkasan)
  - [Tantangan](#tantangan)
  - [Screenshot](#screenshot)
  - [Link](#link)
- [Proses Saya](#proses-saya)
  - [Dibangun dengan](#dibangun-dengan)
  - [Apa yang saya pelajari](#apa-yang-saya-pelajari)
- [Penulis](#penulis)

## Ringkasan

### Tantangan

Pengguna harus dapat:

- Menyembunyikan/Menampilkan jawaban saat pertanyaan diklik.
- Menavigasi pertanyaan dan menampilkan jawaban hanya menggunakan keyboard.
- Melihat tata letak yang optimal tergantung pada ukuran layar perangkat mereka.
- Melihat status hover dan focus untuk semua elemen interaktif di halaman.

### Screenshot

![Preview Desain](./preview.jpg)

### Link

- URL Situs Live: [Masukkan URL situs live Anda di sini (misalnya GitHub Pages/Vercel)]

## Proses Saya

### Dibangun dengan

- Tag HTML5 Semantik (menggunakan `<details>` dan `<summary>`)
- CSS Custom Properties (Variabel)
- Flexbox
- Alur kerja Mobile-first
- Vanilla JavaScript untuk perilaku accordion eksklusif

### Apa yang saya pelajari

Dalam proyek ini, saya belajar cara menggunakan elemen `<details>` dan `<summary>` untuk membuat accordion yang aksesibel dengan kode yang minimal. Saya juga mempraktikkan penggunaan pola latar belakang CSS yang berubah berdasarkan ukuran layar menggunakan media queries.

Agar accordion bersifat "eksklusif", saya menggunakan logika JavaScript berikut:

```js
const detailsElements = document.querySelectorAll('details');

detailsElements.forEach((targetDetail) => {
  targetDetail.addEventListener('click', () => {
    detailsElements.forEach((detail) => {
      if (detail !== targetDetail) {
        detail.removeAttribute('open');
      }
    });
  });
});