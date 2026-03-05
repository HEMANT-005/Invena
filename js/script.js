// Preloader
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(function () {
      preloader.style.display = "none";
    }, 500);
  }
});

// Initialize AOS
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 800,
    easing: "ease-in-out",
    once: true,
    offset: 100,
  });
}

// Sticky Header + Back to Top
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");

  if (header) {
    if (window.scrollY > 100) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  }

  if (backToTop) {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  }
});

// Mobile Menu
const mobileMenu = document.getElementById("mobileMenu"),
      mainMenu = document.getElementById("mainMenu"),
      menuOverlay = document.getElementById("menuOverlay"),
      header = document.getElementById("header");

// Mobile menu
mobileMenu.onclick = () => {
  mainMenu.classList.toggle("active");
  menuOverlay.classList.toggle("active");
};

// Close menu
menuOverlay.onclick = () => {
  mainMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
};

// Sticky header
window.onscroll = () =>
  header.classList.toggle("sticky", window.scrollY > 100);

// Close menu on link click
document.querySelectorAll(".main-menu a").forEach((link) => {
  link.addEventListener("click", function () {
    if (mainMenu && menuOverlay) {
      mainMenu.classList.remove("active");
      menuOverlay.classList.remove("active");
    }
  });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Active Link on Scroll
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", function () {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");

    const link = document.querySelector(
      '.main-menu a[href="#' + sectionId + '"]',
    );

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelectorAll(".main-menu a")
        .forEach((l) => l.classList.remove("active"));

      if (link) link.classList.add("active");
    }
  });
});

// Back to Top
const backToTopBtn = document.getElementById("backToTop");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Counter Animation
const counters = document.querySelectorAll(".counter-number");

counters.forEach((counter) => {
  const target = +counter.getAttribute("data-count");
  const increment = target / 100;

  const updateCounter = () => {
    const count = +counter.innerText;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText =
        target > 1000 ? target.toLocaleString() + "+" : target + "+";
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        updateCounter();
        observer.unobserve(entry.target);
      }
    });
  });

  observer.observe(counter);
});

// Quote Form
const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
  quoteForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your request! We will contact you shortly.");
    this.reset();
  });
}
