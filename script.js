// ====== SMOOTH SCROLL ON ANCHORS ======
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // compensate fixed header
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});

// ====== HEADER SCROLL EFFECT ======
const header = document.querySelector(".site-header");
const hero = document.querySelector("#hero");

const handleScroll = () => {
  if (!header || !hero) return;
  const heroBottom = hero.getBoundingClientRect().bottom;
  if (heroBottom <= 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  // Simple parallax on hero background
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    const offset = window.scrollY * 0.25;
    heroBg.style.transform = `translateY(${offset}px)`;
  }
};

window.addEventListener("scroll", handleScroll);
handleScroll();

// ====== SECTION REVEAL WITH INTERSECTION OBSERVER ======
const revealElements = document.querySelectorAll(".reveal");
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
    { threshold: 0.2 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

// ====== AUDIO PLAYLIST ======
const audioPlayer = document.getElementById("audio-player");
const tracklist = document.getElementById("tracklist");
const currentTrackTitle = document.getElementById("current-track-title");
const currentTrackAlbum = document.getElementById("current-track-album");

if (audioPlayer && tracklist) {
  tracklist.addEventListener("click", (event) => {
    const li = event.target.closest(".track");
    if (!li) return;

    const src = li.getAttribute("data-src");
    const title = li.getAttribute("data-title");
    const album = li.getAttribute("data-album");

    if (!src) return;

    // Active state
    tracklist.querySelectorAll(".track").forEach((el) => {
      el.classList.remove("active");
    });
    li.classList.add("active");

    // Update player
    if (audioPlayer.getAttribute("src") !== src) {
      audioPlayer.setAttribute("src", src);
      audioPlayer.play().catch(() => {
        /* ignore autoplay errors */
      });
    }

    if (currentTrackTitle && title) {
      currentTrackTitle.textContent = title;
    }
    if (currentTrackAlbum && album) {
      currentTrackAlbum.textContent = "Album : " + album;
    }
  });
}

// ====== DYNAMIC YEAR IN FOOTER ======
document.querySelectorAll(".year").forEach((span) => {
  span.textContent = new Date().getFullYear();
});

// ====== CONTACT FORM (DEMO) ======
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(
      "Le formulaire n’est pas encore actif. Merci d’écrire à stanley01@hotmail.com ou d’appeler le +33 6 38 76 00 05."
    );
  });
}
