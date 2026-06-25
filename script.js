/* =========================================
   Portfolio Data
========================================= */
const portfolioItems = [
  {
    title: "Instagram Reel Edit",
    category: "Short Form Videos",
    description: "Fast-paced vertical edit optimized for hooks and retention.",
    thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/shorts/Hj1SAtY-yuQ",
    previewVideo: "https://cdn.coverr.co/videos/coverr-working-in-the-dark-1579/1080p.mp4"
  },
  {
    title: "YouTube Documentary",
    category: "Documentary",
    description: "Long-form storytelling edit with cinematic pacing and color mood.",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=cgDb29U1RGA",
    previewVideo: "https://cdn.coverr.co/videos/coverr-a-videographer-uses-a-drone-1574/1080p.mp4"
  },
  {
    title: "Gaming Montage",
    category: "Gaming",
    description: "High-energy montage with sync cuts, effects, and transitions.",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://cdn.pixabay.com/video/2023/09/15/180776-865216724_large.mp4",
    previewVideo: "https://cdn.coverr.co/videos/coverr-programmer-working-in-the-dark-1578/1080p.mp4"
  },
  {
    title: "Football Highlight Reel",
    category: "Football Edits",
    description: "Dramatic sports highlights with speed ramps and emotional impact.",
    thumbnail: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    previewVideo: "https://cdn.coverr.co/videos/coverr-a-soccer-player-1595/1080p.mp4"
  },
  {
    title: "Anime AMV",
    category: "Anime Edits",
    description: "Stylized anime edit with impact transitions and beat syncing.",
    thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    previewVideo: "https://cdn.coverr.co/videos/coverr-night-drive-through-city-lights-3210/1080p.mp4"
  },
  {
    title: "Product Advertisement",
    category: "eCommerce Ads",
    description: "Conversion-focused product ad edit tailored for paid traffic.",
    thumbnail: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=LnvSNO-PUsg",
    previewVideo: "https://cdn.coverr.co/videos/coverr-man-editing-a-video-1575/1080p.mp4"
  },
  {
    title: "Luxury Brand Commercial",
    category: "Advertisements",
    description: "Premium-grade commercial edit with polished pacing and finish.",
    thumbnail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=uXlWYZ022zU",
    previewVideo: "https://cdn.coverr.co/videos/coverr-man-working-with-video-editing-software-1576/1080p.mp4"
  },
  {
    title: "Podcast Editing",
    category: "Long Form Videos",
    description: "Multi-camera podcast cleanup, pacing, and social clip extraction.",
    thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    previewVideo: "https://cdn.coverr.co/videos/coverr-two-men-recording-a-podcast-1587/1080p.mp4"
  },
  {
    title: "Travel Documentary",
    category: "Long Form Videos",
    description: "Narrative travel film emphasizing atmosphere and visual immersion.",
    thumbnail: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=8efveLZ3E24",
    previewVideo: "https://cdn.coverr.co/videos/coverr-road-trip-1577/1080p.mp4"
  },
  {
    title: "Real Estate Ad",
    category: "Advertisements",
    description: "Cinematic property showcase focused on trust and high-value buyers.",
    thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=RVARlSmLpaI",
    previewVideo: "https://cdn.coverr.co/videos/coverr-a-modern-living-room-5348/1080p.mp4"
  },
  {
    title: "Fashion Promo",
    category: "Color Grading",
    description: "Stylized fashion visuals with signature color grade and motion polish.",
    thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=sICZT1D5ozE",
    previewVideo: "https://cdn.coverr.co/videos/coverr-woman-in-front-of-a-neon-sign-1570/1080p.mp4"
  },
  {
    title: "Food Commercial",
    category: "Short Form Videos",
    description: "Bold food visuals with quick cuts built for high social engagement.",
    thumbnail: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80",
    youtube: "https://www.youtube.com/watch?v=DzSSUU37ynQ",
    previewVideo: "https://cdn.coverr.co/videos/coverr-fast-food-1572/1080p.mp4"
  }
];

/* =========================================
   DOM References
========================================= */
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioGrid = document.getElementById("portfolioGrid");
const videoModal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const modalFrame = document.getElementById("modalFrame");
const modalTitle = document.getElementById("modalTitle");
const modalClose = document.getElementById("modalClose");
const backToTop = document.getElementById("backToTop");
const loadingScreen = document.getElementById("loadingScreen");
const scrollProgress = document.getElementById("scrollProgress");
const customCursor = document.getElementById("customCursor");
const mouseGlow = document.getElementById("mouseGlow");
const typedText = document.getElementById("typedText");
const particles = document.getElementById("particles");
const heroParallax = document.getElementById("heroParallax");

let currentFilter = "All";

function isDirectVideoUrl(url) {
  return /\.(mp4|webm|ogg)(?:\?|#|$)/i.test(url);
}

function normalizeYoutubeEmbedUrl(url) {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace(/^www\./, "");
    let videoId = "";

    if (parsedUrl.pathname.startsWith("/embed/")) {
      return `${parsedUrl.origin}${parsedUrl.pathname}?autoplay=1&rel=0`;
    }

    if (host === "youtu.be") {
      videoId = parsedUrl.pathname.slice(1);
    } else if (parsedUrl.pathname.startsWith("/shorts/")) {
      videoId = parsedUrl.pathname.split("/")[2];
    } else if (parsedUrl.pathname === "/watch") {
      videoId = parsedUrl.searchParams.get("v") || "";
    }

    if (!videoId) {
      return `${url}${url.includes("?") ? "&" : "?"}autoplay=1&rel=0`;
    }

    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
  } catch {
    return url;
  }
}

/* =========================================
   UI Builders
========================================= */
function createPortfolioCard(item) {
  return `
    <article class="portfolio-card card-fade" tabindex="0" role="button" aria-label="Play ${item.title}"
      data-category="${item.category}" data-title="${item.title}" data-youtube="${item.youtube}">
      <div class="card-thumb card-media">
        <img src="${item.thumbnail}" alt="${item.title} thumbnail" loading="lazy" />
        <video class="card-preview-video" muted loop preload="none" playsinline>
          <source data-src="${item.previewVideo}" type="video/mp4" />
        </video>
        <div class="card-overlay">
          <button class="play-btn play-badge" aria-label="Play ${item.title}">▶</button>
        </div>
      </div>
      <div class="card-body">
        <p class="card-category">${item.category}</p>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-description card-desc">${item.description}</p>
      </div>
    </article>
  `;
}

function renderPortfolio() {
  const filteredItems =
    currentFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === currentFilter);

  portfolioGrid.innerHTML = filteredItems.map(createPortfolioCard).join("");
  attachCardEvents();
}

/* =========================================
   Portfolio Interaction
========================================= */
function openVideoModal(title, mediaLink) {
  videoModal.classList.add("open");
  modalTitle.textContent = title;

  if (isDirectVideoUrl(mediaLink)) {
    modalFrame.removeAttribute("src");
    modalFrame.style.display = "none";
    modalVideo.style.display = "block";
    modalVideo.src = mediaLink;
    modalVideo.currentTime = 0;
    modalVideo.play().catch(() => {});
  } else {
    const autoplayLink = normalizeYoutubeEmbedUrl(mediaLink);
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modalVideo.style.display = "none";
    modalFrame.style.display = "block";
    modalFrame.src = autoplayLink;
  }

  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  videoModal.classList.remove("open");
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  modalFrame.src = "";
  modalFrame.removeAttribute("src");
  modalVideo.style.display = "none";
  modalFrame.style.display = "block";
  document.body.style.overflow = "";
}

function activatePreviewVideo(card, shouldPlay) {
  const video = card.querySelector(".card-preview-video");
  const source = video.querySelector("source");

  if (!source.src) {
    source.src = source.dataset.src;
    video.load();
  }

  if (shouldPlay) {
    video.play().catch(() => {
      /* Some browsers can block autoplay silently. */
    });
  } else {
    video.pause();
    video.currentTime = 0;
  }
}

function attachCardEvents() {
  const cards = document.querySelectorAll(".portfolio-card");

  cards.forEach((card) => {
    const open = () => openVideoModal(card.dataset.title, card.dataset.youtube);

    card.addEventListener("click", open);
    card.addEventListener("keypress", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    card.addEventListener("mouseenter", () => activatePreviewVideo(card, true));
    card.addEventListener("mouseleave", () => activatePreviewVideo(card, false));
    card.addEventListener("focusin", () => activatePreviewVideo(card, true));
    card.addEventListener("focusout", () => activatePreviewVideo(card, false));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderPortfolio();
  });
});

modalClose.addEventListener("click", closeVideoModal);
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) closeVideoModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && videoModal.classList.contains("open")) {
    closeVideoModal();
  }
});

/* =========================================
   Navigation / Scroll States
========================================= */
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navMenu.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("section[id]");

function updateScrollUI() {
  const scrollY = window.scrollY;

  navbar.classList.toggle("scrolled", scrollY > 40);
  backToTop.classList.toggle("show", scrollY > 380);

  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? (scrollY / documentHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateScrollUI);
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* =========================================
   Reveal Animation Observer
========================================= */
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view", "visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

/* =========================================
   Animated Counters
========================================= */
const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  let current = 0;
  const increment = Math.max(1, Math.ceil(target / 90));

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      counter.textContent = String(target);
      clearInterval(timer);
    } else {
      counter.textContent = String(current);
    }
  }, 18);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

/* =========================================
   Typing Effect
========================================= */
const typingWords = [
  "Creators",
  "Startups",
  "Personal Brands",
  "eCommerce Stores",
  "YouTube Channels"
];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingLoop() {
  if (!typedText) return;

  const currentWord = typingWords[wordIndex];

  if (!deleting) {
    typedText.textContent = currentWord.slice(0, charIndex + 1);
    charIndex += 1;
    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typingLoop, 1000);
      return;
    }
  } else {
    typedText.textContent = currentWord.slice(0, charIndex - 1);
    charIndex -= 1;
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
    }
  }

  setTimeout(typingLoop, deleting ? 55 : 90);
}

/* =========================================
   Ripple Effect
========================================= */
function applyRipple(event) {
  const target = event.currentTarget;
  const ripple = document.createElement("span");
  const diameter = Math.max(target.clientWidth, target.clientHeight);
  const rect = target.getBoundingClientRect();

  ripple.className = "ripple";
  ripple.style.width = `${diameter}px`;
  ripple.style.height = `${diameter}px`;
  ripple.style.left = `${event.clientX - rect.left - diameter / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - diameter / 2}px`;

  target.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
}

document.querySelectorAll(".ripple-btn").forEach((element) => {
  element.addEventListener("click", applyRipple);
});

/* =========================================
   Particles / Cursor / Parallax
========================================= */
function generateParticles() {
  const count = 40;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "particle-dot particle";
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDuration = `${3 + Math.random() * 5}s`;
    dot.style.animationDelay = `${Math.random() * 3}s`;
    particles.appendChild(dot);
  }
}

document.addEventListener("mousemove", (event) => {
  const { clientX, clientY } = event;

  if (customCursor && mouseGlow) {
    customCursor.style.left = `${clientX}px`;
    customCursor.style.top = `${clientY}px`;
    mouseGlow.style.left = `${clientX}px`;
    mouseGlow.style.top = `${clientY}px`;
  }

  if (heroParallax && window.scrollY < window.innerHeight) {
    const x = (clientX / window.innerWidth - 0.5) * 14;
    const y = (clientY / window.innerHeight - 0.5) * 10;
    heroParallax.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
  }
});

/* =========================================
   Basic Form Behavior
========================================= */
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thanks for reaching out. Team Editkaro will contact you shortly.");
    contactForm.reset();
  });
}

/* =========================================
   Initialization
========================================= */
function init() {
  renderPortfolio();
  generateParticles();
  typingLoop();
  updateScrollUI();

  window.addEventListener("load", () => {
    loadingScreen.classList.add("hidden");
  });

  // Fallback if load event is delayed by external resources.
  setTimeout(() => loadingScreen.classList.add("hidden"), 2200);
}

init();
