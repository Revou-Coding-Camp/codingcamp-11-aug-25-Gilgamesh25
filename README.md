# MovieFlix - Website Nonton Film Online

Website streaming film sederhana yang dibuat dengan HTML, CSS (Bootstrap 5), dan JavaScript.

## 🎬 Fitur Utama

- **Hero Section** - Landing page yang menarik dengan gradient background
- **Katalog Film** - Menampilkan film-film terpopuler dengan rating dan informasi detail
- **Katalog Serial TV** - Menampilkan serial TV terbaru dengan jumlah season dan episode
- **Pencarian** - Fitur pencarian film berdasarkan judul, genre, atau tahun
- **Modal Detail** - Informasi lengkap film/serial dalam popup modal
- **Responsive Design** - Website yang responsif untuk semua ukuran layar
- **Animasi** - Efek hover, fade-in, dan transisi yang smooth
- **Navigation** - Menu navigasi yang mudah digunakan dengan smooth scrolling

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur website
- **CSS3** - Styling dan animasi
- **Bootstrap 5** - Framework CSS untuk responsive design
- **JavaScript (ES6+)** - Interaktivitas dan fungsionalitas
- **Font Awesome** - Icon library
- **Placeholder Images** - Gambar placeholder untuk demo

## 📁 Struktur File

```
codingcamp-11-aug-25-Gilgamesh25/
├── index.html          # File HTML utama
├── style.css           # Custom CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Dokumentasi project
```

## 🚀 Cara Menjalankan

1. **Clone atau download** project ini ke komputer Anda
2. **Buka file** `index.html` di browser web
3. **Website siap digunakan!** Tidak perlu server atau setup tambahan

## 💻 Fitur JavaScript

### Data Film & Serial
- Database film dan serial dengan informasi lengkap
- Rating, tahun, genre, durasi, dan deskripsi
- Gambar placeholder yang dapat diganti dengan poster asli

### Pencarian
- Pencarian real-time saat mengetik
- Filter berdasarkan judul, genre, atau tahun
- Highlight hasil pencarian

### Modal & Interaksi
- Modal detail film/serial
- Loading state pada tombol
- Keyboard navigation (ESC untuk tutup modal)
- Touch/swipe support untuk mobile

### Animasi & UX
- Fade-in animation saat scroll
- Hover effects pada card dan tombol
- Smooth scrolling navigation
- Active state pada menu navigasi

## 🎨 Customization

### Mengganti Data Film
Edit array `movies` dan `series` di file `script.js`:

```javascript
const movies = [
    {
        id: 1,
        title: "Judul Film Baru",
        year: 2024,
        rating: 9.0,
        genre: "Action, Adventure",
        description: "Deskripsi film...",
        image: "URL_GAMBAR_FILM",
        duration: "120 min",
        director: "Nama Sutradara"
    }
    // ... tambahkan film lainnya
];
```

### Mengganti Gambar
- Ganti URL placeholder dengan URL gambar poster film asli
- Pastikan gambar memiliki rasio aspect yang sama (300x450px)

### Mengubah Warna
Edit variabel CSS di file `style.css`:

```css
:root {
    --primary-color: #dc3545;
    --secondary-color: #c82333;
    --accent-color: #ffc107;
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 992px ke atas
- **Tablet**: 768px - 991px
- **Mobile**: 576px - 767px
- **Small Mobile**: Di bawah 576px

## 🔧 Browser Support

- Chrome (versi terbaru)
- Firefox (versi terbaru)
- Safari (versi terbaru)
- Edge (versi terbaru)

## 📝 Lisensi

Project ini dibuat untuk tujuan pembelajaran dan demo. Silakan digunakan dan dimodifikasi sesuai kebutuhan.

## 🤝 Kontribusi

Kontribusi selalu diterima! Silakan buat pull request atau buka issue untuk saran dan perbaikan.

## 📞 Kontak

Untuk pertanyaan atau saran, silakan buat issue di repository ini.

---

**Dibuat dengan ❤️ untuk Coding Camp 11 Agustus 2025** 