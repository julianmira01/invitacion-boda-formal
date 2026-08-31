const weddingDate = new Date("2026-10-18T16:00:00-05:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate - now;

  if (distance <= 0) {
    daysEl.textContent = "0";
    hoursEl.textContent = "0";
    minutesEl.textContent = "0";
    secondsEl.textContent = "0";
    return;
  }

  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;

  const days = Math.floor(distance / day);
  const hours = Math.floor((distance % day) / hour);
  const minutes = Math.floor((distance % hour) / minute);
  const seconds = Math.floor((distance % minute) / 1000);

  daysEl.textContent = String(days);
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

const revealItems = document.querySelectorAll(".reveal");
const galleryTrack = document.getElementById("gallery-track");
const galleryDots = document.getElementById("gallery-dots");
const galleryViewport = document.querySelector(".gallery-viewport");
const gallerySwipeLeft = document.getElementById("gallery-swipe-left");
const gallerySwipeRight = document.getElementById("gallery-swipe-right");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const lightbox = document.getElementById("gallery-lightbox");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrevButton = document.getElementById("lightbox-prev-btn");
const lightboxNextButton = document.getElementById("lightbox-next-btn");
const lightboxCurrentImage = document.getElementById("lightbox-current-image");
const lightboxPrevImage = document.getElementById("lightbox-prev-image");
const lightboxNextImage = document.getElementById("lightbox-next-image");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function getPerView() {
  if (window.matchMedia("(max-width: 580px)").matches) {
    return 1;
  }

  if (window.matchMedia("(max-width: 860px)").matches) {
    return 2;
  }

  return 3;
}

function setupCarousel() {
  if (!galleryTrack || !galleryDots) {
    return;
  }

  const slides = Array.from(galleryTrack.children);
  const isMobile = window.matchMedia("(max-width: 860px)").matches;
  const isTouchLike = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const slideImages = slides
    .map((slide) => {
      const image = slide.querySelector("img");
      if (!image) {
        return null;
      }

      return {
        src: image.src,
        alt: image.alt || "Foto de galeria",
      };
    })
    .filter(Boolean);

  let current = 0;
  let lightboxIndex = 0;
  let resizeTimeout;
  let lastViewportWidth = window.innerWidth;
  let autoPlayTimer = null;
  let isSwipingGallery = false;
  let touchStartX = 0;
  let touchStartY = 0;

  function pageCount() {
    const perView = getPerView();
    return Math.max(1, Math.ceil(slides.length / perView));
  }

  function renderDots() {
    if (isMobile) {
      galleryDots.innerHTML = "";
      return;
    }

    galleryDots.innerHTML = "";
    const totalPages = pageCount();

    for (let i = 0; i < totalPages; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot";
      dot.setAttribute("aria-label", `Ir al grupo ${i + 1}`);

      if (i === current) {
        dot.classList.add("active");
      }

      dot.addEventListener("click", () => {
        current = i;
        update();
      });

      galleryDots.appendChild(dot);
    }
  }

  function update() {
    if (isMobile) {
      galleryTrack.style.transform = "";
      return;
    }

    const perView = getPerView();
    const totalPages = pageCount();
    current = Math.min(current, totalPages - 1);
    const firstSlideIndex = current * perView;
    const targetSlide = slides[firstSlideIndex] || slides[slides.length - 1];
    const offset = targetSlide ? targetSlide.offsetLeft : 0;
    galleryTrack.style.transform = `translateX(-${offset}px)`;

    const dots = galleryDots.querySelectorAll(".gallery-dot");
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === current);
    });
  }

  function stopAutoplay() {
    if (autoPlayTimer) {
      window.clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();

    if (
      slides.length <= getPerView() ||
      window.matchMedia("(max-width: 860px)").matches ||
      isTouchLike
    ) {
      return;
    }

    autoPlayTimer = window.setInterval(() => {
      const totalPages = pageCount();
      current = (current + 1) % totalPages;
      update();
    }, 4200);
  }

  function renderLightbox() {
    if (!lightboxCurrentImage || !lightboxPrevImage || !lightboxNextImage || !lightboxCounter) {
      return;
    }

    const total = slideImages.length;
    const prevIndex = (lightboxIndex - 1 + total) % total;
    const nextIndex = (lightboxIndex + 1) % total;
    const currentItem = slideImages[lightboxIndex];
    const prevItem = slideImages[prevIndex];
    const nextItem = slideImages[nextIndex];

    if (!currentItem || !prevItem || !nextItem) {
      return;
    }

    lightboxCurrentImage.src = currentItem.src;
    lightboxCurrentImage.alt = currentItem.alt;

    lightboxPrevImage.src = prevItem.src;
    lightboxPrevImage.alt = prevItem.alt;

    lightboxNextImage.src = nextItem.src;
    lightboxNextImage.alt = nextItem.alt;

    lightboxCounter.textContent = `${lightboxIndex + 1} / ${total}`;
  }

  function openLightbox(index) {
    if (!lightbox || slideImages.length === 0) {
      return;
    }

    lightboxIndex = index;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) {
      return;
    }

    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(direction) {
    if (slideImages.length === 0) {
      return;
    }

    lightboxIndex = (lightboxIndex + direction + slideImages.length) % slideImages.length;
    renderLightbox();
  }

  renderDots();
  update();

  slides.forEach((slide, index) => {
    slide.addEventListener("click", (event) => {
      if (isMobile && isSwipingGallery) {
        event.preventDefault();
        return;
      }

      openLightbox(index);
    });
  });

  if (!isMobile) {
    window.addEventListener("resize", () => {
      galleryTrack.classList.add("is-resizing");
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        const widthChanged = Math.abs(window.innerWidth - lastViewportWidth) > 8;
        if (!widthChanged) {
          galleryTrack.classList.remove("is-resizing");
          return;
        }

        lastViewportWidth = window.innerWidth;
        renderDots();
        update();
        startAutoplay();

        window.setTimeout(() => {
          galleryTrack.classList.remove("is-resizing");
        }, 120);
      }, 120);
    });

    startAutoplay();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAutoplay();
        return;
      }

      startAutoplay();
    });
  }

  if (isMobile && galleryViewport) {
    const scrollByOneCard = (direction) => {
      const firstCard = slides[0];
      if (!firstCard) {
        return;
      }

      const step = firstCard.offsetWidth + 10;
      galleryViewport.scrollBy({ left: step * direction, behavior: "smooth" });
    };

    galleryViewport.addEventListener(
      "touchstart",
      (event) => {
        const touch = event.touches[0];
        if (!touch) {
          return;
        }

        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        isSwipingGallery = false;
      },
      { passive: true }
    );

    galleryViewport.addEventListener(
      "touchmove",
      (event) => {
        const touch = event.touches[0];
        if (!touch) {
          return;
        }

        const deltaX = Math.abs(touch.clientX - touchStartX);
        const deltaY = Math.abs(touch.clientY - touchStartY);
        if (deltaX > 8 && deltaX > deltaY) {
          isSwipingGallery = true;
        }
      },
      { passive: true }
    );

    galleryViewport.addEventListener(
      "touchend",
      () => {
        window.setTimeout(() => {
          isSwipingGallery = false;
        }, 120);
      },
      { passive: true }
    );

    if (gallerySwipeLeft) {
      gallerySwipeLeft.addEventListener("click", () => {
        scrollByOneCard(-1);
      });
    }

    if (gallerySwipeRight) {
      gallerySwipeRight.addEventListener("click", () => {
        scrollByOneCard(1);
      });
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxPrevButton) {
    lightboxPrevButton.addEventListener("click", () => stepLightbox(-1));
  }

  if (lightboxNextButton) {
    lightboxNextButton.addEventListener("click", () => stepLightbox(1));
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      stepLightbox(-1);
    }

    if (event.key === "ArrowRight") {
      stepLightbox(1);
    }
  });
}

setupCarousel();

function setupBackgroundMusic() {
  if (!bgMusic || !musicToggle) {
    return;
  }

  bgMusic.volume = 0.22;

  const setButtonState = (isPlaying) => {
    musicToggle.classList.toggle("is-playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    musicToggle.textContent = isPlaying ? "Musica: On" : "Musica: Off";
  };

  setButtonState(false);

  musicToggle.addEventListener("click", async () => {
    if (!bgMusic.paused) {
      bgMusic.pause();
      setButtonState(false);
      return;
    }

    try {
      await bgMusic.play();
      setButtonState(true);
    } catch {
      setButtonState(false);
    }
  });
}

setupBackgroundMusic();

updateCountdown();
setInterval(updateCountdown, 1000);

// --- NUEVO CÓDIGO PARA LEER LA URL Y CONECTAR GOOGLE FORMS ---
document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const invitado = urlParams.get('invitado');

  // RECUERDA CAMBIAR ESTOS DOS VALORES POR LOS DE TU FORMULARIO
  const formBaseUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSf3bJjxlICCcMkrd_yl5BSjdNcNh27byG_lQIFY4aU7w6EP2w/viewform';
  const campoNombreId = 'entry.318153405';

  const btnConfirmar = document.getElementById('rsvp-btn-final');
  const nombreElemento = document.getElementById('nombre-invitado');
  
  if (invitado) {
    if (nombreElemento) {
      nombreElemento.textContent = `Invitación especial para: ${invitado}`;
      nombreElemento.style.display = 'block';
    }
    
    // Configura el enlace al formulario con la variable pre-llenada
    if (btnConfirmar) {
      const formLinkConDatos = `${formBaseUrl}?usp=pp_url&${campoNombreId}=${encodeURIComponent(invitado)}`;
      btnConfirmar.href = formLinkConDatos;
    }
  } else {
    // Si no hay nombre en la URL, envía al formulario limpio
    if (btnConfirmar) {
      btnConfirmar.href = formBaseUrl;
    }
  }
});
