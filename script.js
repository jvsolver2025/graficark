/* Impressa Studio — interactividade em JavaScript puro */
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  // Menu móvel
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });
  document.querySelectorAll(".nav-link, .nav-cta").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Filtro dos cartões de serviços
  const serviceButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");
  serviceButtons.forEach(button => button.addEventListener("click", () => {
    serviceButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    serviceCards.forEach(card => {
      card.classList.toggle("is-hidden", filter !== "todos" && card.dataset.category !== filter);
    });
  }));

  // Filtro da galeria
  const galleryButtons = document.querySelectorAll(".gallery-filter");
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  galleryButtons.forEach(button => button.addEventListener("click", () => {
    galleryButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.galleryFilter;
    galleryItems.forEach(item => item.classList.toggle("is-hidden", filter !== "todos" && item.dataset.kind !== filter));
  }));

  // Lightbox com navegação entre imagens visíveis
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox-caption");
  let currentIndex = 0;
  const visibleGalleryItems = () => galleryItems.filter(item => !item.classList.contains("is-hidden"));
  function showImage(index) {
    const items = visibleGalleryItems();
    if (!items.length) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img").alt;
    caption.textContent = item.querySelector("span").childNodes[0].textContent.trim();
  }
  function openLightbox(item) {
    const items = visibleGalleryItems();
    showImage(items.indexOf(item));
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  galleryItems.forEach(item => item.addEventListener("click", () => openLightbox(item)));
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(currentIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(currentIndex + 1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(currentIndex - 1);
    if (event.key === "ArrowRight") showImage(currentIndex + 1);
  });

  // Animações de entrada ao fazer scroll
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // Realce do link correspondente à secção visível
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Validação apenas no navegador — nenhum envio ou armazenamento é efectuado.
  const form = document.getElementById("quoteForm");
  const formNote = document.getElementById("formNote");
  form.addEventListener("submit", event => {
    event.preventDefault();
    formNote.classList.remove("error", "success");
    if (!form.checkValidity()) {
      form.reportValidity();
      formNote.textContent = "Verifique os campos: todos são obrigatórios e a mensagem deve ter pelo menos 10 caracteres.";
      formNote.classList.add("error");
      return;
    }
    formNote.textContent = "Validação concluída. Os dados permanecem apenas nesta página e não foram enviados nem guardados.";
    formNote.classList.add("success");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});