document.addEventListener("DOMContentLoaded", () => {
  // Pembuat gambar placeholder SVG lokal
  const pic = (label, bg = "#470f6e", fg = "#f4e5ff", w = 480, h = 300) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="sans-serif" font-weight="bold" font-size="22">${label}</text></svg>`)}`;

  // Hanya isi placeholder jika foto asli di index.html belum diisi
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
      pr_t: "Proyek", pr_s: "Geser ke samping untuk melihat 5 karya proyek, klik untuk detail.", det: "Detail →",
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
      pr_t: "Project", pr_s: "Swipe sideways to view 5 projects, click any card for details.", det: "Details →",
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
  // 1. 5 FOTO PROYEK (COCOK DENGAN FILE DI REPOSITORI GITHUB)
  // =========================================================================
  const projects = [
    { img: "171.jpg", tid: "Kalkulator Sederhana (6 Operasi Aritmatika)", ten: "Simple Calculator (6 Arithmetic Operations)", did: "Program kalkulator sederhana yang memiliki pilihan 6 operasi aritmatika untuk melakukan perhitungan matematika secara cepat dan akurat.", den: "A simple calculator program featuring 6 arithmetic operation options for fast and accurate mathematical calculations." },
    { img: "project2.jpeg", tid: "Sistem Kasir Sederhana", ten: "Simple Cashier System", did: "Aplikasi kasir sederhana untuk mencatat transaksi pembelian, menghitung total harga barang, serta mempermudah proses pembayaran.", den: "A simple cashier application to record purchase transactions, calculate total item prices, and streamline the checkout process." },
    { img: "project3.jpeg", tid: "Logo Bara Api", ten: "Bara Api Logo Design", did: "Desain logo bertema bara api yang dibuat secara kreatif menggunakan perangkat lunak desain grafis untuk identitas visual brand.", den: "A flame-themed logo design creatively crafted using graphic design software for brand visual identity." },
    { img: "project4.jpeg", tid: "Sistem Perpustakaan Sederhana", ten: "Simple Library System", did: "Program pengelolaan data perpustakaan sederhana untuk mendata koleksi buku serta mencatat peminjaman dan pengembalian.", den: "A simple library management program for cataloguing book collections and recording borrowing and return transactions." },
    { img: "project 1.jpeg", tid: "Poster Standing Pouch Produk Keripik Tempe", ten: "Tempeh Chips Standing Pouch Poster", did: "Desain poster promosi dan kemasan standing pouch untuk produk keripik tempe dengan tampilan visual yang menarik dan informatif.", den: "Promotional poster and standing pouch packaging design for tempeh chips products with an attractive and informative visual layout." }
  ];

  // =========================================================================
  // 2. 4 FOTO SERTIFIKAT (COCOK DENGAN FILE DI REPOSITORI GITHUB)
  // =========================================================================
  const certs = [
    { img: "sertif1.jpg", tid: "Sertifikat Introduction to HTML", ten: "Introduction to HTML Certificate", did: "Sertifikat kelulusan kursus online dari Sololearn mengenai dasar-dasar penyusunan struktur halaman web menggunakan HTML.", den: "Online course completion certificate from Sololearn covering the fundamentals of structuring web pages using HTML." },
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
          <div><img src="${p.img}" alt="${p.tid}"/><h3>${lang === "id" ? p.tid : p.ten}</h3><p>${lang === "id" ? p.did : p.den}</p></div>
          <button type="button" class="det-btn">${dict[lang].det}</button>
        </div>`).join("");
      document.querySelectorAll(".proj-card").forEach(el => el.onclick = () => {
        const p = projects[el.dataset.i];
        openModal(`<img src="${p.img}"/>`, lang === "id" ? p.tid : p.ten, lang === "id" ? p.did : p.den);
      });
    }
    if (cList) {
      cList.innerHTML = certs.map((c, i) => `
        <div class="cert-card" data-i="${i}">
          <img src="${c.img}" alt="${c.tid}"/><h3>${lang === "id" ? c.tid : c.ten}</h3><p>${lang === "id" ? c.did : c.den}</p>
        </div>`).join("");
      document.querySelectorAll(".cert-card").forEach(el => el.onclick = () => {
        const c = certs[el.dataset.i];
        openModal(`<img src="${c.img}"/>`, lang === "id" ? c.tid : c.ten, lang === "id" ? c.did : c.den);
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
  if (fp1) fp1.innerHTML = projects.map(p => `<img src="${p.img}" class="f-photo" alt="${p.tid}"/>`).join("");
  if (fp2) fp2.innerHTML = certs.map(c => `<img src="${c.img}" class="f-photo" alt="${c.tid}"/>`).join("");

  document.querySelectorAll(".folder").forEach(f => {
    f.onclick = (e) => {
      if (e.target.classList.contains("f-photo") && f.classList.contains("open")) {
        e.stopPropagation();
        const was = e.target.classList.contains("pop");
        f.querySelectorAll(".f-photo").forEach(p => p.classList.remove("pop"));
        if (!was) e.target.classList.add("pop");
        return;
      }
      f.classList.toggle("open");
      if (!f.classList.contains("open")) f.querySelectorAll(".f-photo").forEach(p => p.classList.remove("pop"));
    };
  });

  function syncUI() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (dict[lang][k]) el.textContent = dict[lang][k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      const k = el.dataset.i18nPh;
      if (dict[lang][k]) el.placeholder = dict[lang][k];
    });
    const lBtn = document.getElementById("langBtn");
    const tBtn = document.getElementById("themeBtn");
    if (lBtn) lBtn.textContent = lang === "id" ? "🌐 ID" : "🌐 EN";
    if (tBtn) {
      tBtn.textContent = dark
        ? (lang === "id" ? "☀️ Terang" : "☀️ Light")
        : (lang === "id" ? "🌙 Gelap" : "🌙 Dark");
    }
    buildCards();
  }

  const langBtn = document.getElementById("langBtn");
  const themeBtn = document.getElementById("themeBtn");
  const menuBtn = document.getElementById("menuBtn");

  if (langBtn) {
    langBtn.addEventListener("click", (e) => {
      e.preventDefault();
      lang = lang === "id" ? "en" : "id";
      syncUI();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      dark = !dark;
      document.body.classList.toggle("dark-mode", dark);
      syncUI();
    });
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      document.getElementById("navList").classList.toggle("show");
    });
  }

  // Komentar
  const initCom = [
    { n: "Zahra", t: "Desainnya keren dan warnanya aesthetic!", d: "22 Nov 2026", a: "" },
    { n: "Rizky", t: "Animasi folder sama tech skills-nya mantap!", d: "22 Nov 2026", a: "" }
  ];
  function renderCom() {
    const feed = document.getElementById("cFeed");
    const count = document.getElementById("cCount");
    if (!feed || !count) return;
    const list = JSON.parse(localStorage.getItem("pf_com") || "null") || initCom;
    count.textContent = list.length;
    feed.innerHTML = list.map(c => `
      <div class="c-row">
        ${c.a ? `<img src="${c.a}" class="ava"/>` : `<div class="ava">${c.n[0].toUpperCase()}</div>`}
        <div style="flex:1"><div class="c-meta"><strong>${c.n}</strong><span>${c.d}</span></div><p style="font-size:0.84rem">${c.t}</p></div>
      </div>`).join("");
  }

  const comForm = document.getElementById("comForm");
  if (comForm) {
    comForm.onsubmit = (e) => {
      e.preventDefault();
      const n = document.getElementById("cAuthor").value.trim();
      const t = document.getElementById("cBody").value.trim();
      const f = document.getElementById("cFile").files[0];
      const save = (a) => {
        const list = JSON.parse(localStorage.getItem("pf_com") || "null") || [...initCom];
        list.unshift({ n, t, d: "22 Nov 2026", a });
        localStorage.setItem("pf_com", JSON.stringify(list));
        renderCom(); e.target.reset();
      };
      if (f) { const r = new FileReader(); r.onload = () => save(r.result); r.readAsDataURL(f); }
      else save("");
    };
  }

  const msgForm = document.getElementById("msgForm");
  if (msgForm) {
    msgForm.onsubmit = (e) => {
      e.preventDefault();
      alert(lang === "id" ? "Pesan berhasil dikirim!" : "Message sent successfully!");
      e.target.reset();
    };
  }

  buildSkills();
  syncUI();
  renderCom();
});
