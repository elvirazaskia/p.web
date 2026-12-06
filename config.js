/* =========================================================================
   config.js  —  SEMUA DATA PORTOFOLIO ADA DI FILE INI
   -------------------------------------------------------------------------
   Kamu HANYA perlu mengedit file ini untuk mengubah isi website.
   Jangan ubah nama propertinya, cukup ubah nilainya.

   TIPS:
   - Setiap link foto/sertifikat ditulis di dalam tanda kutip "..." dan
     HARUS diawali https://  (contoh: "https://i.imgur.com/abc123.jpg").
   - Kalau foto profil dikosongkan ("") , website otomatis membuat avatar
     gradasi berisi inisial namamu. Tidak akan error.
   - Kalau menambah item, salin satu blok { ... }, ubah isinya,
     dan jangan lupa tanda koma "," di antara blok.
   ========================================================================= */

const PORTFOLIO_DATA = {
  /* 1) IDENTITAS & PENGATURAN UMUM WEBSITE */
  profile: {
    name: "Elvira Zaskia Qurotul A'yun",   // Nama lengkap
    shortName: "Elvira",                   // Nama di navbar
    photo: "",                             // GANTI: link foto profilmu
    footerName: "Elvira Zaskia Qurotul A'yun"
  },

  site: {
    brandIcon: "fa-solid fa-code",   // ikon navbar (FontAwesome)
    defaultTheme: "dark",            // "dark" atau "light"
    cvUrl: "#",                      // GANTI: link CV (PDF), misal "cv.pdf"
    cvFileName: "cv-elvira-zaskia.pdf"
  },

  /* 2) MENU NAVIGASI (7 bagian) */
  nav: [
    { id: "home",         label: "Home",       icon: "fa-solid fa-house" },
    { id: "about",        label: "About Me",   icon: "fa-solid fa-user" },
    { id: "skills",       label: "Skills",     icon: "fa-solid fa-layer-group" },
    { id: "experience",   label: "Experience", icon: "fa-solid fa-briefcase" },
    { id: "certificates", label: "Certificates", icon: "fa-solid fa-award" },
    { id: "gallery",      label: "Gallery",    icon: "fa-solid fa-images" },
    { id: "contact",      label: "Contact",    icon: "fa-solid fa-envelope" }
  ],

  /* 3) HERO / HOME */
  hero: {
    greeting: "Halo, aku",
    rolePrefix: "Seorang",
    roles: [
      "Web Developer",
      "Network Engineering Student",
      "Frontend Enthusiast",
      "Linux Learner"
    ],
    description:
      "Aku suka mengubah ide menjadi tampilan web yang rapi, cepat, dan nyaman dipakai. " +
      "Saat ini aku sedang mendalami pengembangan web sekaligus ilmu jaringan komputer — " +
      "dua hal yang membuatku paham bagaimana sebuah produk bekerja dari tampilan hingga servernya.",
    buttons: [
      { label: "Lihat Tentang Saya", href: "#about",     icon: "fa-solid fa-user",        style: "primary" },
      { label: "Hubungi Saya",       href: "#contact",   icon: "fa-solid fa-paper-plane", style: "ghost" }
    ],
    chips: [
      { label: "HTML & CSS", icon: "fa-brands fa-html5" },
      { label: "JavaScript", icon: "fa-brands fa-js" },
      { label: "Networking", icon: "fa-solid fa-network-wired" }
    ],
    miniStats: [
      { value: "4+",  label: "Proyek Web" },
      { value: "3",   label: "Sertifikat" },
      { value: "2",   label: "Tahun Belajar" }
    ]
  },

  /* 4) ABOUT ME */
  about: {
    tag: "Tentang Saya",
    tagIcon: "fa-solid fa-user",
    title: "Kenalan lebih dekat, yuk",
    subtitle: "Sedikit cerita tentang siapa aku, apa yang kupelajari, dan apa yang membuatku bersemangat di dunia teknologi.",
    paragraphs: [
      "Hai! Aku Elvira Zaskia Qurotul A'yun, seorang siswi yang sedang menekuni bidang Teknik Jaringan Komputer dan Telekomunikasi, " +
      "sekaligus belajar mandiri di dunia pengembangan web. Aku percaya bahwa tampilan yang baik bukan hanya soal cantik, " +
      "tapi juga soal mudah dipahami dan nyaman digunakan siapa pun.",
      "Perjalananku dimulai dari rasa penasaran: bagaimana sebuah halaman bisa muncul di layar? Sejak itu aku mulai belajar HTML, CSS, " +
      "JavaScript, lalu berlanjut ke Linux dan konfigurasi jaringan. Sekarang aku senang mengerjakan proyek kecil seperti landing page, " +
      "website profil, dan dokumentasi digital."
    ],
    badge: "Teknik Jaringan & Web Development",
    info: [
      { icon: "fa-solid fa-graduation-cap", label: "Pendidikan", value: "SMK — Teknik Jaringan Komputer & Telekomunikasi" },
      { icon: "fa-solid fa-location-dot",   label: "Domisili",   value: "Indonesia" },
      { icon: "fa-solid fa-laptop-code",    label: "Fokus",      value: "Web Development & Networking" },
      { icon: "fa-solid fa-circle-check",   label: "Status",     value: "Terbuka untuk proyek & PKL" }
    ],
    tags: ["HTML", "CSS", "JavaScript", "Linux", "MikroTik", "Figma", "Dokumentasi"]
  },

  /* 5) SKILLS (level 0-100) */
  skills: {
    tag: "Keahlian",
    tagIcon: "fa-solid fa-layer-group",
    title: "Yang aku bisa & terus kupelajari",
    subtitle: "Kombinasi kemampuan membuat tampilan web, mengelola jaringan, dan membuat desain yang enak dilihat.",
    note: "* Persentase adalah perkiraan tingkat kenyamananku saat ini, bukan nilai mutlak.",
    groups: [
      {
        title: "Web Development",
        icon: "fa-solid fa-code",
        description: "Membangun halaman web dari struktur hingga interaksi.",
        items: [
          { name: "HTML5",      icon: "fa-brands fa-html5",    level: 90 },
          { name: "CSS3",       icon: "fa-brands fa-css3-alt", level: 85 },
          { name: "JavaScript", icon: "fa-brands fa-js",       level: 78 },
          { name: "Responsive Design", icon: "fa-solid fa-mobile-screen", level: 82 }
        ]
      },
      {
        title: "Networking & Linux",
        icon: "fa-solid fa-network-wired",
        description: "Dasar jaringan komputer, server, dan sistem operasi.",
        items: [
          { name: "Dasar Jaringan (TCP/IP)", icon: "fa-solid fa-diagram-project", level: 82 },
          { name: "MikroTik / Routing",      icon: "fa-solid fa-router",          level: 75 },
          { name: "Linux (Debian/Ubuntu)",   icon: "fa-brands fa-linux",          level: 78 },
          { name: "Konfigurasi Server",      icon: "fa-solid fa-server",          level: 70 }
        ]
      },
      {
        title: "Design Tools",
        icon: "fa-solid fa-pen-nib",
        description: "Merancang tampilan dan materi visual pendukung.",
        items: [
          { name: "Figma",        icon: "fa-brands fa-figma",  level: 80 },
          { name: "Canva",        icon: "fa-solid fa-wand-magic-sparkles", level: 90 },
          { name: "UI/UX Dasar",  icon: "fa-solid fa-swatchbook", level: 72 },
          { name: "Editing Foto", icon: "fa-solid fa-image",    level: 68 }
        ]
      }
    ]
  },

  /* 6) EXPERIENCE (urutkan dari yang paling baru) */
  experience: {
    tag: "Pengalaman",
    tagIcon: "fa-solid fa-briefcase",
    title: "Perjalanan belajar & proyek",
    subtitle: "Langkah-langkah yang sudah kujalani — dari belajar dasar sampai mengerjakan proyek nyata.",
    items: [
      {
        year: "2026",
        title: "Freelance Web Development",
        place: "Proyek Mandiri",
        icon: "fa-solid fa-laptop-code",
        description:
          "Membuat website profil dan landing page untuk teman, komunitas sekolah, dan UMKM sekitar. " +
          "Mengerjakan desain, kode, sampai proses publikasi di GitHub Pages.",
        tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"]
      },
      {
        year: "2025",
        title: "Praktik Kerja Lapangan (PKL)",
        place: "Instansi / Dinas — Bidang IT",
        icon: "fa-solid fa-building",
        description:
          "Membantu pengelolaan jaringan kantor, perawatan komputer, konfigurasi router, serta dokumentasi teknis " +
          "dan input data. Belajar bekerja dalam tim dan mengikuti prosedur operasional.",
        tags: ["Networking", "Troubleshooting", "Dokumentasi"]
      },
      {
        year: "2025",
        title: "Anggota Divisi IT Ekstrakurikuler",
        place: "Sekolah",
        icon: "fa-solid fa-users",
        description:
          "Ikut mengurus kebutuhan teknis acara sekolah: sound system, jaringan internet sementara, " +
          "dan pembuatan materi publikasi digital.",
        tags: ["Teamwork", "Event Support"]
      },
      {
        year: "2026",
        title: "Mulai Belajar Web Development",
        place: "Belajar Mandiri & Kelas Online",
        icon: "fa-solid fa-book-open",
        description:
          "Menyelesaikan dasar HTML, CSS, dan JavaScript lewat kelas online dan latihan proyek kecil, " +
          "termasuk membuat portofolio pertama dan kalkulator sederhana.",
        tags: ["HTML", "CSS", "JavaScript"]
      }
    ]
  },

  /* 7) CERTIFICATES (klik kartu -> gambar diperbesar) */
  certificates: {
    tag: "Sertifikat",
    tagIcon: "fa-solid fa-award",
    title: "Sertifikat & pencapaian",
    subtitle: "Klik salah satu kartu untuk melihat gambar sertifikatnya lebih besar beserta detail penerbit.",
    items: [
      {
        title: "Belajar Dasar Pemrograman Web",
        issuer: "Dicoding Indonesia",
        year: "2025",
        image: "https://picsum.photos/seed/sertifikat-web/900/620",
        description:
          "Menyelesaikan kelas dasar pemrograman web: struktur HTML semantik, tata letak CSS responsif, " +
          "dan interaksi dasar dengan JavaScript.",
        tags: ["Web", "HTML", "CSS"]
      },
      {
        title: "Dasar Jaringan Komputer & MikroTik",
        issuer: "Lembaga Pelatihan Jaringan",
        year: "2025",
        image: "https://picsum.photos/seed/sertifikat-jaringan/900/620",
        description:
          "Pelatihan konfigurasi router, IP addressing, DHCP, dan routing dasar menggunakan perangkat MikroTik.",
        tags: ["Networking", "MikroTik"]
      },
      {
        title: "Finalis Lomba English Olympiade Pateron",
        issuer: "Kompetisi Antar Sekolah",
        year: "2026",
        image: "https://picsum.photos/seed/sertifikat-desain/900/620",
        description:
          "Merancang poster digital bertema literasi digital dan berhasil meraih juara kedua pada tingkat antar sekolah.",
        tags: ["Design", "Kompetisi"]
      }
    ]
  },

  /* 8) GALLERY
        "category" dipakai untuk tombol filter (otomatis dibuat).
        "size": "normal" | "wide" (2 kolom) | "tall" (2 baris) */
  gallery: {
    tag: "Galeri",
    tagIcon: "fa-solid fa-images",
    title: "Dokumentasi & karya",
    subtitle: "Beberapa dokumentasi kegiatan, tangkapan layar proyek, dan karya desain. Klik untuk memperbesar.",
    items: [
      {
        title: "Tampilan Website Portofolio",
        caption: "Proyek pribadi — desain dark glassmorphism dengan gradasi ungu biru.",
        category: "Web",
        size: "wide",
        image: "https://picsum.photos/seed/galeri-portofolio/1200/700"
      },
      {
        title: "Landing Page Produk",
        caption: "Halaman promosi sederhana, fokus pada tampilan mobile.",
        category: "Web",
        size: "normal",
        image: "https://picsum.photos/seed/galeri-landing/900/900"
      },
      {
        title: "Poster Literasi Digital",
        caption: "Karya lomba desain poster tingkat antar sekolah.",
        category: "Desain",
        size: "tall",
        image: "https://picsum.photos/seed/galeri-poster/800/1200"
      },
      {
        title: "Konfigurasi Jaringan Lab",
        caption: "Praktik konfigurasi router dan kabel jaringan di laboratorium sekolah.",
        category: "Kegiatan",
        size: "normal",
        image: "https://picsum.photos/seed/galeri-jaringan/900/900"
      },
      {
        title: "Dokumentasi PKL",
        caption: "Kegiatan praktik kerja lapangan di bidang IT.",
        category: "Kegiatan",
        size: "wide",
        image: "https://picsum.photos/seed/galeri-pkl/1200/700"
      },
      {
        title: "Eksplorasi UI Dashboard",
        caption: "Latihan merancang antarmuka dashboard di Figma.",
        category: "Desain",
        size: "normal",
        image: "https://picsum.photos/seed/galeri-ui/900/900"
      }
    ]
  },

  /* 9) CONTACT & MEDIA SOSIAL */
  contact: {
    tag: "Kontak",
    tagIcon: "fa-solid fa-envelope",
    title: "Ayo bekerja sama",
    subtitle: "Punya proyek, pertanyaan, atau tawaran PKL? Kirim pesan — aku akan balas secepatnya.",
    text:
      "Aku terbuka untuk proyek website, kolaborasi desain, maupun kesempatan belajar lewat PKL. " +
      "Cara paling cepat untuk menghubungiku adalah lewat email atau media sosial di bawah ini.",
    info: [
      { icon: "fa-solid fa-envelope", label: "Email", value: "elvirazaskia@example.com", href: "mailto:elvirazaskia@example.com" },
      { icon: "fa-solid fa-location-dot", label: "Lokasi", value: "Indonesia", href: "" },
      { icon: "fa-solid fa-circle-check", label: "Status", value: "Open to collaboration", href: "" }
    ],
    socials: [
      { label: "Email",    icon: "fa-solid fa-envelope",    url: "mailto:elvirazaskia@example.com" },
      { label: "GitHub",   icon: "fa-brands fa-github",     url: "https://github.com/usernamekamu" },
      { label: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "https://www.linkedin.com/in/usernamekamu" },
      { label: "Instagram", icon: "fa-brands fa-instagram", url: "https://www.instagram.com/usernamekamu" }
    ]
  },

  /* 10) FOOTER */
  footer: {
    text: "Dibuat dengan ♥ menggunakan HTML, CSS, dan JavaScript."
  }
};

// Supaya bisa dibaca oleh script.js
window.PORTFOLIO_DATA = PORTFOLIO_DATA;