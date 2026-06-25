const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  {
    rootMargin: "-35% 0px -45%",
    threshold: [0.2, 0.45, 0.7],
  }
);

sections.forEach((section) => observer.observe(section));

const projectImages = {
  diadose: [
    { src: "foto/DD1.png", alt: "DiaDose: головний екран або калькулятор" },
    { src: "foto/DD2.png", alt: "DiaDose: режим розрахунку інсуліну" },
    { src: "foto/DD3.png", alt: "DiaDose: поля введення даних" },
    { src: "foto/DD4.png", alt: "DiaDose: інформаційні матеріали" },
    { src: "foto/DD5.png", alt: "DiaDose: поради для самоконтролю" },
  ],
  simulation: [
    { src: "foto/SC1.png", alt: "Система онлайн-запису: головний екран" },
    { src: "foto/SC2.png", alt: "Система онлайн-запису: календар" },
    { src: "foto/SC3.png", alt: "Система онлайн-запису: вибір залу або часу" },
    { src: "foto/SC4.png", alt: "Система онлайн-запису: форма бронювання" },
    { src: "foto/SC5.png", alt: "Система онлайн-запису: підтвердження запису" },
    { src: "foto/SC6.png", alt: "Система онлайн-запису: адмінпанель" },
    { src: "foto/SC7.png", alt: "Система онлайн-запису: таблиця розкладу" },
    { src: "foto/SC8.png", alt: "Система онлайн-запису: звіти" },
    { src: "foto/SC9.png", alt: "Система онлайн-запису: оголошення або співробітники" },
    { src: "foto/SC10.png", alt: "Система онлайн-запису: налаштування" },
  ],
};

let activeModal = null;
let activeProject = null;
let carouselIndex = 0;

function getModalParts(modal) {
  return {
    image: modal.querySelector("[data-carousel-image]"),
    counter: modal.querySelector("[data-carousel-counter]"),
    dots: modal.querySelectorAll("[data-carousel-dot]"),
  };
}

function updateCarousel(index) {
  if (!activeModal || !activeProject) return;

  const images = projectImages[activeProject];
  const parts = getModalParts(activeModal);
  carouselIndex = (index + images.length) % images.length;
  const current = images[carouselIndex];

  parts.image.src = current.src;
  parts.image.alt = current.alt;
  parts.counter.textContent = `${carouselIndex + 1} / ${images.length}`;

  parts.dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === carouselIndex);
  });
}

function openProjectModal(projectName) {
  activeProject = projectName;
  activeModal = document.querySelector(`#${projectName}-modal`);

  activeModal.classList.add("is-open");
  activeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  updateCarousel(0);
  activeModal.querySelector(".project-modal__close").focus();
}

function closeProjectModal() {
  if (!activeModal) return;

  activeModal.classList.remove("is-open");
  activeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeModal = null;
  activeProject = null;
}

document.querySelectorAll("[data-project-open]").forEach((button) => {
  button.addEventListener("click", () => openProjectModal(button.dataset.projectOpen));
});

document.querySelectorAll("[data-project-close]").forEach((button) => {
  button.addEventListener("click", closeProjectModal);
});

document.querySelectorAll("[data-carousel-prev]").forEach((button) => {
  button.addEventListener("click", () => updateCarousel(carouselIndex - 1));
});

document.querySelectorAll("[data-carousel-next]").forEach((button) => {
  button.addEventListener("click", () => updateCarousel(carouselIndex + 1));
});

document.querySelectorAll("[data-carousel-dot]").forEach((dot) => {
  dot.addEventListener("click", () => updateCarousel(Number(dot.dataset.carouselDot)));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeModal) {
    closeProjectModal();
  }

  if (!activeModal) return;

  if (event.key === "ArrowLeft") {
    updateCarousel(carouselIndex - 1);
  }

  if (event.key === "ArrowRight") {
    updateCarousel(carouselIndex + 1);
  }
});
