"use strict";

if (typeof siteData === "undefined") {
  throw new Error("Les données du site sont introuvables. Vérifiez catalog.js.");
}

const whatsappNumber = siteData.phoneNumbers.tel.replace(/\D/g, "");
const products = siteData.offerings;
const catalogGrid = document.getElementById("catalog-grid");
const filterButtons = Array.from(
  document.querySelectorAll(".catalog-filters [data-category]"),
);
const availableCategories = new Set(products.map((product) => product.categorie));
if (!catalogGrid) {
  throw new Error("Élément #catalog-grid introuvable.");
}

if (!whatsappNumber) {
  throw new Error("Le numéro WhatsApp principal est manquant dans siteData.");
}

function createMediaFallback(label, className) {
  const fallback = document.createElement("div");
  fallback.className = `media-fallback ${className}`;
  fallback.setAttribute("role", "img");
  fallback.setAttribute("aria-label", `Visuel indisponible : ${label}`);
  fallback.textContent = "Visuel indisponible";
  return fallback;
}

function addImageFallback(image, label, className) {
  image.addEventListener(
    "error",
    () => {
      image.replaceWith(createMediaFallback(label, className));
    },
    { once: true },
  );
}

function createWhatsAppUrl(message) {
  const url = new URL(`https://wa.me/${whatsappNumber}`);
  url.searchParams.set("text", message);
  return url.toString();
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const media = document.createElement("div");
  media.className = "product-card__media";

  if (typeof product.image === "string" && product.image.trim()) {
    const image = document.createElement("img");
    image.className = "product-card__image";
    image.alt = product.nom;
    image.loading = "lazy";
    image.decoding = "async";
    addImageFallback(image, product.nom, "product-image-fallback");
    image.src = product.image;
    media.append(image);
  } else {
    media.append(createMediaFallback(product.nom, "product-image-fallback"));
  }

  if (product.badge) {
    const badge = document.createElement("span");
    badge.className = "product-card__badge";
    badge.textContent = product.badge;
    media.append(badge);
  }

  const details = document.createElement("div");
  details.className = "product-card__details";

  const title = document.createElement("h3");
  title.textContent = product.nom;

  const state = document.createElement("p");
  state.className = "product-card__state";
  state.textContent = product.etat;

  const storage = document.createElement("p");
  storage.className = "product-card__storage";
  const storageLabel = document.createElement("strong");
  storageLabel.textContent = "Stockage : ";
  storage.append(storageLabel, document.createTextNode(product.stockage));

  const action = document.createElement("div");
  action.className = "product-card__action";
  const orderLink = document.createElement("a");
  orderLink.className = "button button-whatsapp";
  orderLink.href = createWhatsAppUrl(product.texteWhatsApp);
  orderLink.target = "_blank";
  orderLink.rel = "noopener noreferrer";
  orderLink.textContent = "Demander sur WhatsApp";
  action.append(orderLink);

  details.append(title, state, storage, action);
  card.append(media, details);
  return card;
}

function renderCatalog(category) {
  const visibleProducts =
    category === "all"
      ? products
      : products.filter((product) => product.categorie === category);
  const fragment = document.createDocumentFragment();

  if (visibleProducts.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "catalog-empty";
    emptyMessage.textContent = "Aucun modèle n’est disponible dans cette gamme.";
    fragment.append(emptyMessage);
  } else {
    visibleProducts.forEach((product) => fragment.append(createProductCard(product)));
  }

  catalogGrid.replaceChildren(fragment);
}

function initStarReviews() {
  const stage = document.querySelector("[data-star-reviews]");
  const raysContainer = stage?.querySelector("[data-star-rays]");
  const nodesContainer = stage?.querySelector("[data-star-nodes]");
  const hubLabel = stage?.querySelector("[data-star-label]");
  const hubQuote = stage?.querySelector("[data-star-quote]");
  const reviews = siteData.testimonials;

  if (
    !stage ||
    !raysContainer ||
    !nodesContainer ||
    !hubLabel ||
    !hubQuote ||
    !Array.isArray(reviews) ||
    reviews.length < 4 ||
    reviews.length > 6
  ) {
    console.error("La section en étoile ou ses 4 à 6 appréciations sont introuvables.");
    return;
  }

  if (
    reviews.some(
      (review) =>
        typeof review.label !== "string" ||
        !review.label.trim() ||
        typeof review.citation !== "string" ||
        !review.citation.trim(),
    )
  ) {
    console.error("Chaque appréciation doit avoir un libellé et un texte.");
    return;
  }

  const nodes = [];
  const rays = [];

  reviews.forEach((review, index) => {
    const ray = document.createElement("span");
    ray.className = "star-ray";
    ray.setAttribute("aria-hidden", "true");
    rays.push(ray);

    const node = document.createElement("button");
    node.className = "star-node";
    node.type = "button";
    node.dataset.starIndex = String(index);
    node.setAttribute("aria-pressed", "false");
    node.setAttribute("aria-label", `Afficher : ${review.label}`);
    node.textContent = review.label;
    node.addEventListener("mouseenter", () => setActive(index));
    node.addEventListener("focus", () => setActive(index));
    node.addEventListener("click", () => setActive(index));
    nodes.push(node);
  });

  raysContainer.replaceChildren(...rays);
  nodesContainer.replaceChildren(...nodes);

  function setActive(activeIndex) {
    const review = reviews[activeIndex];
    hubLabel.textContent = review.label;
    hubQuote.textContent = review.citation;

    nodes.forEach((node, index) => {
      const isActive = index === activeIndex;
      node.classList.toggle("is-active", isActive);
      node.setAttribute("aria-pressed", String(isActive));
    });
  }

  function layoutStar() {
    const isCompact = window.matchMedia("(max-width: 560px)").matches;

    if (isCompact) {
      nodes.forEach((node) => {
        node.style.left = "";
        node.style.top = "";
        node.style.gridColumn = "";
        node.style.gridRow = "";
      });
      return;
    }

    const { width, height } = stage.getBoundingClientRect();
    const nodeWidth = nodes[0].offsetWidth;
    const nodeHeight = nodes[0].offsetHeight;
    const radius = Math.max(
      0,
      Math.min((width - nodeWidth) / 2, (height - nodeHeight) / 2),
    );
    const centerX = width / 2;
    const centerY = height / 2;

    nodes.forEach((node, index) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / nodes.length;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      const ray = rays[index];

      node.style.gridColumn = "";
      node.style.gridRow = "";
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      ray.style.left = `${centerX}px`;
      ray.style.top = `${centerY}px`;
      ray.style.width = `${radius}px`;
      ray.style.transform = `rotate(${(angle * 180) / Math.PI}deg)`;
    });
  }

  setActive(0);
  layoutStar();
  window.addEventListener("resize", layoutStar, { passive: true });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    if (category !== "all" && !availableCategories.has(category)) {
      console.error(`Catégorie de catalogue inconnue : ${category}`);
      return;
    }

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.setAttribute("aria-pressed", String(isActive));
      filterButton.classList.toggle("is-active", isActive);
    });

    renderCatalog(category);
  });
});

function renderServices() {
  const servicesGrid = document.getElementById("services-grid");
  if (!servicesGrid || !Array.isArray(siteData.services)) {
    return;
  }

  const fragment = document.createDocumentFragment();
  siteData.services.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card";

    const image = document.createElement("img");
    image.alt = service.titre;
    image.loading = "lazy";
    image.decoding = "async";
    addImageFallback(image, service.titre, "service-image-fallback");
    image.src = service.image;

    const title = document.createElement("h3");
    title.textContent = service.titre;
    const description = document.createElement("p");
    description.textContent = service.description;

    card.append(image, title, description);
    fragment.append(card);
  });
  servicesGrid.replaceChildren(fragment);
}

function initHeroSlider() {
  const hero = document.querySelector("[data-hero-slider]");
  const slidesContainer = hero?.querySelector("[data-hero-slides]");
  const slidesData = siteData.heroSlides;

  if (!hero || !slidesContainer || !Array.isArray(slidesData) || !slidesData.length) {
    console.error("Le slider d’accueil ou ses diapositives sont introuvables.");
    return;
  }

  const slides = slidesData.map((slideData, index) => {
    const slide = document.createElement("figure");
    slide.className = `hero-slide${index === 0 ? " is-active" : ""}`;
    slide.dataset.heroSlide = "";
    slide.setAttribute("aria-hidden", String(index !== 0));

    const image = document.createElement("img");
    image.className = "hero-slide__image";
    image.src = slideData.src;
    image.alt = slideData.alt;
    image.title = slideData.titre || slideData.alt;
    image.loading = index < 2 ? "eager" : "lazy";
    image.decoding = "async";
    if (index === 0) {
      image.setAttribute("fetchpriority", "high");
    }
    addImageFallback(image, slideData.alt, "hero-image-fallback");
    slide.append(image);
    return slide;
  });
  slidesContainer.replaceChildren(...slides);

  const dots = document.createElement("div");
  dots.className = "hero-slider__dots";
  dots.setAttribute("role", "group");
  dots.setAttribute("aria-label", "Choisir une image d’accueil");

  let activeIndex = 0;
  let timer = null;
  let hovered = false;
  let focused = false;

  function preloadNextSlide() {
    const nextIndex = (activeIndex + 1) % slides.length;
    const nextImage = slides[nextIndex].querySelector("img");
    if (nextImage.loading === "lazy") {
      nextImage.loading = "eager";
    }
  }

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      const dot = dots.children[slideIndex];
      dot.setAttribute("aria-current", String(active));
    });
    preloadNextSlide();
  }

  slidesData.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.className = "hero-slider__dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Afficher l’image ${index + 1}`);
    dot.setAttribute("aria-current", String(index === 0));
    dot.addEventListener("click", () => showSlide(index));
    dots.append(dot);
  });
  hero.append(dots);
  preloadNextSlide();

  function syncAutoplay() {
    window.clearInterval(timer);
    timer = null;
    if (
      slides.length < 2 ||
      hovered ||
      focused ||
      document.hidden
    ) {
      return;
    }
    timer = window.setInterval(() => showSlide(activeIndex + 1), 4000);
  }

  hero.addEventListener("mouseenter", () => {
    hovered = true;
    syncAutoplay();
  });
  hero.addEventListener("mouseleave", () => {
    hovered = false;
    syncAutoplay();
  });
  hero.addEventListener("focusin", () => {
    focused = true;
    syncAutoplay();
  });
  hero.addEventListener("focusout", (event) => {
    if (!hero.contains(event.relatedTarget)) {
      focused = false;
      syncAutoplay();
    }
  });
  document.addEventListener("visibilitychange", syncAutoplay);
  syncAutoplay();
}

function initPhotoCarousel() {
  const root = document.getElementById("gallery-grid");
  const photos = siteData.galleryPhotos;
  const dialog = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeButton = dialog?.querySelector("[data-lightbox-close]");

  if (!root || !Array.isArray(photos) || !photos.length) {
    console.error("La galerie photo est introuvable ou ne contient aucune photo.");
    return;
  }

  root.className = "photo-carousel";
  root.setAttribute("role", "region");
  root.setAttribute("aria-label", "Carrousel de photos Chez Antoine");
  root.setAttribute("aria-roledescription", "carrousel");

  const viewport = document.createElement("div");
  viewport.className = "photo-carousel__viewport";
  const track = document.createElement("div");
  track.className = "photo-carousel__track";
  track.setAttribute("aria-live", "off");

  let activeIndex = 0;
  let timer = null;
  let lastFocusedElement = null;

  function openLightbox(photo, trigger) {
    if (!dialog || !lightboxImage || !lightboxCaption) {
      console.error("La boîte d’aperçu photo est introuvable.");
      return;
    }

    lastFocusedElement = trigger;
    lightboxImage.hidden = false;
    lightboxImage.alt = photo.alt;
    lightboxImage.src = photo.src;
    lightboxCaption.textContent = photo.titre || photo.alt;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      dialog.setAttribute("open", "");
    }
    syncAutoplay();
  }

  lightboxImage?.addEventListener("error", () => {
    lightboxImage.hidden = true;
    lightboxCaption.textContent = "Cette photo est indisponible.";
    console.error(`Impossible de charger la photo de la galerie : ${lightboxImage.src}`);
  });
  lightboxImage?.addEventListener("load", () => {
    lightboxImage.hidden = false;
  });

  const slideButtons = photos.map((photo, index) => {
    const button = document.createElement("button");
    button.className = "photo-carousel__slide";
    button.type = "button";
    const title = photo.titre || photo.alt;
    button.setAttribute("aria-label", `Agrandir la photo : ${title}`);
    button.setAttribute("aria-hidden", String(index !== 0));
    button.tabIndex = index === 0 ? 0 : -1;

    const image = document.createElement("img");
    image.alt = photo.alt;
    image.loading = index === 0 ? "eager" : "lazy";
    image.decoding = "async";
    addImageFallback(image, photo.alt, "gallery-image-fallback");
    image.src = photo.src;

    const caption = document.createElement("span");
    caption.className = "photo-carousel__caption";
    caption.textContent = title;
    button.append(image, caption);
    button.addEventListener("click", () => openLightbox(photo, button));
    track.append(button);
    return button;
  });

  viewport.append(track);
  const previous = document.createElement("button");
  previous.className = "photo-carousel__arrow photo-carousel__arrow--previous";
  previous.type = "button";
  previous.setAttribute("aria-label", "Photo précédente");
  previous.textContent = "‹";
  const next = document.createElement("button");
  next.className = "photo-carousel__arrow photo-carousel__arrow--next";
  next.type = "button";
  next.setAttribute("aria-label", "Photo suivante");
  next.textContent = "›";
  const dots = document.createElement("div");
  dots.className = "photo-carousel__dots";
  dots.setAttribute("role", "group");
  dots.setAttribute("aria-label", "Choisir une photo");

  function showPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
    slideButtons.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.setAttribute("aria-hidden", String(!active));
      slide.tabIndex = active ? 0 : -1;
      dots.children[slideIndex].setAttribute("aria-current", String(active));
    });
  }

  photos.forEach((photo, index) => {
    const dot = document.createElement("button");
    dot.className = "photo-carousel__dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Afficher la photo ${index + 1}`);
    dot.setAttribute("aria-current", String(index === 0));
    dot.addEventListener("click", () => showPhoto(index));
    dots.append(dot);
  });

  previous.addEventListener("click", () => showPhoto(activeIndex - 1));
  next.addEventListener("click", () => showPhoto(activeIndex + 1));
  root.replaceChildren(viewport, previous, next, dots);

  function syncAutoplay() {
    window.clearInterval(timer);
    timer = null;
    if (
      photos.length < 2 ||
      document.hidden ||
      dialog?.open
    ) {
      return;
    }
    timer = window.setInterval(() => showPhoto(activeIndex + 1), 4000);
  }

  closeButton?.addEventListener("click", () => {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      syncAutoplay();
    }
  });
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) {
      if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        syncAutoplay();
      }
    }
  });
  dialog?.addEventListener("close", () => {
    if (lastFocusedElement?.isConnected) {
      lastFocusedElement.focus();
    }
    syncAutoplay();
  });
  document.addEventListener("visibilitychange", syncAutoplay);
  syncAutoplay();
}

function initVideos() {
  const stage = document.querySelector("[data-video-circle]");
  const videos = siteData.videos;

  if (!stage || !Array.isArray(videos) || !videos.length) {
    console.error("Le lecteur vidéo ou ses données sont introuvables.");
    return;
  }

  const card = document.createElement("article");
  card.className = "video-active-card";
  const media = document.createElement("div");
  media.className = "video-active-media";
  const content = document.createElement("div");
  content.className = "video-active-content";
  const metadata = document.createElement("div");
  metadata.className = "video-active-meta";
  const category = document.createElement("span");
  const duration = document.createElement("span");
  metadata.append(category, duration);
  const title = document.createElement("h3");
  const controls = document.createElement("div");
  controls.className = "video-player-controls";
  const status = document.createElement("p");
  status.className = "video-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  function makeButton(text, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.setAttribute("aria-label", label);
    return button;
  }

  const playButton = makeButton("Lire", "Lire ou mettre en pause la vidéo");
  const soundButton = makeButton("Son : OFF", "Activer le son");
  const orderLink = document.createElement("a");
  orderLink.className = "button button-whatsapp";
  orderLink.target = "_blank";
  orderLink.rel = "noopener noreferrer";
  orderLink.textContent = "Commander ce modèle";
  const navigation = document.createElement("div");
  navigation.className = "video-navigation";
  const previousButton = makeButton("←", "Vidéo précédente");
  const nextButton = makeButton("→", "Vidéo suivante");
  navigation.append(previousButton, nextButton);
  controls.append(playButton, soundButton, orderLink, navigation);
  content.append(metadata, title, controls, status);
  card.append(media, content);
  stage.replaceChildren(card);

  let activeIndex = 0;
  let activeVideo = null;
  let videoUnavailable = false;
  let soundEnabled = false;
  let isVisible = false;

  function updatePlaybackButton() {
    playButton.textContent = activeVideo && !activeVideo.paused ? "Pause" : "Lire";
  }

  async function playCurrentVideo() {
    const video = activeVideo;
    if (!video || !isVisible || videoUnavailable) {
      return;
    }

    video.muted = !soundEnabled;
    try {
      await video.play();
      if (video === activeVideo) {
        status.textContent = "Lecture en cours.";
        updatePlaybackButton();
      }
    } catch (error) {
      if (video !== activeVideo) {
        return;
      }
      if (error && error.name === "NotAllowedError") {
        status.textContent = "Lecture automatique bloquée. Appuyez sur Lire.";
      } else {
        status.textContent = "Impossible de lire cette vidéo.";
        console.error(`Échec de lecture de ${videos[activeIndex].src}.`, error);
      }
      updatePlaybackButton();
    }
  }

  function setActiveVideo(index) {
    if (activeVideo) {
      activeVideo.pause();
    }
    activeIndex = (index + videos.length) % videos.length;
    videoUnavailable = false;
    const videoData = videos[activeIndex];
    category.textContent = videoData.categorie;
    duration.textContent = videoData.duree;
    title.textContent = videoData.titre;
    orderLink.href = createWhatsAppUrl(
      `Bonjour Chez Antoine, je souhaite commander le modèle présenté dans la vidéo « ${videoData.titre} ». Merci de me confirmer le modèle et sa disponibilité.`,
    );
    status.textContent = isVisible ? "Chargement de la vidéo…" : "Vidéo prête.";

    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.loop = true;
    video.muted = !soundEnabled;
    video.autoplay = isVisible;
    video.poster = videoData.poster;
    video.setAttribute("aria-label", videoData.titre);
    video.src = videoData.src;
    video.addEventListener("play", updatePlaybackButton);
    video.addEventListener("pause", updatePlaybackButton);
    video.addEventListener(
      "error",
      () => {
        videoUnavailable = true;
        playButton.disabled = true;
        const code = video.error ? ` (code ${video.error.code})` : "";
        console.error(`Impossible de charger la vidéo ${videoData.src}${code}.`);
        const fallback = document.createElement("div");
        fallback.className = "video-error";
        fallback.setAttribute("role", "status");
        fallback.textContent = "Cette vidéo est indisponible pour le moment.";
        media.replaceChildren(fallback);
        status.textContent = "Vidéo indisponible.";
        updatePlaybackButton();
      },
      { once: true },
    );
    activeVideo = video;
    playButton.disabled = false;
    media.replaceChildren(video);
    updatePlaybackButton();
    if (isVisible) {
      playCurrentVideo();
    }
  }

  playButton.addEventListener("click", () => {
    if (!activeVideo || videoUnavailable) {
      return;
    }
    if (activeVideo.paused) {
      isVisible = true;
      playCurrentVideo();
    } else {
      activeVideo.pause();
      status.textContent = "Lecture en pause.";
    }
  });
  soundButton.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundButton.textContent = `Son : ${soundEnabled ? "ON" : "OFF"}`;
    soundButton.setAttribute(
      "aria-label",
      soundEnabled ? "Désactiver le son" : "Activer le son",
    );
    if (activeVideo) {
      activeVideo.muted = !soundEnabled;
      if (soundEnabled && activeVideo.paused && isVisible) {
        playCurrentVideo();
      }
    }
  });
  previousButton.addEventListener("click", () => {
    setActiveVideo(activeIndex - 1);
  });
  nextButton.addEventListener("click", () => {
    setActiveVideo(activeIndex + 1);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      activeVideo?.pause();
    } else if (isVisible) {
      playCurrentVideo();
    }
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry && entry.isIntersecting);
        if (isVisible) {
          playCurrentVideo();
        } else {
          activeVideo?.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(stage);
  } else {
    isVisible = true;
    playCurrentVideo();
  }

  setActiveVideo(0);
}

function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-navigation");
  if (!toggle || !navigation) {
    return;
  }

  function closeMenu() {
    navigation.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
  }

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    navigation.classList.toggle("is-open", open);
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}

function initWhatsAppLinks() {
  document.querySelectorAll('a[href*="wa.me/"]').forEach((link) => {
    const url = new URL(link.href, window.location.href);
    if (url.hostname.toLowerCase() !== "wa.me") {
      return;
    }
    url.pathname = `/${whatsappNumber}`;
    link.href = url.toString();
    if (link.target === "_blank") {
      link.rel = "noopener noreferrer";
    }
    if (
      link.classList.contains("header-whatsapp") ||
      link.classList.contains("floating-whatsapp")
    ) {
      link.setAttribute("aria-label", "Contacter Chez Antoine sur WhatsApp");
    }
  });

  const form = document.getElementById("whatsapp-order-form");
  const messageField = form?.querySelector('[name="text"]');
  if (!form || !messageField) {
    console.error("Le formulaire WhatsApp ou son champ de message est introuvable.");
    return;
  }

  form.action = `https://wa.me/${whatsappNumber}`;
  form.method = "get";
  form.target = "_blank";
  form.addEventListener("submit", () => {
    const message = messageField.value.trim();
    if (message && !/chez antoine/i.test(message)) {
      messageField.value = `Bonjour Chez Antoine, ${message}`;
    } else {
      messageField.value = message;
    }
  });
}

function initStaticImageFallbacks() {
  document.querySelectorAll(".about-poster img").forEach((image) => {
    addImageFallback(image, image.alt || "Affiche de la boutique", "about-image-fallback");
  });
}

initStaticImageFallbacks();
renderServices();
renderCatalog("all");
initStarReviews();
initHeroSlider();
initPhotoCarousel();
initVideos();
initNavigation();
initWhatsAppLinks();
