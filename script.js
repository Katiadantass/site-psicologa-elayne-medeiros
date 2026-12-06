/* =========================================
    1. MENU MOBILE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
const navLinks = document.querySelectorAll(".nav-link");

function openMenu() {
  navigation.classList.add("open");
  menuToggle.classList.add("active");

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Fechar menu");

  document.body.classList.add("menu-open");
}

function closeMenu() {
  navigation.classList.remove("open");
  menuToggle.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");

  document.body.classList.remove("menu-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const menuIsOpen = navigation.classList.contains("open");

    if (menuIsOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      closeMenu();
    }
  });
}

/* =========================================
    2. PERGUNTAS FREQUENTES (FAQ)
========================================= */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.closest(".faq-item").querySelector(".faq-answer");

    const isExpanded = question.getAttribute("aria-expanded") === "true";

    question.setAttribute("aria-expanded", String(!isExpanded));

    answer.hidden = isExpanded;
  });
});

/* =========================================
    3. ANO AUTOMÁTICO DO RODAPÉ
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* =========================================
    4. DESTAQUE DO MENU AO ROLAR A PÁGINA
========================================= */

const sections = document.querySelectorAll("main section[id]");

const observerOptions = {
  root: null,
  rootMargin: "-30% 0px -60% 0px",
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const currentSectionId = entry.target.id;

      navLinks.forEach((link) => {
        const linkTarget = link.getAttribute("href");

        if (linkTarget === `#${currentSectionId}`) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }
  });
}, observerOptions);

sections.forEach((section) => {
  sectionObserver.observe(section);
});
