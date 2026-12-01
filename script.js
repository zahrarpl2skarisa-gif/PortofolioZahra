document.addEventListener("DOMContentLoaded", () => {
  // Pembuat gambar placeholder SVG lokal (termasuk ilustrasi Vending Machine & Sertifikat CSS)
  const pic = (label, bg = "#470f6e", fg = "#f4e5ff", w = 480, h = 300) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="sans-serif" font-weight="bold" font-size="22">${label}</text></svg>`)}`;

  const vendingSvg = `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
      <defs>
        <linearGradient id="bgV" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3b0764"/>
          <stop offset="100%" stop-color="#6b21a8"/>
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#bgV)"/>
      <rect x="155" y="25" width="170" height="250" rx="14" fill="#1e1b4b" stroke="#c084fc" stroke-width="3"/>
      <rect x="170" y="42" width="102" height="150" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <rect x="180" y="54" width="22" height="32" rx="4" fill="#f43f5e"/>
      <rect x="210" y="54" width="22" height="32" rx="4" fill="#f59e0b"/>
      <rect x="240" y="54" width="22" height="32" rx="4" fill="#10b981"/>
      <rect x="180" y="102" width="22" height="32" rx="4" fill="#3b82f6"/>
      <rect x="210" y="102" width="22" height="32" rx="4" fill="#a855f7"/>
      <rect x="240" y="102" width="22" height="32" rx="4" fill="#ec4899"/>
      <rect x="180" y="150" width="22" height="32" rx="4" fill="#14b8a6"/>
      <rect x="210" y="150" width="22" height="32" rx="4" fill="#eab308"/>
      <rect x="240" y="150" width="22" height="32" rx="4" fill="#6366f1"/>
      <rect x="282" y="48" width="32" height="24" rx="4" fill="#22c55e"/>
      <rect x="282" y="82" width="32" height="46" rx="4" fill="#334155"/>
      <rect x="170" y="208" width="144" height="36" rx="6" fill="#090d16" stroke="#64748b" stroke-width="2"/>
      <text x="240" y="266" text-anchor="middle" fill="#e9d5ff" font-family="sans-serif" font-weight="bold" font-size="12">VENDING MACHINE</text>
    </svg>
  `)}`;

  const certCssSvg = `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
      <rect width="480" height="300" fill="#f8fafc"/>
      <rect x="14" y="14" width="452" height="272" rx="12" fill="#ffffff" stroke="#264de4" stroke-width="4"/>
      <rect x="24" y="24" width="432" height="252" rx="8" fill="none" stroke="#93c5fd" stroke-width="1.5"/>
      <circle cx="240" cy="70" r="26" fill="#264de4"/>
      <text x="240" y="76" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="16">CSS</text>
      <text x="240" y="122" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-weight="700" font-size="12" letter-spacing="2">SOLOLEARN CERTIFICATE</text>
      <text x="240" y="155" text-anchor="middle" fill="#1e293b" font-family="sans-serif" font-weight="800" font-size="22">Introduction to CSS</text>
      <text x="240" y="188" text-anchor="middle" fill="#470f6e" font-family="sans-serif" font-weight="700" font-size="16">Azza Azzahra</text>
      <line x1="150" y1="225" x2="330" y2="225" stroke="#cbd5e1" stroke-width="2"/>
      <text x="240" y="245" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="11">Verified Completion</text>
    </svg>
  `)}`;

  const setIfEmpty = (id, url) => {
    const el = document.getElementById(id);
    if (el && !el.getAttribute("src")) el.src = url;
  };

  setIfEmpty("heroImg", pic("Foto Hero (PNG)", "#7e22ce", "#ffffff", 320, 380));
  setIfEmpty("aboutImg", pic("Foto About Me", "#582582", "#ffffff", 320, 360));

  const dict = {
    id: {
      n_home: "Beranda", n_about: "Tentang Saya", n_skills: "Keahlian", n_folder: "Proyek & Sertifikat",
      n_proj: "Proyek", n_cert: "Sertifikat", n_cont: "Kontak", hero_w: "PORTOFOLIO",
      s1: "Pengembangan Web", s2: "Desain UI/UX & Grafis", s3: "Konten Kreatif & Digital",
      b1: "Peminat Teknologi", b2: "Konten Kreatif & Digital", hi: "Halo perkenalkan!",
      dl_cv: "📄 Download CV",
      bio: "Halo! Saya Azza Azzahra, Siswa dengan ketertarikan tinggi pada teknologi, desain, dan kreativitas. Terbiasa menggabungkan logika pemrograman dengan estetika visual untuk menciptakan website dan konten digital yang rapi, fungsional, serta mudah digunakan.",
      conn: "MARI TERHUBUNG !!", c_mail: "Surel / Gmail",
      sk_t: "Keahlian Teknologi.", sk_s: "Bahasa pemrograman dan aplikasi yang saya gunakan. Tekan salah satu untuk melihat penjelasan.",
      fd_t: "Proyek & Sertifikat Saya", fd_s: "Klik folder untuk mengeluarkan isi foto, lalu klik fotonya agar keluar sedikit.",
      f_p: "Proyek", f_c: "Sertifikat",
      pr_t: "Proyek", pr_s: "Geser ke samping untuk melihat 6 karya proyek, klik untuk detail.", det: "Detail →",
      ce_t: "Sertifikat", ce_s: "Geser ke kiri untuk melihat foto sertifikat berikutnya dari kanan.",
      ct_t: "Hubungi Saya", fm_t: "Hubungi", fm_s: "Ada yang mau didiskusikan? Langsung kirim pesan aja ya!",
      ph_n: "Nama Anda", ph_e: "Email Anda", ph_m: "Pesan Anda", b_msg: "✈️ Kirim Pesan",
      find_t: "Temukan Saya", s_conn: "Mari Terhubung",
      wc_t: "🗨️ Tulis Komentar", l_n: "Nama", ph_cn: "Masukkan nama kamu...",
      l_c: "Komentar", ph_cc: "Tulis komentar kamu di sini...", l_a: "Foto Profil (Opsional)",
      b_com: "✈️ Kirim Komentar", cl_t: "Komentar",
      ft_t: "Membangun karya web dan desain kreatif dengan penuh dedikasi.",
      ft_r: "© 2026 Azza Azzahra. Hak cipta dilindungi."
    },
    en: {
      n_home: "Home", n_about: "About Me", n_skills: "Skills", n_folder: "My Project & Certified",
      n_proj: "Project", n_cert: "Certified", n_cont: "Contact", hero_w: "PORTFOLIO",
      s1: "Web Development", s2: "UI/UX & Graphic Design", s3: "Creative & Digital Content",
      b1: "Tech Enthusiast", b2: "Creative & Digital Content", hi: "Hello, let me introduce myself!",
      dl_cv: "📄 Download CV",
      bio: "Hello! I'm Azza Azzahra, A student with a strong passion for technology, design, and creativity. I love blending programming logic with visual aesthetics to craft clean, functional, and user-friendly websites and digital content.",
      conn: "LET'S CONNECT !!", c_mail: "Email / Gmail",
      sk_t: "Tech Skills.", sk_s: "Programming languages and tools I use. Click any item to see its explanation.",
      fd_t: "My Project & Certified", fd_s: "Click a folder to fan out photos, then click any photo to pop it slightly forward.",
      f_p: "Projects", f_c: "Certified",
      pr_t: "Project", pr_s: "Swipe sideways to view 6 projects, click any card for details.", det: "Details →",
      ce_t: "Certified", ce_s: "Swipe left to reveal the next certificates sliding in from the right.",
      ct_t: "Contact Me", fm_t: "Get in Touch", fm_s: "Have something to discuss? Feel free to send a message!",
      ph_n: "Your Name", ph_e: "Your Email", ph_m: "Your Message", b_msg: "✈️ Send Message",
      find_t: "Find Me", s_conn: "Let's Connect",
      wc_t: "🗨️ Write a Comment", l_n: "Name", ph_cn: "Enter your name...",
      l_c: "Comment", ph_cc: "Write your comment here...", l_a: "Profile Photo (Optional)",
      b_com: "✈️ Post Comment", cl_t: "Comments",
      ft_t: "Crafting web experiences and creative designs with dedication.",
      ft_r: "© 2026 Azza Azzahra. All rights reserved."
    }
  };

  const topSkills = [
    { n: "Python", svg: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#3776AB"/><text x="50%" y="56%" text-anchor="middle" fill="#FFD43B" font-weight="800" font-size="16">Py</text></svg>`, id: "Bahasa pemrograman untuk logika aplikasi, simulasi interaktif, dan pengolahan data.", en: "Programming language for app logic, interactive simulations, and data processing." },
    { n: "HTML", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#E44D26"/><text x="50%" y="56%" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">HTML</text></svg>`, id: "Bahasa markup untuk menyusun struktur halaman website yang semantik dan responsif.", en: "Markup language for structuring semantic and responsive website pages." },
    { n: "CSS", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#264DE4"/><text x="50%" y="56%" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">CSS</text></svg>`, id: "Bahasa styling untuk mengatur tata letak, warna, animasi, dan tampilan responsif website.", en: "Styling language for layouts, colors, animations, and responsive web design." },
    { n: "JavaScript", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#F7DF1E"/><text x="50%" y="56%" text-anchor="middle" fill="#111" font-weight="800" font-size="16">JS</text></svg>`, id: "Bahasa pemrograman web untuk animasi, interaksi dinamis, dan logika antarmuka.", en: "Web programming language for animations, dynamic interactions, and UI logic." },
    { n: "Java", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#0074BD"/><text x="50%" y="56%" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">Java</text></svg>`, id: "Bahasa pemrograman berorientasi objek untuk membangun program aplikasi terstruktur.", en: "Object-oriented programming language for building structured applications." }
  ];

  const botSkills = [
    { n: "Adobe Illustrator", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#330000"/><text x="50%" y="57%" text-anchor="middle" fill="#FF9A00" font-weight="800" font-size="17">Ai</text></svg>`, id: "Aplikasi desain vektor untuk membuat logo, ikon kustom, ilustrasi, dan poster.", en: "Vector design software for logos, custom icons, illustrations, and posters." },
    { n: "Adobe Photoshop", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#001E36"/><text x="50%" y="57%" text-anchor="middle" fill="#31A8FF" font-weight="800" font-size="17">Ps</text></svg>`, id: "Aplikasi pengolah gambar untuk retouching foto, komposisi visual, dan aset grafis.", en: "Image editing software for photo retouching, visual compositing, and graphics." },
    { n: "Microsoft Word", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#2B579A"/><text x="50%" y="57%" text-anchor="middle" fill="#fff" font-weight="800" font-size="17">W</text></svg>`, id: "Aplikasi pengolah dokumen untuk penyusunan laporan proyek, proposal, dan karya tulis.", en: "Word processor for drafting project reports, proposals, and formatted documents." },
    { n: "GitHub", svg: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#24292E"/><text x="50%" y="56%" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">GH</text></svg>`, id: "Platform version control untuk menyimpan repositori kode dan publikasi GitHub Pages.", en: "Version control platform for code repositories and GitHub Pages deployment." },
    { n: "Microsoft Excel", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#217346"/><text x="50%" y="57%" text-anchor="middle" fill="#fff" font-weight="800" font-size="17">X</text></svg>`, id: "Aplikasi spreadsheet untuk pengolahan data tabel, rumus otomatis, dan grafik.", en: "Spreadsheet software for data tables, automated formulas, and charts." },
    { n: "VS Code", svg: `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#007ACC"/><text x="50%" y="56%" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">VS</text></svg>`, id: "Code editor utama untuk menulis dan mengelola kode HTML, CSS, JS, Python, dan Java.", en: "Primary code editor for writing and managing HTML, CSS, JS, Python, and Java." }
  ];

  // =========================================================================
  // 1. 6 FOTO PROYEK (TERMASUK VENDING MACHINE)
  // =========================================================================
  const projects = [
    { img: "171.jpg", tid: "Kalkulator Sederhana (6 Operasi Aritmatika)", ten: "Simple Calculator (6 Arithmetic Operations)", did: "Program kalkulator sederhana yang memiliki pilihan 6 operasi aritmatika untuk melakukan perhitungan matematika secara cepat dan akurat.", den: "A simple calculator program featuring 6 arithmetic operation options for fast and accurate mathematical calculations." },
    { img: "project2.jpeg", tid: "Sistem Kasir Sederhana", ten: "Simple Cashier System", did: "Aplikasi kasir sederhana untuk mencatat transaksi pembelian, menghitung total harga barang, serta mempermudah proses pembayaran.", den: "A simple cashier application to record purchase transactions, calculate total item prices, and streamline the checkout process." },
    { img: "project3.jpeg", tid: "Logo Bara Api", ten: "Bara Api Logo Design", did: "Desain logo bertema bara api yang dibuat secara kreatif menggunakan perangkat lunak desain grafis untuk identitas visual brand.", den: "A flame-themed logo design creatively crafted using graphic design software for brand visual identity." },
    { img: "project4.jpeg", tid: "Sistem Perpustakaan Sederhana", ten: "Simple Library System", did: "Program pengelolaan data perpustakaan sederhana untuk mendata koleksi buku serta mencatat peminjaman dan pengembalian.", den: "A simple library management program for cataloguing book collections and recording borrowing and return transactions." },
    { img: "project 1.jpeg", tid: "Poster Standing Pouch Produk Keripik Tempe", ten: "Tempeh Chips Standing Pouch Poster", did: "Desain poster promosi dan kemasan standing pouch untuk produk keripik tempe dengan tampilan visual yang menarik dan informatif.", den: "Promotional poster and standing pouch packaging design for tempeh chips products with an attractive and informative visual layout." },
    { img: "WA_1796111650048.jpeg", fallback: vendingSvg, tid: "Simulasi Vending Machine", ten: "Vending Machine Simulation", did: "Program simulasi mesin penjual otomatis (vending machine) interaktif untuk memilih produk minuman/makanan, mengecek stok, serta menghitung kembalian uang secara otomatis.", den: "An interactive vending machine simulation program to select snacks/drinks, check item availability, and automatically calculate change." }
  ];

  // =========================================================================
  // 2. 5 FOTO SERTIFIKAT (TERMASUK INTRODUCTION TO CSS - SOLOLEARN)
  // =========================================================================
  const certs = [
    { img: "sertif1.jpg", tid: "Sertifikat Introduction to HTML", ten: "Introduction to HTML Certificate", did: "Sertifikat kelulusan kursus online dari Sololearn mengenai dasar-dasar penyusunan struktur halaman web menggunakan HTML.", den: "Online course completion certificate from Sololearn covering the fundamentals of structuring web pages using HTML." },
    { img: "Introduction to CSS_certificate (1).jpg", fallback: certCssSvg, tid: "Sertifikat Introduction to CSS", ten: "Introduction to CSS Certificate", did: "Sertifikat kelulusan kursus online dari Sololearn mengenai pengaturan gaya tampilan, tata letak, warna, dan responsivitas halaman web menggunakan CSS.", den: "Online course completion certificate from Sololearn covering styling, layouts, colors, and responsive web design using CSS." },
    { img: "sertif2.jpg", tid: "Sertifikat Introduction to Python", ten: "Introduction to Python Certificate", did: "Sertifikat kelulusan kursus online dari Sololearn mengenai dasar-dasar logika dan pemrograman menggunakan bahasa Python.", den: "Online course completion certificate from Sololearn covering programming fundamentals and logic using Python." },
    { img: "sertif3.jpg", tid: "Sertifikat Introduction to Java", ten: "Introduction to Java Certificate", did: "Sertifikat kelulusan kursus online dari Sololearn mengenai konsep dasar pemrograman menggunakan bahasa Java.", den: "Online course completion certificate from Sololearn covering foundational programming concepts using Java." },
    { img: "sertif4.jpg", tid: "Sertifikat Introduction to JavaScript", ten: "Introduction to JavaScript Certificate", did: "Sertifikat kelulusan kursus online dari Sololearn mengenai dasar-dasar pemrograman web interaktif menggunakan JavaScript.", den: "Online course completion certificate from Sololearn covering interactive web programming basics using JavaScript." }
  ];

  let lang = "id";
  let dark = false;

  function openModal(media, title, desc) {
    const m = document.getElementById("modal");
    if (!m) return;
    document.getElementById("mMedia").innerHTML = media;
    document.getElementById("mTitle").textContent = title;
    document.getElementById("mDesc").textContent = desc;
    m.classList.add("open");
  }

  const xBtn = document.getElementById("xBtn");
  const modal = document.getElementById("modal");
  if (xBtn && modal) {
    xBtn.onclick = () => modal.classList.remove("open");
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("open"); };
  }

  function buildSkills() {
    const rTop = document.getElementById("rowTop");
    const rBot = document.getElementById("rowBot");
    if (!rTop || !rBot) return;
    const mk = (arr) => [...arr, ...arr, ...arr].map(s => `<button type="button" class="skill-btn" data-n="${s.n}">${s.svg}<span>${s.n}</span></button>`).join("");
    rTop.innerHTML = mk(topSkills);
    rBot.innerHTML = mk(botSkills);
    document.querySelectorAll(".skill-btn").forEach(b => {
      b.onclick = () => {
        const s = [...topSkills, ...botSkills].find(x => x.n === b.dataset.n);
        if (s) openModal(s.svg, s.n, lang === "id" ? s.id : s.en);
      };
    });
  }

  function buildCards() {
    const pList = document.getElementById("projList");
    const cList = document.getElementById("certList");
    if (pList) {
      pList.innerHTML = projects.map((p, i) => `
        <div class="proj-card" data-i="${i}">
          <div><img src="${p.img}" ${p.fallback ? `onerror="this.onerror=null;this.src='${p.fallback}'"` : ""} alt="${p.tid}"/><h3>${lang === "id" ? p.tid : p.ten}</h3><p>${lang === "id" ? p.did : p.den}</p></div>
          <button type="button" class="det-btn">${dict[lang].det}</button>
        </div>`).join("");
      document.querySelectorAll(".proj-card").forEach(el => el.onclick = () => {
        const p = projects[el.dataset.i];
        openModal(`<img src="${p.img}" ${p.fallback ? `onerror="this.onerror=null;this.src='${p.fallback}'"` : ""}/>`, lang === "id" ? p.tid : p.ten, lang === "id" ? p.did : p.den);
      });
    }
    if (cList) {
      cList.innerHTML = certs.map((c, i) => `
        <div class="cert-card" data-i="${i}">
          <img src="${c.img}" ${c.fallback ? `onerror="this.onerror=null;this.src='${c.fallback}'"` : ""} alt="${c.tid}"/><h3>${lang === "id" ? c.tid : c.ten}</h3><p>${lang === "id" ? c.did : c.den}</p>
        </div>`).join("");
      document.querySelectorAll(".cert-card").forEach(el => el.onclick = () => {
        const c = certs[el.dataset.i];
        openModal(`<img src="${c.img}" ${c.fallback ? `onerror="this.onerror=null;this.src='${c.fallback}'"` : ""}/>`, lang === "id" ? c.tid : c.ten, lang === "id" ? c.did : c.den);
      });
    }
  }

  window.slide = (id, px) => {
    const el = document.getElementById(id);
    if (el) el.scrollBy({ left: px, behavior: "smooth" });
  };

  // Mengisi isi Folder Proyek & Sertifikat secara otomatis dari daftar projects & certs di atas
  const fp1 = document.getElementById("fp1");
  const fp2 = document.getElementById("fp2");
  if (fp1) fp1.innerHTML = projects.map(p => `<img src="${p.img}" ${p.fallback ? `onerror="this.onerror=null;this.src='${p.f
