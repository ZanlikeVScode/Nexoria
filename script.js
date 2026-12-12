/* NEXORIA deck: navigation, overview, fullscreen, motion-safe input. */

(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  const total = slides.length;
  const deck = document.getElementById("deck");
  const progress = document.getElementById("progress");
  const currentNum = document.getElementById("currentNum");
  const totalNum = document.getElementById("totalNum");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const overviewBtn = document.getElementById("overviewBtn");
  const overview = document.getElementById("overview");
  const overviewGrid = document.getElementById("overviewGrid");
  const closeOverview = document.getElementById("closeOverview");
  const fullBtn = document.getElementById("fullBtn");
  const live = document.getElementById("live");

  let index = 0;
  let wheelLock = false;
  let wheelTotal = 0;
  let wheelTimer = 0;
  let touchX = 0;
  let touchY = 0;

  /* ---------- progress ticks ---------- */

  const ticks = slides.map(() => {
    const tick = document.createElement("span");
    progress.appendChild(tick);
    return tick;
  });

  /* ---------- overview list ---------- */

  const overviewItems = slides.map((slide, itemIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "overview__item";

    const num = document.createElement("span");
    num.className = "overview__num";
    num.textContent = String(itemIndex + 1).padStart(2, "0");

    const title = document.createElement("span");
    title.className = "overview__title";
    title.textContent = slide.dataset.title || "Slide";

    const kind = document.createElement("span");
    kind.className = "overview__kind";
    kind.textContent = slide.dataset.kind || "";

    button.append(num, title, kind);
    button.setAttribute(
      "aria-label",
      `Slide ${itemIndex + 1}: ${slide.dataset.title || "Slide"}`
    );
    button.addEventListener("click", () => {
      overview.close();
      goTo(itemIndex);
    });

    overviewGrid.appendChild(button);
    return button;
  });

  /* ---------- core navigation ---------- */

  function goTo(nextIndex) {
    const next = Math.min(Math.max(nextIndex, 0), total - 1);
    if (next === index) {
      return;
    }

    index = next;
    if (index > 0) {
      document.body.classList.add("intro-done");
    }

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === index;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      if ("inert" in slide) {
        slide.inert = !isActive;
      }
      if (isActive) {
        slide.scrollTop = 0;
      }
    });

    const activeSlide = slides[index];
    document.body.dataset.theme = activeSlide.dataset.theme || "light";
    currentNum.textContent = String(index + 1).padStart(2, "0");

    ticks.forEach((tick, tickIndex) => {
      tick.className =
        tickIndex === index ? "is-current" : tickIndex < index ? "is-past" : "";
    });

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;

    const label = activeSlide.dataset.title || "Slide";
    live.textContent = `Slide ${index + 1} dari ${total}: ${label}.`;
    document.title = `${String(index + 1).padStart(2, "0")} · ${label} | NEXORIA 2025`;

    if (history.replaceState) {
      history.replaceState(null, "", `#s${index + 1}`);
    } else {
      location.hash = `#s${index + 1}`;
    }

    overviewItems.forEach((item, itemIndex) => {
      item.setAttribute("aria-current", String(itemIndex === index));
    });
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  /* ---------- initial state ---------- */

  const hashMatch = location.hash.match(/^#s(\d+)$/);
  const initial = hashMatch
    ? Math.min(Math.max(Number.parseInt(hashMatch[1], 10) - 1, 0), total - 1)
    : 0;

  totalNum.textContent = String(total).padStart(2, "0");
  index = initial;
  if (initial > 0) {
    document.body.classList.add("intro-done");
  }

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === index;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
    if ("inert" in slide) {
      slide.inert = !isActive;
    }
  });

  const firstSlide = slides[index];
  document.body.dataset.theme = firstSlide.dataset.theme || "light";
  currentNum.textContent = String(index + 1).padStart(2, "0");
  ticks.forEach((tick, tickIndex) => {
    tick.className =
      tickIndex === index ? "is-current" : tickIndex < index ? "is-past" : "";
  });
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === total - 1;
  overviewItems.forEach((item, itemIndex) => {
    item.setAttribute("aria-current", String(itemIndex === index));
  });
  document.title = `${String(index + 1).padStart(2, "0")} · ${
    firstSlide.dataset.title || "Slide"
  } | NEXORIA 2025`;

  /* ---------- controls ---------- */

  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);

  overviewBtn.addEventListener("click", () => {
    if (overview.open) {
      overview.close();
      return;
    }
    overview.showModal();
    overviewBtn.setAttribute("aria-expanded", "true");
    overviewItems[index].focus();
  });

  closeOverview.addEventListener("click", () => overview.close());

  overview.addEventListener("close", () => {
    overviewBtn.setAttribute("aria-expanded", "false");
    overviewBtn.focus();
  });

  overview.addEventListener("click", (event) => {
    if (event.target === overview) {
      overview.close();
    }
  });

  if (!document.documentElement.requestFullscreen) {
    fullBtn.hidden = true;
  }

  fullBtn.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      fullBtn.hidden = true;
    }
  });

  document.addEventListener("fullscreenchange", () => {
    const active = Boolean(document.fullscreenElement);
    fullBtn.setAttribute("aria-pressed", String(active));
    fullBtn.setAttribute("aria-label", active ? "Keluar layar penuh" : "Masuk layar penuh");
  });

  /* ---------- keyboard ---------- */

  document.addEventListener("keydown", (event) => {
    if (overview.open) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    const onControl =
      event.target instanceof Element &&
      event.target.closest("button, a, input, select, textarea");

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
        event.preventDefault();
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
        event.preventDefault();
        prev();
        break;
      case " ":
        if (onControl) {
          return;
        }
        event.preventDefault();
        next();
        break;
      case "Home":
        event.preventDefault();
        goTo(0);
        break;
      case "End":
        event.preventDefault();
        goTo(total - 1);
        break;
      case "o":
      case "O":
        event.preventDefault();
        overviewBtn.click();
        break;
      case "f":
      case "F":
        event.preventDefault();
        fullBtn.click();
        break;
      default:
        break;
    }
  });

  /* ---------- wheel: one gesture, one slide ---------- */

  function slideCanScroll(direction) {
    const slide = slides[index];
    if (slide.scrollHeight <= slide.clientHeight + 2) {
      return false;
    }
    if (direction > 0) {
      return slide.scrollTop + slide.clientHeight < slide.scrollHeight - 2;
    }
    return slide.scrollTop > 2;
  }

  deck.addEventListener(
    "wheel",
    (event) => {
      if (overview.open || wheelLock) {
        return;
      }
      if (window.innerWidth < 900) {
        return;
      }
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
        return;
      }
      if (slideCanScroll(event.deltaY)) {
        return;
      }

      event.preventDefault();
      wheelTotal += event.deltaY;

      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        wheelTotal = 0;
      }, 180);

      if (Math.abs(wheelTotal) < 45) {
        return;
      }

      const direction = wheelTotal > 0 ? 1 : -1;
      wheelTotal = 0;
      wheelLock = true;
      window.setTimeout(() => {
        wheelLock = false;
      }, 650);

      if (direction > 0) {
        next();
      } else {
        prev();
      }
    },
    { passive: false }
  );

  /* ---------- touch swipe ---------- */

  deck.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) {
        return;
      }
      touchX = event.touches[0].clientX;
      touchY = event.touches[0].clientY;
    },
    { passive: true }
  );

  deck.addEventListener(
    "touchend",
    (event) => {
      if (event.changedTouches.length !== 1) {
        return;
      }
      const dx = event.changedTouches[0].clientX - touchX;
      const dy = event.changedTouches[0].clientY - touchY;

      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) {
          next();
        } else {
          prev();
        }
      }
    },
    { passive: true }
  );

  /* ---------- hash entry ---------- */

  window.addEventListener("hashchange", () => {
    const match = location.hash.match(/^#s(\d+)$/);
    if (!match) {
      return;
    }
    goTo(Number.parseInt(match[1], 10) - 1);
  });

  /* ---------- keep focus visible after dialogs ---------- */

  overviewBtn.setAttribute("aria-expanded", "false");
})();
