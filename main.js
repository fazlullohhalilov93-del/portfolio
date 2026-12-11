/**
 * Main interactions: typing animation, spotlight cards, scroll reveals,
 * project filtering, case study modal, copy email, and contact form.
 */
(function () {
  // 1. Typing Animation
  const typingEl = document.getElementById("typing-text");
  const roles = [
    "Frontend Developer",
    "Web Designer",
    "Creative Developer",
    "Future Software Engineer"
  ];

  if (typingEl) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function typeLoop() {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(typeLoop, 380);
          return;
        }
        setTimeout(typeLoop, 42);
      } else {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1900);
          return;
        }
        setTimeout(typeLoop, 72);
      }
    }

    setTimeout(typeLoop, 1500);
  }

  // 2. Navbar Scroll & Mobile Menu
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  window.addEventListener("scroll", () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.setAttribute("aria-hidden", "true");
      });
    });
  }

  // 3. Spotlight Card Cursor Glow
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 4. Intersection Observer for Scroll Reveals
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // 5. Project Filter Tabs
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 6. Project Case Study Modal
  const PROJECT_DATA = {
    scentoria: {
      category: "E-COMMERCE // FRAGRANCE",
      title: "SCENTORIA",
      url: "https://idkhj.netlify.app/",
      desc: "Luxury perfume & fragrance brand storefront ('Your scent. Your story.') crafted with refined editorial typography, atmospheric visuals, and responsive product presentation.",
      highlights: [
        "• Elegant fragrance brand identity and hero storytelling",
        "• Clean product showcase cards with smooth hover transitions",
        "• Deployed live on Netlify (idkhj.netlify.app)"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Netlify"]
    },
    uzum: {
      category: "E-COMMERCE // MARKETPLACE",
      title: "Uzum Market",
      url: "https://uzummarket01.netlify.app/",
      desc: "Modern e-commerce marketplace interface inspired by Uzum Market, featuring promotional banners, electronics & gadget discounts, and structured product grids.",
      highlights: [
        "• Multi-section marketplace layout with category navigation",
        "• Promotional hero banners and discounted product cards",
        "• Deployed live on Netlify (uzummarket01.netlify.app)"
      ],
      tags: ["HTML5", "CSS Grid", "JavaScript", "Netlify"]
    },
    pharmacy: {
      category: "WEB PLATFORM // HEALTHCARE",
      title: "MedNova Pharmacy",
      url: "https://aptekart.netlify.app/",
      desc: "Modern pharmacy network website in Tashkent ('Health begins with care'), built to deliver clear medical product info and trustworthy healthcare UX.",
      highlights: [
        "• Clean, accessible healthcare interface and typography",
        "• Structured service blocks and pharmacy highlights",
        "• Deployed live on Netlify (aptekart.netlify.app)"
      ],
      tags: ["HTML5", "CSS3", "Responsive UI", "Netlify"]
    },
    clinic: {
      category: "WEB PLATFORM // CLINIC",
      title: "MedNova International Medical Center",
      url: "https://qwertzxcvb.netlify.app/",
      desc: "Multi-specialty international medical clinic platform in Tashkent ('Your health is our main value'), presenting medical departments and patient services.",
      highlights: [
        "• Professional medical center layout with clear hierarchy",
        "• Department & specialist presentation sections",
        "• Deployed live on Netlify (qwertzxcvb.netlify.app)"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Netlify"]
    },
    jingalak: {
      category: "WEB PLATFORM // EDUCATION",
      title: "Jingalak IT School",
      url: "https://andijanit.netlify.app/",
      desc: "IT academy and student admissions landing page ('Learn the profession of the future today'), designed for aspiring developers in Andijan.",
      highlights: [
        "• Student-focused admissions & course overview experience",
        "• Modern tech-school branding and responsive layout",
        "• Deployed live on Netlify (andijanit.netlify.app)"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Netlify"]
    },
    macbook: {
      category: "SHOWCASE // PRODUCT UI",
      title: "MacBook Air Showcase",
      url: "https://aphkgf.netlify.app/",
      desc: "Minimalist Apple-inspired product showcase dedicated to MacBook Air, highlighting hardware design, typography, and balanced whitespace.",
      highlights: [
        "• Apple-inspired visual rhythm and clean product focus",
        "• Smooth responsive scaling across screen sizes",
        "• Deployed live on Netlify (aphkgf.netlify.app)"
      ],
      tags: ["HTML5", "CSS3", "Product UI", "Netlify"]
    },
    bmw: {
      category: "SHOWCASE // AUTOMOTIVE",
      title: "BMW Brand Experience",
      url: "https://bmwqwer.netlify.app/",
      desc: "High-impact automotive brand website ('Everything changes. Values remain.') combining bold visuals, sharp contrast, and modern layout structure.",
      highlights: [
        "• Strong automotive brand hero and visual storytelling",
        "• Structured model & brand value sections",
        "• Deployed live on Netlify (bmwqwer.netlify.app)"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Netlify"]
    },
    bitecity: {
      category: "E-COMMERCE // FOOD & MENU",
      title: "BITE CITY",
      url: "https://theworldfastfoot.netlify.app/",
      desc: "Fast-food restaurant website in Andijan showcasing burgers, shawarma, and pizza with vibrant food-first visuals and clear menu presentation.",
      highlights: [
        "• Appetizing menu showcase for burgers, shawarma & pizza",
        "• Mobile-friendly layout for quick browsing",
        "• Deployed live on Netlify (theworldfastfoot.netlify.app)"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Netlify"]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalLiveLink = document.getElementById("modal-live-link");

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECT_DATA[btn.dataset.project];
      if (!data || !modal) return;

      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalHighlights.innerHTML = data.highlights.map((h) => `<div>${h}</div>`).join("");
      modalTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");
      if (modalLiveLink) modalLiveLink.href = data.url;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // 7. Copy Email & Contact Form
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "hello@fazlulloh.dev";
      try {
        await navigator.clipboard.writeText(email);
        copyLabel.textContent = "Copied to clipboard!";
        setTimeout(() => {
          copyLabel.textContent = email;
        }, 2000);
      } catch {
        copyLabel.textContent = email;
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      formFeedback.textContent = `Thanks${name ? `, ${name}` : ""}! Your message has been prepared for Fazlulloh Halilov.`;
      contactForm.reset();
    });
  }
})();
