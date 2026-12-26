/* ==========================================================================
   NAVAJA & LINO — Motion & Interaction Engine
   (Impeccable + Taste-Skill + 21st.dev + Motion-Web + Mobile-First Craft)
   - Lenis smooth scroll SOLO en puntero fino (desactivado en touch para cero deriva)
   - Preloader editorial corto con sessionStorage
   - Momentos Taste-Skill: 'picture-develops' + 'word-highlight' + 'pinned-chapters'
   - Impeccable Delight: Diagnóstico Capilar Interactivo conectado al armador de cita
   ========================================================================== */

const WA_PHONE_PLACEHOLDER = "5215500000000"; // Reemplazar con el número oficial del salón

const state = {
  selectedMessage:
    "Hola Navaja & Lino, me gustaría agendar un Corte de Autor esta semana por la tarde.",
  customItems: new Set(),
  texture: "lacio",
  goal: "forma",
};

const CONSULT_MATRIX = {
  lacio: {
    forma: {
      title: "Corte de Precisión en Capas Invisibles",
      duration: "60 min en sillón · Estilista Senior",
      price: "$780 MXN",
      itemTag: "Diagnóstico: Corte Capas Invisibles ($780)",
      desc: "Ideal para cabello lacio o fino que pierde volumen a mediodía. Trabajamos despunte interno en seco sin adelgazar las puntas para ganar cuerpo natural.",
    },
    luz: {
      title: "Babylights Suaves & Gloss Sin Amoníaco",
      duration: "135 min en sillón · Colorista Botánico",
      price: "$2,150 MXN",
      itemTag: "Diagnóstico: Babylights & Gloss Botánico ($2,150)",
      desc: "Micro-velos de luz alrededor del rostro que aportan dimensión sin maltratar la hebra fina, sellados con baño ácido de aceite de jojoba.",
    },
    reparar: {
      title: "Infusión Ligera de Aminoácidos & Despunte",
      duration: "55 min en sillón · Terapia + Tijera",
      price: "$960 MXN",
      itemTag: "Diagnóstico: Infusión Aminoácidos & Despunte ($960)",
      desc: "Reconstruye puntas abiertas por calor sin dejar peso graso. Incluye limpieza de cuero cabelludo con arcilla blanca y corte sanitario.",
    },
  },
  ondulado: {
    forma: {
      title: "Corte Escultural de Movimiento en Seco",
      duration: "60 min en sillón · Lectura de Onda",
      price: "$780 MXN",
      itemTag: "Diagnóstico: Corte Escultural en Ondas ($780)",
      desc: "Liberamos peso en la zona media para que tu onda forme una S limpia al secar al aire, evitando el efecto triángulo o el frizz en humedad.",
    },
    luz: {
      title: "Balayage a Mano Alzada & Matiz Miel/Avellana",
      duration: "150 min en sillón · Incluye Protector",
      price: "$2,450 MXN",
      itemTag: "Diagnóstico: Balayage a Mano Alzada ($2,450)",
      desc: "Pinceladas estratégicas que acompañan la curva natural de tu onda, logrando reflejos cálidos que crecen sin marca de raíz durante cuatro meses.",
    },
    reparar: {
      title: "Gloss Botánico & Sellado Lipídico Anti-Frizz",
      duration: "70 min en sillón · Vapor Tibio 42°C",
      price: "$1,150 MXN",
      itemTag: "Diagnóstico: Gloss Botánico Anti-Frizz ($1,150)",
      desc: "Cierra la cutícula porosa con lípidos de argán y semilla de uva prensados en frío, devolviendo brillo espejo y elasticidad inmediata.",
    },
  },
  rizado: {
    forma: {
      title: "Corte Rizo por Rizo en Seco + Difusor",
      duration: "75 min en sillón · Especialista en Rulos",
      price: "$860 MXN",
      itemTag: "Diagnóstico: Corte Rizo por Rizo en Seco ($860)",
      desc: "Cortamos cada resorte en su encogimiento real antes de lavar. Definición ligera con crema botánica sin siliconas ni acabado acartonado.",
    },
    luz: {
      title: "Iluminación en Espiral Libre de Amoníaco",
      duration: "160 min en sillón · Cuidado de Enlaces",
      price: "$2,580 MXN",
      itemTag: "Diagnóstico: Iluminación en Rizos ($2,580)",
      desc: "Aclarado controlado rizo a rizo respetando la elasticidad del bucle, acompañado de mascarilla profunda de manteca de karité y camelia.",
    },
    reparar: {
      title: "Terapia Profunda de Lípidos & Vapor de Ozono",
      duration: "60 min en sillón · Hidratación Máxima",
      price: "$920 MXN",
      itemTag: "Diagnóstico: Terapia Profunda en Rizos ($920)",
      desc: "Reposición intensiva de humedad y aceites esenciales bajo vapor tibio para rizos deshidratados o procesados, devolviendo rebote suave.",
    },
  },
};

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupMenuTabs();
  setupReviewButtons();
  setupConsultationTool();
  setupOrderBuilder();
  setupWhatsAppPlaceholder();
  setupLiquidGlassSheen();

  if (!window.gsap || !window.ScrollTrigger) {
    document.body.classList.add("is-loaded");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const isDesktop = window.matchMedia("(min-width: 921px)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Smooth Scroll (Lenis solo en puntero fino; nativo en móvil) ---------- */
  let lenis = null;
  if (!reduceMotion && finePointer && window.Lenis) {
    lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href === "#" || (href === "#agenda-card" && link.hasAttribute("data-wa-trigger"))) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80 });
      });
    });
  }

  /* ---------- 2. Coreografía Principal GSAP ---------- */
  const ctx = gsap.context(() => {
    if (reduceMotion) {
      document.body.classList.add("is-loaded");
      return;
    }

    // 2a. Preloader corto + Entrada de líneas del Hero
    const alreadyLoaded = sessionStorage.getItem("navaja_loaded") === "1";
    const countEl = document.getElementById("loader-count");
    const masterTl = gsap.timeline({ defaults: { ease: "expo.out" } });

    if (!alreadyLoaded && countEl) {
      const chairObj = { val: 1 };
      masterTl
        .to(".loader__bar span", {
          scaleX: 1,
          duration: 0.9,
          ease: "power2.inOut",
        })
        .to(
          chairObj,
          {
            val: 6,
            duration: 0.9,
            ease: "power2.out",
            onUpdate: () => {
              countEl.textContent = String(Math.round(chairObj.val));
            },
          },
          0
        )
        .to(
          ".loader",
          {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.78,
            ease: "expo.inOut",
          },
          "-=0.1"
        )
        .add(() => {
          document.body.classList.add("is-loaded");
          sessionStorage.setItem("navaja_loaded", "1");
        });
    } else {
      document.body.classList.add("is-loaded");
    }

    masterTl
      .from(
        "[data-hero-line]",
        {
          yPercent: 112,
          duration: 0.9,
          stagger: 0.08,
        },
        alreadyLoaded ? 0 : "-=0.38"
      )
      .from(
        "[data-hero-fade]",
        {
          autoAlpha: 0,
          y: 20,
          duration: 0.76,
          stagger: 0.08,
          ease: "power2.out",
        },
        "-=0.48"
      );

    // 2b. Taste-Skill Moment: 'picture-develops' en fotografías editoriales
    gsap.utils.toArray("[data-develop] img").forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.07, filter: "blur(5px)" },
        {
          scale: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: img,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // 2c. Sello circular giratorio acoplado al scroll en el Hero
    gsap.to(".seal-spin", {
      rotation: 220,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    });

    // 2d. Parallax sutil en el recorte real de tijeras japonesas VG-10
    gsap.utils.toArray("[data-parallax-y]").forEach((el) => {
      const dy = Number(el.dataset.parallaxY || -24);
      gsap.to(el, {
        y: dy,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    });

    // 2e. Taste-Skill Moment: 'word-highlight' en la filosofía del estudio
    const quoteEl = document.querySelector("[data-word-reveal]");
    if (quoteEl) {
      const words = quoteEl.textContent.trim().split(/\s+/);
      quoteEl.innerHTML = words
        .map((w) => `<span class="word">${w}</span>`)
        .join(" ");

      gsap.fromTo(
        quoteEl.querySelectorAll(".word"),
        { opacity: 0.22, y: 5 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.035,
          ease: "power2.out",
          scrollTrigger: {
            trigger: quoteEl,
            start: "top 84%",
            end: "bottom 48%",
            scrub: 0.6,
          },
        }
      );
    }

    // 2f. Reveals limpios y reversibles
    gsap.utils.toArray("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 26,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });

    // 2g. CLÍMAX PINNED-CHAPTERS: Protocolo de 60 Minutos
    const stepEls = gsap.utils.toArray(".ritual-step");
    const slideEls = gsap.utils.toArray(".ritual-slide");
    const timerEl = document.getElementById("session-timer");
    const pctEl = document.getElementById("session-pct");
    const barEl = document.getElementById("session-bar");
    const noteEl = document.getElementById("session-note");

    const stageNotes = [
      "Herramienta activa: <em>Peine de carbono y lectura de caída en seco</em>",
      "Fórmula en uso: <em>Agua suavizada a 38°C y óleos prensados en frío</em>",
      "Acabado final: <em>Texturizado con acero VG-10 y movimiento natural</em>",
    ];

    function setProtocolStage(activeIdx, fillRatio) {
      stepEls.forEach((step, idx) => {
        step.classList.toggle("is-active", idx === activeIdx);
      });
      slideEls.forEach((slide, idx) => {
        slide.classList.toggle("is-visible", idx === activeIdx);
      });
      if (noteEl && noteEl.dataset.idx !== String(activeIdx)) {
        noteEl.dataset.idx = String(activeIdx);
        noteEl.innerHTML = stageNotes[activeIdx];
      }

      const clamped = Math.max(0, Math.min(1, fillRatio));
      const mins = Math.round(12 + clamped * 48);
      const pct = Math.round(25 + clamped * 75);
      if (timerEl) timerEl.textContent = `${mins} min`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (barEl) barEl.style.width = `${pct}%`;
    }

    stepEls.forEach((step, idx) => {
      step.addEventListener("click", () => {
        const ratio = idx === 0 ? 0.12 : idx === 1 ? 0.56 : 1;
        setProtocolStage(idx, ratio);
      });
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 921px)", () => {
      const st = ScrollTrigger.create({
        trigger: ".ritual-shell",
        start: "center center",
        end: () => `+=${Math.min(1350, window.innerHeight * 1.45)}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = p < 0.33 ? 0 : p < 0.66 ? 1 : 2;
          const fill = Math.min(1, p / 0.84);
          setProtocolStage(idx, fill);
        },
      });
      return () => st.kill();
    });

    mm.add("(max-width: 920px)", () => {
      stepEls.forEach((step, idx) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 74%",
          end: "bottom 42%",
          onEnter: () => setProtocolStage(idx, idx === 0 ? 0.15 : idx === 1 ? 0.58 : 1),
          onEnterBack: () => setProtocolStage(idx, idx === 0 ? 0.15 : idx === 1 ? 0.58 : 1),
        });
      });
    });

    // 2h. Cinta editorial con botón de pausa accesible (Taste-skill loop-pause)
    const marqueeTrack = document.getElementById("marquee-track");
    const pauseBtn = document.getElementById("marquee-pause");
    if (marqueeTrack) {
      const marqueeLoop = gsap.to(marqueeTrack, {
        xPercent: -50,
        duration: 26,
        ease: "none",
        repeat: -1,
      });

      let isPaused = false;
      const marqueeBox = document.querySelector(".marquee");

      marqueeBox?.addEventListener("mouseenter", () => {
        if (!isPaused) gsap.to(marqueeLoop, { timeScale: 0.25, duration: 0.35 });
      });
      marqueeBox?.addEventListener("mouseleave", () => {
        if (!isPaused) gsap.to(marqueeLoop, { timeScale: 1, duration: 0.35 });
      });

      pauseBtn?.addEventListener("click", () => {
        isPaused = !isPaused;
        pauseBtn.setAttribute("aria-pressed", String(isPaused));
        pauseBtn.textContent = isPaused ? "Reanudar" : "Pausar";
        if (isPaused) {
          marqueeLoop.pause();
        } else {
          marqueeLoop.play();
          marqueeLoop.timeScale(1);
        }
      });
    }

    /* ---------- 3. Motion Design de Puntero (Cursor, Tilt 3D, Magnético) ---------- */
    if (finePointer) {
      const cursor = document.querySelector(".cursor");
      const ring = document.querySelector(".cursor__ring");
      const dot = document.querySelector(".cursor__dot");

      if (cursor && ring && dot) {
        const rx = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3" });
        const ry = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3" });
        const dx = gsap.quickTo(dot, "x", { duration: 0.11, ease: "power3" });
        const dy = gsap.quickTo(dot, "y", { duration: 0.11, ease: "power3" });

        window.addEventListener("pointermove", (e) => {
          cursor.style.opacity = "1";
          rx(e.clientX);
          ry(e.clientY);
          dx(e.clientX);
          dy(e.clientY);
        });

        window.addEventListener("pointerleave", () => {
          cursor.style.opacity = "0";
        });

        document
          .querySelectorAll(
            "a, button, .ritual-step, .product-card, .menu-card"
          )
          .forEach((interactive) => {
            interactive.addEventListener("pointerenter", () =>
              cursor.classList.add("is-hovered")
            );
            interactive.addEventListener("pointerleave", () =>
              cursor.classList.remove("is-hovered")
            );
          });
      }

      if (isDesktop) {
        document.querySelectorAll("[data-magnetic]").forEach((btn) => {
          const xTo = gsap.quickTo(btn, "x", { duration: 0.34, ease: "power3" });
          const yTo = gsap.quickTo(btn, "y", { duration: 0.34, ease: "power3" });

          btn.addEventListener("pointermove", (e) => {
            const r = btn.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.28);
          });

          btn.addEventListener("pointerleave", () => {
            xTo(0);
            yTo(0);
          });
        });

        document.querySelectorAll("[data-tilt]").forEach((card) => {
          const rotY = gsap.quickTo(card, "rotationY", {
            duration: 0.45,
            ease: "power2.out",
          });
          const rotX = gsap.quickTo(card, "rotationX", {
            duration: 0.45,
            ease: "power2.out",
          });

          card.addEventListener("pointermove", (e) => {
            const r = card.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            rotY(nx * 5.5);
            rotX(-ny * 5.5);
          });

          card.addEventListener("pointerleave", () => {
            rotY(0);
            rotX(0);
          });
        });
      }
    }
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  window.addEventListener("beforeunload", () => ctx.revert());
});

/* ==========================================================================
   Helpers de UI, Diagnóstico Capilar & Solicitud de Cita por WhatsApp
   ========================================================================== */

let syncGlobalOrderMessage = () => {};

function setupConsultationTool() {
  const texBtns = Array.from(document.querySelectorAll("[data-texture]"));
  const goalBtns = Array.from(document.querySelectorAll("[data-goal]"));
  const durEl = document.getElementById("rec-duration");
  const priceEl = document.getElementById("rec-price");
  const titleEl = document.getElementById("rec-title");
  const descEl = document.getElementById("rec-desc");
  const applyBtn = document.getElementById("rec-apply-btn");
  const resultBox = document.getElementById("consult-result");

  if (!texBtns.length || !goalBtns.length) return;

  function renderRecommendation() {
    const rec = CONSULT_MATRIX[state.texture]?.[state.goal];
    if (!rec) return;

    if (durEl) durEl.textContent = rec.duration;
    if (priceEl) priceEl.textContent = rec.price;
    if (titleEl) titleEl.textContent = rec.title;
    if (descEl) descEl.textContent = rec.desc;

    if (applyBtn) {
      const alreadyIn = state.customItems.has(rec.itemTag);
      applyBtn.textContent = alreadyIn
        ? "✓ Diagnóstico cargado en tu solicitud (Ver abajo)"
        : "Cargar este diagnóstico en mi WhatsApp";
    }

    if (
      resultBox &&
      window.gsap &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        resultBox,
        { autoAlpha: 0.55, y: 6 },
        { autoAlpha: 1, y: 0, duration: 0.26, ease: "power2.out" }
      );
    }
  }

  texBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.texture = btn.dataset.texture || "lacio";
      texBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderRecommendation();
    });
  });

  goalBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.goal = btn.dataset.goal || "forma";
      goalBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderRecommendation();
    });
  });

  applyBtn?.addEventListener("click", () => {
    const rec = CONSULT_MATRIX[state.texture]?.[state.goal];
    if (!rec) return;

    // Eliminar diagnósticos previos para no duplicar si cambió de opción
    Array.from(state.customItems).forEach((item) => {
      if (item.startsWith("Diagnóstico:")) state.customItems.delete(item);
    });

    state.customItems.add(rec.itemTag);
    syncGlobalOrderMessage();
    renderRecommendation();

    const agendaCard = document.getElementById("agenda-card");
    agendaCard?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function setupOrderBuilder() {
  const orderCards = Array.from(document.querySelectorAll("[data-order-item]"));
  const summaryEl = document.getElementById("wa-order-summary");
  const btnLabelEl = document.getElementById("wa-btn-label");
  const presets = Array.from(document.querySelectorAll(".wa-preset"));

  syncGlobalOrderMessage = function syncOrderMessage() {
    if (state.customItems.size === 0) {
      if (summaryEl) {
        summaryEl.textContent =
          "Usa el diagnóstico de arriba, toca cualquier servicio de la carta o elige un horario preferido aquí abajo:";
      }
      if (btnLabelEl)
        btnLabelEl.textContent = "Confirmar disponibilidad por WhatsApp";
      return;
    }

    const list = Array.from(state.customItems).join(", ");
    state.selectedMessage = `Hola Navaja & Lino, me gustaría agendar cita para: ${list}.`;
    presets.forEach((p) => p.classList.remove("is-selected"));

    if (summaryEl) {
      summaryEl.innerHTML = `Servicios seleccionados (${state.customItems.size}): <strong>${list}</strong>`;
    }
    if (btnLabelEl) {
      btnLabelEl.textContent = `Solicitar cita (${state.customItems.size}) por WhatsApp`;
    }
  };

  orderCards.forEach((card) => {
    card.addEventListener("click", () => {
      const itemName = card.dataset.orderItem;
      if (!itemName) return;

      const addBtn = card.querySelector(".product-card__add");
      if (state.customItems.has(itemName)) {
        state.customItems.delete(itemName);
        card.classList.remove("is-added");
        if (addBtn) addBtn.textContent = "+ Incluir en mi cita";
      } else {
        state.customItems.add(itemName);
        card.classList.add("is-added");
        if (addBtn) addBtn.textContent = "✓ Incluido en tu cita";
      }

      syncGlobalOrderMessage();
    });
  });
}

function setupLiquidGlassSheen() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".glass-sheen").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    drawer.hidden = isOpen;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

function setupMenuTabs() {
  const tabs = Array.from(document.querySelectorAll(".menu-tab"));
  const cards = Array.from(document.querySelectorAll(".menu-card"));
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter || "all";

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });

      if (
        window.gsap &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const visible = cards.filter((c) => !c.hidden);
        gsap.fromTo(
          visible,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.34,
            stagger: 0.05,
            ease: "power2.out",
          }
        );
      }

      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    });
  });
}

function setupReviewButtons() {
  const rail = document.getElementById("reviews-track");
  const prev = document.getElementById("rev-prev");
  const next = document.getElementById("rev-next");
  if (!rail || !prev || !next) return;

  const step = () => Math.min(360, rail.clientWidth * 0.85);

  prev.addEventListener("click", () => {
    rail.scrollBy({ left: -step(), behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    rail.scrollBy({ left: step(), behavior: "smooth" });
  });
}

function setupWhatsAppPlaceholder() {
  const presets = Array.from(document.querySelectorAll(".wa-preset"));
  const triggers = Array.from(document.querySelectorAll("[data-wa-trigger]"));
  const toast = document.getElementById("wa-toast");
  const toastMsg = document.getElementById("wa-toast-msg");
  const toastClose = document.getElementById("wa-toast-close");

  presets.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.customItems.clear();
      document
        .querySelectorAll(".product-card.is-added, .menu-card.is-added")
        .forEach((c) => {
          c.classList.remove("is-added");
          const addBtn = c.querySelector(".product-card__add");
          if (addBtn) addBtn.textContent = "+ Incluir en mi cita";
        });
      syncGlobalOrderMessage();

      presets.forEach((p) => p.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      state.selectedMessage = btn.dataset.msg || state.selectedMessage;
    });
  });

  let hideTimer = null;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const originLabel = trigger.dataset.waTrigger || "Agenda";
      const previewUrl = `https://wa.me/${WA_PHONE_PLACEHOLDER}?text=${encodeURIComponent(
        state.selectedMessage
      )}`;

      if (toast && toastMsg) {
        toastMsg.textContent = `«${state.selectedMessage}» (${originLabel}) → ${previewUrl}`;
        toast.hidden = false;

        if (
          window.gsap &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          gsap.fromTo(
            toast,
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" }
          );
        }

        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
          toast.hidden = true;
        }, 7000);
      }
    });
  });

  toastClose?.addEventListener("click", () => {
    if (toast) toast.hidden = true;
    clearTimeout(hideTimer);
  });
}
