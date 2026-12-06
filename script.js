/* =========================================================================
   script.js — Logika website portofolio
   Membaca PORTFOLIO_DATA dari config.js lalu menampilkannya ke HTML,
   plus: menu HP, smooth scroll, tema terang/gelap, filter galeri,
   bar skill animasi, modal/lightbox, dan validasi formulir kontak.
   ========================================================================= */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("config.js belum dimuat. Pastikan <script src=\"config.js\"></script> ada sebelum script.js.");
    return;
  }

  /* -------------------------------- Helpers -------------------------------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const escapeHtml = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  /** Avatar gradasi otomatis (dipakai kalau link foto masih kosong). */
  function avatarDataUri(name, size = 640) {
    const initials = String(name || "?")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 640 640">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6366f1"/>
          <stop offset="50%" stop-color="#8b5cf6"/>
          <stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>
      <rect width="640" height="640" fill="url(#g)"/>
      <circle cx="520" cy="120" r="190" fill="rgba(255,255,255,0.13)"/>
      <circle cx="100" cy="560" r="210" fill="rgba(255,255,255,0.09)"/>
      <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle"
            font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="230"
            font-weight="700" fill="rgba(255,255,255,0.94)">${escapeHtml(initials)}</text>
    </svg>`;

    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const resolveImage = (url, fallbackName) => {
    const value = (url || "").trim();
    return value || avatarDataUri(fallbackName || DATA.profile.name);
  };

  const profileName = DATA.profile.name;
  const sectionKeyOf = ["about", "skills", "experience", "certificates", "gallery", "contact"];

  /* --------------------------------- Theme --------------------------------- */
  const themeRoot = document.documentElement;
  const themeToggle = $("#themeToggle");
  const themeIcon = $("#themeIcon");
  const themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    themeRoot.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    if (themeIcon) themeIcon.className = isDark ? "fa-solid fa-moon" : "fa-solid fa-sun";
    if (themeToggle) themeToggle.setAttribute("aria-pressed", String(isDark));
    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#070713" : "#f2f2fb");
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("elvira-portfolio-theme"); } catch (error) { saved = null; }
    const fallback = DATA.site && DATA.site.defaultTheme === "light" ? "light" : "dark";
    applyTheme(saved === "light" || saved === "dark" ? saved : fallback);

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const next = themeRoot.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem("elvira-portfolio-theme", next); } catch (error) { /* diabaikan */ }
      });
    }
  }

  /* --------------------------------- Header -------------------------------- */
  function renderHeader() {
    document.title = `${profileName} | Portofolio`;

    const brandIcon = $("#brandIcon");
    const brandText = $("#brandText");
    if (brandIcon && DATA.site.brandIcon) brandIcon.className = DATA.site.brandIcon;
    if (brandText) brandText.textContent = DATA.profile.shortName || profileName;

    const navLinks = $("#navLinks");
    if (navLinks) {
      navLinks.innerHTML = (DATA.nav || []).map((item) => `
        <a class="nav-link" href="#${escapeHtml(item.id)}" data-section="${escapeHtml(item.id)}">
          <i class="${escapeHtml(item.icon || "fa-solid fa-circle")}" aria-hidden="true"></i>
          <span>${escapeHtml(item.label)}</span>
        </a>
      `).join("");
    }
  }

  /* ---------------------------------- Hero --------------------------------- */
  function renderHero() {
    const hero = DATA.hero || {};

    const greeting = $("#heroGreeting");
    if (greeting) greeting.textContent = hero.greeting || "Halo";

    const name = $("#heroName");
    if (name) name.textContent = profileName;

    const rolePrefix = $("#rolePrefix");
    if (rolePrefix) rolePrefix.textContent = hero.rolePrefix || "Seorang";

    const desc = $("#heroDesc");
    if (desc) desc.textContent = hero.description || "";

    const photo = $("#heroPhoto");
    if (photo) {
      photo.src = resolveImage(DATA.profile.photo);
      photo.alt = `Foto profil ${profileName}`;
    }

    const actions = $("#heroActions");
    if (actions) {
      actions.innerHTML = (hero.buttons || []).map((button) => `
        <a class="btn ${button.style === "ghost" ? "btn-ghost" : "btn-primary"}"
           href="${escapeHtml(button.href || "#")}">
          <i class="${escapeHtml(button.icon || "fa-solid fa-arrow-right")}" aria-hidden="true"></i>
          ${escapeHtml(button.label)}
        </a>
      `).join("");
    }

    const miniStats = $("#heroMiniStats");
    if (miniStats) {
      miniStats.innerHTML = (hero.miniStats || []).map((stat) => `
        <div>
          <strong>${escapeHtml(stat.value)}</strong>
          <span>${escapeHtml(stat.label)}</span>
        </div>
      `).join("");
    }

    const chips = $("#heroChips");
    if (chips) {
      chips.innerHTML = (hero.chips || []).map((chip) => `
        <span class="hero-chip">
          <i class="${escapeHtml(chip.icon || "fa-solid fa-star")}" aria-hidden="true"></i>
          ${escapeHtml(chip.label)}
        </span>
      `).join("");
    }

    startTypewriter(hero.roles || []);
  }

  /* Typewriter sederhana untuk teks role */
  function startTypewriter(roles) {
    const target = $("#typedRole");
    if (!target) return;

    if (!roles.length) { target.textContent = ""; return; }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) { target.textContent = roles[0]; return; }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIndex] || "";
      charIndex += deleting ? -1 : 1;
      target.textContent = current.slice(0, Math.max(charIndex, 0));

      let delay = deleting ? 45 : 95;

      if (!deleting && charIndex >= current.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && charIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 380;
      }

      window.setTimeout(tick, delay);
    }

    tick();
  }

  /* ----------------------------- Section headings --------------------------- */
  function renderSectionHeads() {
    sectionKeyOf.forEach((key) => {
      const head = $(`[data-head="${key}"]`);
      const config = DATA[key];
      if (!head || !config) return;

      head.innerHTML = `
        <span class="section-tag">
          <i class="${escapeHtml(config.tagIcon || "fa-solid fa-sparkles")}" aria-hidden="true"></i>
          ${escapeHtml(config.tag || "")}
        </span>
        <h2 class="section-title">${escapeHtml(config.title || "")}</h2>
        <p class="section-sub">${escapeHtml(config.subtitle || "")}</p>
      `;
    });
  }

  /* --------------------------------- About --------------------------------- */
  function renderAbout() {
    const about = DATA.about || {};

    const photo = $("#aboutPhoto");
    if (photo) {
      photo.src = resolveImage(DATA.profile.photo);
      photo.alt = `Foto ${profileName}`;
    }

    const badge = $("#aboutBadge");
    if (badge) badge.textContent = about.badge || "";

    const text = $("#aboutText");
    if (text) {
      text.innerHTML = (about.paragraphs || [])
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("");
    }

    const info = $("#aboutInfo");
    if (info) {
      info.innerHTML = (about.info || []).map((item) => `
        <li>
          <i class="${escapeHtml(item.icon || "fa-solid fa-circle")}" aria-hidden="true"></i>
          <div>
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </div>
        </li>
      `).join("");
    }

    const tags = $("#aboutTags");
    if (tags) {
      tags.innerHTML = (about.tags || [])
        .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`)
        .join("");
    }

    const cv = $("#cvLink");
    if (cv) {
      cv.href = (DATA.site && DATA.site.cvUrl) || "#";
      cv.setAttribute("download", (DATA.site && DATA.site.cvFileName) || "cv.pdf");
      if (!DATA.site || !DATA.site.cvUrl || DATA.site.cvUrl === "#") {
        cv.addEventListener("click", (event) => {
          event.preventDefault();
          alert("Link CV belum diisi. Buka config.js → site.cvUrl dan masukkan link file CV kamu.");
        });
      }
    }
  }

  /* --------------------------------- Skills -------------------------------- */
  function renderSkills() {
    const skills = DATA.skills || {};
    const grid = $("#skillsGrid");
    if (!grid) return;

    grid.innerHTML = (skills.groups || []).map((group) => `
      <article class="skill-card glass reveal">
        <div class="skill-card-head">
          <i class="${escapeHtml(group.icon || "fa-solid fa-code")}" aria-hidden="true"></i>
          <h3>${escapeHtml(group.title)}</h3>
        </div>
        <p>${escapeHtml(group.description || "")}</p>
        ${(group.items || []).map((skill) => {
          const level = Math.max(0, Math.min(100, Number(skill.level) || 0));
          return `
            <div class="skill-row">
              <div class="skill-label">
                <span>
                  <i class="${escapeHtml(skill.icon || "fa-solid fa-check")}" aria-hidden="true"></i>
                  ${escapeHtml(skill.name)}
                </span>
                <b>${level}%</b>
              </div>
              <div class="skill-bar">
                <span style="--level: ${level}%"></span>
              </div>
            </div>
          `;
        }).join("")}
      </article>
    `).join("");

    const note = $("#skillsNote");
    if (note) note.textContent = skills.note || "";
  }

  /* ------------------------------- Experience ------------------------------ */
  function renderExperience() {
    const timeline = $("#timeline");
    const experience = DATA.experience || {};
    if (!timeline) return;

    timeline.innerHTML = (experience.items || []).map((item) => `
      <div class="timeline-item reveal">
        <div class="timeline-dot">
          <i class="${escapeHtml(item.icon || "fa-solid fa-briefcase")}" aria-hidden="true"></i>
        </div>
        <article class="timeline-card glass">
          <div class="timeline-top">
            <span class="timeline-year">${escapeHtml(item.year)}</span>
            <span class="timeline-place">
              <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
              ${escapeHtml(item.place)}
            </span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          ${(item.tags && item.tags.length) ? `
            <div class="timeline-tags">
              ${item.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
            </div>
          ` : ""}
        </article>
      </div>
    `).join("");
  }

  /* ------------------------------ Certificates ----------------------------- */
  function renderCertificates() {
    const grid = $("#certGrid");
    const certificates = DATA.certificates || {};
    if (!grid) return;

    grid.innerHTML = (certificates.items || []).map((item, index) => `
      <button class="cert-card glass reveal" type="button"
              data-modal-type="cert" data-index="${index}"
              aria-label="Perbesar sertifikat ${escapeHtml(item.title)}">
        <div class="cert-thumb">
          <img src="${escapeHtml(resolveImage(item.image, profileName))}"
               alt="Sertifikat ${escapeHtml(item.title)}" loading="lazy">
          <span class="cert-zoom"><i class="fa-solid fa-expand" aria-hidden="true"></i></span>
        </div>
        <div class="cert-body">
          <span class="cert-year">${escapeHtml(item.year || "")}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>
            <i class="fa-solid fa-building-columns" aria-hidden="true"></i>
            ${escapeHtml(item.issuer || "")}
          </p>
        </div>
      </button>
    `).join("");
  }

  /* --------------------------------- Gallery ------------------------------- */
  function renderGallery() {
    const grid = $("#galleryGrid");
    const filterBar = $("#galleryFilter");
    const gallery = DATA.gallery || {};
    const items = gallery.items || [];
    if (!grid) return;

    grid.innerHTML = items.map((item, index) => {
      const sizeClass = item.size === "wide" ? "wide" : item.size === "tall" ? "tall" : "";
      return `
        <button class="gallery-item ${sizeClass} reveal" type="button"
                data-modal-type="gallery" data-index="${index}"
                data-category="${escapeHtml(item.category || "Lainnya")}"
                aria-label="Perbesar gambar ${escapeHtml(item.title)}">
          <img src="${escapeHtml(resolveImage(item.image, profileName))}"
               alt="${escapeHtml(item.title)}" loading="lazy">
          <span class="gallery-overlay">
            <span class="gallery-cat">${escapeHtml(item.category || "Lainnya")}</span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(item.caption || "")}</small>
          </span>
        </button>
      `;
    }).join("");

    if (!filterBar) return;

    const categories = ["Semua"].concat(
      Array.from(new Set(items.map((item) => item.category || "Lainnya")))
    );

    filterBar.innerHTML = categories.map((category, index) => `
      <button class="filter-btn ${index === 0 ? "active" : ""}" type="button"
              data-filter="${escapeHtml(category)}">
        ${escapeHtml(category)}
      </button>
    `).join("");

    filterBar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;

      const filter = button.dataset.filter;
      $$(".filter-btn", filterBar).forEach((btn) => btn.classList.toggle("active", btn === button));

      $$(".gallery-item", grid).forEach((card) => {
        const match = filter === "Semua" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  }

  /* --------------------------------- Contact ------------------------------- */
  function renderContact() {
    const contact = DATA.contact || {};

    const text = $("#contactText");
    if (text) text.textContent = contact.text || "";

    const list = $("#contactList");
    if (list) {
      list.innerHTML = (contact.info || []).map((item) => {
        const content = `
          <i class="${escapeHtml(item.icon || "fa-solid fa-circle")}" aria-hidden="true"></i>
          <div>
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </div>
        `;
        return item.href
          ? `<li><a href="${escapeHtml(item.href)}" style="display:flex;gap:.85rem;align-items:center;width:100%">${content}</a></li>`
          : `<li>${content}</li>`;
      }).join("");
    }

    const socials = contact.socials || [];
    const socialList = $("#socialList");
    if (socialList) {
      socialList.innerHTML = socials.map((social) => `
        <a class="social-btn" href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer">
          <i class="${escapeHtml(social.icon || "fa-solid fa-link")}" aria-hidden="true"></i>
          ${escapeHtml(social.label)}
        </a>
      `).join("");
    }

    const footerSocials = $("#footerSocials");
    if (footerSocials) {
      footerSocials.innerHTML = socials.map((social) => `
        <a href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer"
           aria-label="${escapeHtml(social.label)}" title="${escapeHtml(social.label)}">
          <i class="${escapeHtml(social.icon || "fa-solid fa-link")}" aria-hidden="true"></i>
        </a>
      `).join("");
    }

    const footerText = $("#footerText");
    if (footerText) {
      footerText.textContent = `© ${new Date().getFullYear()} ${DATA.profile.footerName || profileName}. ${DATA.footer ? DATA.footer.text : ""}`;
    }
  }

  /* ------------------------------ Form validation -------------------------- */
  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;

    const status = $("#formStatus");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    const fields = {
      name: { input: $("#name"), min: 2, message: "Nama minimal 2 karakter." },
      email: { input: $("#email"), message: "Masukkan alamat email yang valid." },
      subject: { input: $("#subject"), min: 0, message: "" },
      message: { input: $("#message"), min: 10, message: "Pesan minimal 10 karakter ya." }
    };

    function setError(key, message) {
      const field = fields[key];
      if (!field || !field.input) return;

      const wrapper = field.input.closest(".field");
      const errorEl = wrapper ? wrapper.querySelector(`[data-error-for="${key}"]`) : null;

      if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
    }

    Object.keys(fields).forEach((key) => {
      const input = fields[key].input;
      if (!input) return;
      input.addEventListener("input", () => setError(key, ""));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = fields.name.input ? fields.name.input.value.trim() : "";
      const email = fields.email.input ? fields.email.input.value.trim() : "";
      const subjectInput = fields.subject.input ? fields.subject.input.value.trim() : "";
      const message = fields.message.input ? fields.message.input.value.trim() : "";

      let valid = true;

      if (name.length < 2) { setError("name", "Nama minimal 2 karakter."); valid = false; }
      if (!emailPattern.test(email)) { setError("email", "Masukkan alamat email yang valid."); valid = false; }
      if (message.length < 10) { setError("message", "Pesan minimal 10 karakter ya."); valid = false; }

      if (!valid) {
        if (status) {
          status.textContent = "Periksa kembali bagian yang ditandai merah.";
          status.className = "form-status error";
        }
        const firstError = form.querySelector(".field.has-error input, .field.has-error textarea");
        if (firstError) firstError.focus();
        return;
      }

      const recipient = (DATA.contact && DATA.contact.info && (DATA.contact.info.find((item) => item.href && item.href.startsWith("mailto:")) || {}).value) || "";
      const emailAddress = recipient || "elvirazaskia@example.com";
      const mailSubject = subjectInput || `Pesan dari ${name} — Portofolio`;
      const mailBody = `${message}\n\n— ${name}\nEmail: ${email}`;

      if (status) {
        status.textContent = "Membuka aplikasi email kamu...";
        status.className = "form-status success";
      }

      window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

      window.setTimeout(() => {
        if (status) {
          status.textContent = "Terima kasih, " + name + "! Kalau aplikasi email tidak terbuka, hubungi aku lewat media sosial di samping.";
          status.className = "form-status success";
        }
        form.reset();
      }, 900);
    });
  }

  /* ---------------------------------- Modal -------------------------------- */
  function initModal() {
    const modal = $("#modal");
    const modalImage = $("#modalImage");
    const modalTag = $("#modalTag");
    const modalTitle = $("#modalTitle");
    const modalDesc = $("#modalDesc");
    const modalMeta = $("#modalMeta");
    const closeButton = $("#modalClose");
    if (!modal) return;

    let lastFocused = null;

    function openModal(payload) {
      modalImage.src = payload.image;
      modalImage.alt = payload.title;
      modalTag.textContent = payload.tag || "";
      modalTag.style.display = payload.tag ? "inline-block" : "none";
      modalTitle.textContent = payload.title;
      modalDesc.textContent = payload.description || "";
      modalMeta.innerHTML = (payload.meta || [])
        .filter(Boolean)
        .map((meta) => `<li>${escapeHtml(meta)}</li>`)
        .join("");

      lastFocused = document.activeElement;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      if (closeButton) closeButton.focus();
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-modal-type]");
      if (!trigger) return;

      const type = trigger.dataset.modalType;
      const index = Number(trigger.dataset.index);
      const source = type === "cert" ? DATA.certificates.items : DATA.gallery.items;
      const item = source && source[index];
      if (!item) return;

      if (type === "cert") {
        openModal({
          image: resolveImage(item.image, profileName),
          title: item.title,
          tag: "Sertifikat",
          description: item.description,
          meta: [item.issuer, item.year, ...(item.tags || [])]
        });
      } else {
        openModal({
          image: resolveImage(item.image, profileName),
          title: item.title,
          tag: item.category,
          description: item.caption,
          meta: [item.category]
        });
      }
    });

    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]") || event.target.closest("#modalClose")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  /* ------------------------------ Nav behaviour ---------------------------- */
  function initNavigation() {
    const navbar = $("#navbar");
    const navLinks = $("#navLinks");
    const menuToggle = $("#menuToggle");
    const menuIcon = $("#menuIcon");
    const backToTop = $("#backToTop");
    const links = $$(".nav-link");

    function closeMenu() {
      if (!navLinks) return;
      navLinks.classList.remove("open");
      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
      }
      if (menuIcon) menuIcon.className = "fa-solid fa-bars";
    }

    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
        if (menuIcon) menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
      });
    }

    links.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (event) => {
      if (!navLinks || !navLinks.classList.contains("open")) return;
      if (event.target.closest("#navLinks") || event.target.closest("#menuToggle")) return;
      closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });

    window.addEventListener("scroll", () => {
      const scrolled = window.scrollY > 18;
      if (navbar) navbar.classList.toggle("scrolled", scrolled);
      if (backToTop) backToTop.classList.toggle("show", window.scrollY > 420);
    }, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        closeMenu();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* Sorot menu sesuai bagian yang sedang dibaca */
    const sections = $$("main section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const activeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          links.forEach((link) => link.classList.toggle("active", link.dataset.section === id));
        });
      }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

      sections.forEach((section) => activeObserver.observe(section));
    }
  }

  /* ------------------------------ Scroll reveal ---------------------------- */
  function initReveal() {
    const elements = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .14, rootMargin: "0px 0px -60px 0px" });

    elements.forEach((element) => observer.observe(element));
  }

  /* --------------------------------- Init ---------------------------------- */
  function init() {
    initTheme();
    renderHeader();
    renderHero();
    renderSectionHeads();
    renderAbout();
    renderSkills();
    renderExperience();
    renderCertificates();
    renderGallery();
    renderContact();
    initContactForm();
    initModal();
    initNavigation();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();