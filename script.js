// Numbered choices are generated from the figures. Without JS every figure is readable.
document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const slides = Array.from(gallery.querySelectorAll(".photo-slide"));
  const controls = gallery.querySelector(".photo-controls");
  if (slides.length < 2 || !controls) return;
  let current = 0;
  const status = document.createElement("span");
  status.className = "sr-only";
  status.setAttribute("role", "status");
  gallery.append(status);
  const buttons = slides.map((_, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = String(i + 1);
    button.setAttribute(
      "aria-label",
      "Photo " + (i + 1) + " of " + slides.length,
    );
    button.setAttribute(
      "aria-controls",
      gallery.querySelector(".photo-slides").id,
    );
    button.addEventListener("click", () => show(i));
    controls.append(button);
    return button;
  });
  function show(index, announce = true) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.inert = i !== current;
      slide.setAttribute("aria-hidden", String(i !== current));
      buttons[i].setAttribute("aria-pressed", String(i === current));
    });
    if (announce) {
      const slide = slides[current];
      const description =
        slide.querySelector("img")?.alt ||
        slide.querySelector("figcaption")?.textContent ||
        "";
      status.textContent = `Photo ${current + 1} of ${slides.length}. ${description}`;
    }
  }
  gallery.classList.add("is-ready");
  controls.hidden = false;
  show(0, false);
  controls.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === "ArrowRight" ? 1 : -1));
    buttons[current].focus();
  });
  const surface = gallery.querySelector(".photo-slides");
  let start;
  surface.addEventListener("pointerdown", (e) => {
    if (e.isPrimary && e.pointerType !== "mouse")
      start = [e.clientX, e.clientY, e.pointerId];
  });
  surface.addEventListener("pointerup", (e) => {
    if (!start || start[2] !== e.pointerId) return;
    const dx = e.clientX - start[0],
      dy = e.clientY - start[1];
    start = null;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.5)
      show(current + (dx < 0 ? 1 : -1));
  });
  surface.addEventListener("pointercancel", () => {
    start = null;
  });
});

// Scroll-linked paper movement. Stable wrapper geometry avoids feedback from
// transformed children. One frame per scroll; no hidden content or scroll hijack.
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const touchLayout = window.matchMedia("(max-width: 900px), (pointer: coarse)");
const paperScenes = [
  ...Array.from(document.querySelectorAll(".track-link"), (element, index) => ({
    element, anchor: element, angle: index % 2 ? 3 : -3, distance: 64,
  })),
  ...Array.from(document.querySelectorAll(".principal > .portrait, #lab-in-action .photo-gallery"), (element) => ({
    element, anchor: element, angle: -2, distance: 52,
  })),
  ...Array.from(document.querySelectorAll(".research-track, .opportunities-content article"), (element, index) => ({
    element, anchor: element, angle: 0, distance: 84, horizontal: index % 2 ? 28 : -28,
  })),
];
const introPhoto = document.querySelector(".home-intro .intro-copy");
let paperFrame = 0;
function drawPaperScenes() {
  paperFrame = 0;
  const reduced = motionPreference.matches;
  const viewport = window.innerHeight;
  const mobile = touchLayout.matches;
  const poses = paperScenes.map((scene) => {
    // offsetTop excludes this scene's own transform, preventing scroll feedback.
    let layoutTop = 0;
    for (let node = scene.anchor; node; node = node.offsetParent) layoutTop += node.offsetTop;
    const top = layoutTop - window.scrollY;
    // Touch screens settle before the item reaches the reading area.
    const finish = mobile ? .65 : .12;
    const range = mobile ? .33 : .8;
    const remaining = reduced ? 0 : Math.max(0, Math.min(1, (top - viewport * finish) / (viewport * range)));
    return { ...scene, remaining };
  });
  const introTop = introPhoto?.getBoundingClientRect().top || 0;
  poses.forEach(({ element, remaining, angle, distance, horizontal = 0 }) => {
    // Touch layouts use the timed entrance below: a quick swipe must not skip it.
    element.style.transform = reduced || mobile ? "" :
      "translate(" + (remaining * horizontal * (mobile ? 0 : 1)) + "px, " + (remaining * (mobile ? 28 : distance)) + "px) rotate(" + (remaining * angle * (mobile ? 0 : 1)) + "deg)";
  });
  if (introPhoto) {
    const travel = reduced || mobile ? 0 : Math.max(0, Math.min(28, -introTop * .07));
    introPhoto.style.setProperty("--photo-drift", travel + "px");
  }
}
function schedulePaperScenes() {
  if (!paperFrame) paperFrame = requestAnimationFrame(drawPaperScenes);
}
window.addEventListener("scroll", schedulePaperScenes, { passive: true });
window.addEventListener("resize", schedulePaperScenes);
motionPreference.addEventListener("change", schedulePaperScenes);
window.addEventListener("pageshow", schedulePaperScenes);
schedulePaperScenes();

// The artwork arrives like an illustration placed on paper. On touch screens,
// folders settle once after entering instead of racing against swipe velocity.
// Content stays visible by default, even without JS or IntersectionObserver.
if ("IntersectionObserver" in window && Element.prototype.animate) {
  const paperElements = new Set(paperScenes.map(({ element }) => element));
  const arrivals = new Set([
    ...paperElements,
    ...document.querySelectorAll(
      ".intro-illustration, .home-lab-photo, .people-grid .person-card, .people-section > h2, .news-item",
    ),
  ]);
  const active = new Map();
  const observer = new IntersectionObserver((entries) => {
    let memberDelay = 0;
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (motionPreference.matches || target.closest("[hidden]") ||
          (paperElements.has(target) && !touchLayout.matches)) return;
      const illustrated = target.classList.contains("intro-illustration");
      const member = target.matches(".people-grid .person-card");
      const delay = member ? Math.min(memberDelay++ * 55, 110) : 0;
      const animation = target.animate([
        { transform: illustrated ? "translateY(20px) rotate(-2deg)" : "translateY(26px)" },
        { transform: "translateY(0) rotate(0deg)" },
      ], {
        duration: illustrated ? 760 : 620,
        delay,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "backwards",
      });
      active.set(target, animation);
      animation.onfinish = animation.oncancel = () => active.delete(target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
  arrivals.forEach((element) => {
    if (!element.closest("[hidden]")) observer.observe(element);
  });
  const stopArrivals = () => active.forEach((animation) => animation.cancel());
  motionPreference.addEventListener("change", () => {
    if (motionPreference.matches) stopArrivals();
  });
  // Keyboard targets and printed content must never be in transit.
  document.addEventListener("focusin", (event) => {
    active.forEach((animation, element) => {
      if (element.contains(event.target)) animation.cancel();
    });
  });
  window.addEventListener("beforeprint", stopArrivals);
}
