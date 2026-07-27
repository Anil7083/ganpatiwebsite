/* ==========================================================================
   SHREE SIDDHIVINAYAK UTSAV — script.js
   Vanilla JS. No dependencies.
   ========================================================================== */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ------------------------------------------------------------------
       LOADER — animated progress + manual button close
    ------------------------------------------------------------------ */
    (() => {
      const loader = document.getElementById("loader");
      if (!loader) return;

      const fill = document.getElementById("loaderBarFill");
      const pctLabel = document.getElementById("loaderPct");
      const splashClose = document.getElementById("splashClose");
      document.body.style.overflow = "hidden";

      let progress = 0;
      let finished = false;
      const START_DELAY = 600;
      const MIN_STEP = 0.28;
      const MAX_STEP_FACTOR = 0.055;

      function setProgress(p) {
        progress = Math.min(p, 100);
        if (fill) fill.style.width = progress + "%";
        if (pctLabel) pctLabel.textContent = Math.round(progress) + "%";
      }

      function step() {
        if (finished) return;
        const remaining = 100 - progress;
        progress += Math.max(remaining * MAX_STEP_FACTOR, MIN_STEP);
        setProgress(progress);

        if (progress >= 100) {
          finished = true;
          return;
        }
        requestAnimationFrame(step);
      }

      function revealSite() {
        if (loader.classList.contains("wiping")) return;
        const closeUp = () => {
          loader.classList.add("wiping");
          document.body.style.overflow = "";
          loader.addEventListener("animationend", finalize, { once: true });
          setTimeout(finalize, 1600);
        };
        closeUp();
      }

      let finalized = false;
      function finalize() {
        if (finalized) return;
        finalized = true;
        loader.classList.add("hidden");
        setTimeout(() => loader.remove(), 600);
      }

      setTimeout(() => {
        requestAnimationFrame(step);
      }, START_DELAY);

       if (splashClose) {
         splashClose.addEventListener("click", () => {
           if (!finished) {
             finished = true;
             setProgress(100);
           }
           revealSite();
         });
       }
    })();

  /* ------------------------------------------------------------------
     SCROLL PROGRESS BAR
  ------------------------------------------------------------------ */
  const scrollBar = document.getElementById("scrollBar");
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollBar) scrollBar.style.width = pct + "%";
  }

  /* ------------------------------------------------------------------
     NAVBAR SHRINK + HAMBURGER
  ------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const navOverlay = document.getElementById("navOverlay");

  function updateNavbar() {
    if (window.scrollY > 60) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }

  function closeNav() {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    if (navOverlay) navOverlay.classList.remove("open");
  }

  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
    if (navOverlay) navOverlay.classList.toggle("open", open);
  });

  navLinks.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", closeNav);
  });

  if (navOverlay) {
    navOverlay.addEventListener("click", closeNav);
  }

   /* ------------------------------------------------------------------
      PARALLAX SCROLL EFFECT
   ------------------------------------------------------------------ */
   const heroImg = document.querySelector(".hero-img");
   const heroOverlay = document.querySelector(".hero-overlay");
   const heroGan = document.querySelector(".hero-ganesha");
   const glow1 = document.querySelector(".glow-1");
   const glow2 = document.querySelector(".glow-2");

   function updateParallax() {
     if (window.scrollY > window.innerHeight) return;
     const factor = window.scrollY / window.innerHeight;
     if (heroImg) heroImg.style.transform = `translateY(${factor * 60}px) scale(${1 - factor * 0.1})`;
     if (heroOverlay) heroOverlay.style.transform = `translateY(${factor * 40}px)`;
     if (heroGan) heroGan.style.transform = `translate(-50%, calc(-50% - ${factor * 120}px)) rotate(${factor * 3}deg)`;
     if (glow1) glow1.style.transform = `translate(${30 + factor * 40}px, ${-20 + factor * 30}px)`;
     if (glow2) glow2.style.transform = `translate(${-30 - factor * 40}px, ${20 - factor * 30}px)`;
   }

   let parallaxTicking = false;
   window.addEventListener("scroll", () => {
     if (!parallaxTicking && !prefersReducedMotion) {
       requestAnimationFrame(() => {
         updateParallax();
         parallaxTicking = false;
       });
       parallaxTicking = true;
     }
   });

   /* ------------------------------------------------------------------
      COMBINED SCROLL HANDLER (rAF throttled)
   ------------------------------------------------------------------ */
   let scrollTicking = false;
   window.addEventListener("scroll", () => {
     if (!scrollTicking) {
       requestAnimationFrame(() => {
         updateScrollProgress();
         updateNavbar();
         scrollTicking = false;
       });
       scrollTicking = true;
     }
   });
  updateScrollProgress();
  updateNavbar();

  /* ------------------------------------------------------------------
     CURSOR GLOW
  ------------------------------------------------------------------ */
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.matchMedia("(hover:hover)").matches) {
    window.addEventListener("pointermove", (e) => {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    });
  }

    /* ------------------------------------------------------------------
       INTERSECTION OBSERVER REVEAL ANIMATIONS
    ------------------------------------------------------------------ */
    const revealEls = document.querySelectorAll(".section .reveal-up, .reveal-left, .reveal-right, .about-visual, .about-copy, .video-frame, .rsvp-intro, .rsvp-form");
    const gridItems = document.querySelectorAll(".tl-item, .gallery-item, .darshan-card, .person-card, .contact-card, .donate-card, .map-wrap, .site-footer");

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains("reveal-up") || entry.target.classList.contains("reveal-left") || entry.target.classList.contains("reveal-right") || entry.target.classList.contains("about-visual") || entry.target.classList.contains("about-copy") || entry.target.classList.contains("video-frame") || entry.target.classList.contains("rsvp-intro") || entry.target.classList.contains("rsvp-form")) {
              entry.target.style.transitionDelay = (idx % 6) * 0.08 + "s";
            }
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
      revealEls.forEach(el => io.observe(el));

      const gridIO = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            const parent = entry.target.parentElement;
            const siblings = Array.from(parent.querySelectorAll(".tl-item, .gallery-item, .darshan-card, .person-card, .contact-card, .donate-card, .map-wrap, .site-footer"));
            const index = siblings.indexOf(entry.target);
            entry.target.style.transitionDelay = (index % 6) * 0.1 + "s";
            entry.target.classList.add("in-view");
            gridIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
      gridItems.forEach(el => gridIO.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add("in-view"));
      gridItems.forEach(el => el.classList.add("in-view"));
    }

  /* ------------------------------------------------------------------
     COUNTDOWN TIMER — targets Ganesh Sthapana Muhurat
  ------------------------------------------------------------------ */
  const TARGET_DATE = new Date("2026-09-14T07:15:00+05:30").getTime();
  const dEl = document.getElementById("cd-days");
  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-mins");
  const sEl = document.getElementById("cd-secs");

  function pad(n) { return String(n).padStart(2, "0"); }

  function tickCountdown() {
    const now = Date.now();
    let diff = TARGET_DATE - now;
    const isComplete = diff <= 0;

    if (isComplete) {
      if (dEl) { dEl.textContent = "🎉"; dEl.style.animation = "none"; }
      if (hEl) { hEl.textContent = "🙏"; hEl.style.animation = "none"; }
      if (mEl) { mEl.textContent = "🎊"; mEl.style.animation = "none"; }
      if (sEl) { sEl.textContent = "🎈"; sEl.style.animation = "none"; }
      document.querySelector(".countdown")?.classList.add("countdown-done");
      return;
    }

    diff = Math.max(diff, 0);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    if (dEl) dEl.textContent = pad(days);
    if (hEl) hEl.textContent = pad(hours);
    if (mEl) mEl.textContent = pad(mins);
    if (sEl) sEl.textContent = pad(secs);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

   /* ------------------------------------------------------------------
      MAGNETIC BUTTONS
   ------------------------------------------------------------------ */
   if (!prefersReducedMotion && window.matchMedia("(hover:hover)").matches) {
     document.querySelectorAll(".magnetic").forEach(btn => {
       btn.addEventListener("mousemove", (e) => {
         const rect = btn.getBoundingClientRect();
         const x = e.clientX - rect.left - rect.width / 2;
         const y = e.clientY - rect.top - rect.height / 2;
         btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
       });
       btn.addEventListener("mouseleave", () => {
         btn.style.transform = "";
       });
     });
   }

   /* ------------------------------------------------------------------
      COUNTER ANIMATION FOR STATS
   ------------------------------------------------------------------ */
   function animateCounters() {
     document.querySelectorAll(".counter").forEach(el => {
       if (el.dataset.animated) return;
       const target = parseInt(el.dataset.target, 10);
       const duration = 2000;
       const start = performance.now();
       el.dataset.animated = "true";

       function tick(now) {
         const elapsed = now - start;
         const progress = Math.min(elapsed / duration, 1);
         const eased = 1 - Math.pow(1 - progress, 3);
         el.textContent = Math.round(target * eased);
         if (progress < 1) requestAnimationFrame(tick);
       }
       requestAnimationFrame(tick);
     });
   }

   if (!prefersReducedMotion) {
     const counterIO = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           animateCounters();
           counterIO.disconnect();
         }
       });
     }, { threshold: 0.5 });
     document.querySelectorAll(".counter").forEach(el => counterIO.observe(el));
   }

   /* ------------------------------------------------------------------
      TYPEWRITER EFFECT FOR QUOTE
   ------------------------------------------------------------------ */
   document.querySelectorAll(".quote").forEach(q => {
     const text = q.textContent.replace("“", "").replace("”", "").trim();
     q.innerHTML = `<span class="quote-mark" aria-hidden="true">&#8220;</span> <span class="typewriter" aria-label="${text}"></span><span class="quote-mark" aria-hidden="true">&#8221;</span>`;
     const tw = q.querySelector(".typewriter");
     let i = 0;
     function type() {
       if (i < text.length) {
         tw.textContent += text.charAt(i);
         i++;
         setTimeout(type, 35 + Math.random() * 40);
       }
     }
     const quoteIO = new IntersectionObserver((entries) => {
       if (entries[0].isIntersecting) {
         setTimeout(type, 600);
         quoteIO.disconnect();
       }
     }, { threshold: 0.5 });
     quoteIO.observe(q);
   });

   /* ------------------------------------------------------------------
      LETTER CASCADE FOR MANTRA
   ------------------------------------------------------------------ */
   document.querySelectorAll(".card-mantra").forEach(el => {
     const text = el.textContent;
     el.innerHTML = text.split("").map((ch, i) =>
       `<span class="char" style="animation-delay:${2.1 + i * 0.04}s">${ch === " " ? "&nbsp;" : ch}</span>`
     ).join("");
   });

   /* ------------------------------------------------------------------
      3D TILT + GLARE ON GLASS CARDS
   ------------------------------------------------------------------ */
   if (!prefersReducedMotion && window.matchMedia("(hover:hover)").matches) {
     document.querySelectorAll(".glass-card").forEach(card => {
       card.addEventListener("mousemove", (e) => {
         const rect = card.getBoundingClientRect();
         const x = (e.clientX - rect.left) / rect.width;
         const y = (e.clientY - rect.top) / rect.height;
         const tiltX = (0.5 - y) * 14;
         const tiltY = (x - 0.5) * 14;
         card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02,1.02,1.02)`;
         card.style.setProperty("--glare-x", (x * 100) + "%");
         card.style.setProperty("--glare-y", (y * 100) + "%");
       });
       card.addEventListener("mouseleave", () => {
         card.style.transform = "";
         card.style.setProperty("--glare-x", "50%");
         card.style.setProperty("--glare-y", "50%");
       });
     });
   }

   /* ------------------------------------------------------------------
      RIPPLE WAVE ON BUTTONS
   ------------------------------------------------------------------ */
   document.querySelectorAll(".btn").forEach(btn => {
     btn.addEventListener("click", function(e) {
       const rect = this.getBoundingClientRect();
       const ripple = document.createElement("span");
       ripple.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,0.4);transform:scale(0);pointer-events:none;left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;width:0;height:0;`;
       this.appendChild(ripple);
       ripple.animate([
         { transform: "scale(0)", opacity: 1 },
         { transform: "scale(4)", opacity: 0 }
       ], { duration: 700, easing: "ease-out" }).onfinish = () => ripple.remove();
     });
   });

   /* ------------------------------------------------------------------
      FLOATING PETALS — canvas particle system
   ------------------------------------------------------------------ */
  const canvas = document.getElementById("petalCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let W, H, petals;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    const PETAL_COLORS = ["#FF8C00", "#D4AF37", "#C62828"];
    const PETAL_COUNT = window.innerWidth < 700 ? 14 : 26;
    const EMBER_COUNT = window.innerWidth < 700 ? 8 : 16;
    const EMBER_COLORS = ["#FFD873", "#FFB74D", "#FF8C00", "#FFF8E7"];

    function makePetal() {
      return {
        x: Math.random() * W,
        y: Math.random() * -H,
        r: 4 + Math.random() * 5,
        speedY: 0.4 + Math.random() * 0.8,
        speedX: Math.random() * 0.6 - 0.3,
        rot: Math.random() * 360,
        rotSpeed: Math.random() * 1.4 - 0.7,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        sway: Math.random() * Math.PI * 2
      };
    }
    petals = Array.from({ length: PETAL_COUNT }, makePetal);

    function makeEmber() {
      return {
        x: Math.random() * W,
        y: H + Math.random() * 100,
        r: 1.5 + Math.random() * 2.5,
        speedY: -(0.3 + Math.random() * 0.7),
        speedX: Math.random() * 0.4 - 0.2,
        color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
        life: 1,
        decay: 0.002 + Math.random() * 0.004,
        twinkle: Math.random() * Math.PI * 2
      };
    }
    let embers = Array.from({ length: EMBER_COUNT }, makeEmber);

    function drawEmber(e) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, e.life) * 0.9;
      ctx.fillStyle = e.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = e.color;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    let lastTime = 0;
    function animatePetals(time) {
      if (time - lastTime > 30) {
        ctx.clearRect(0, 0, W, H);
        petals.forEach(p => {
          p.sway += 0.02;
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.sway) * 0.4;
          p.rot += p.rotSpeed;
          if (p.y > H + 20) {
            p.y = -20;
            p.x = Math.random() * W;
          }
          drawPetal(p);
        });
        embers.forEach(e => {
          e.y += e.speedY;
          e.x += e.speedX + Math.sin(e.twinkle) * 0.3;
          e.twinkle += 0.05;
          e.life -= e.decay;
          if (e.life <= 0 || e.y < -20) {
            Object.assign(e, makeEmber());
          }
          drawEmber(e);
        });
        lastTime = time;
      }
      requestAnimationFrame(animatePetals);
    }
    requestAnimationFrame(animatePetals);
  }

  /* ------------------------------------------------------------------
     GALLERY LIGHTBOX
  ------------------------------------------------------------------ */
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbCaption = document.getElementById("lbCaption");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const item = galleryItems[index];
    const img = item.querySelector("img");
    lbImage.src = img.src.replace(/w=\d+/, "w=1400");
    lbImage.alt = img.alt;
    lbCaption.textContent = item.dataset.caption || img.alt;
    lightbox.classList.remove("is-closed");
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.add("is-closed");
    document.body.style.overflow = "";
  }
  function showRelative(step) {
    currentIndex = (currentIndex + step + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener("click", () => openLightbox(idx));
  });
  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => showRelative(-1));
  lbNext.addEventListener("click", () => showRelative(1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("is-closed")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showRelative(-1);
    if (e.key === "ArrowRight") showRelative(1);
  });

  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 50) showRelative(diff > 0 ? -1 : 1);
  });

   /* ------------------------------------------------------------------
      VIDEO PLAY
   ------------------------------------------------------------------ */
   const playBtn = document.getElementById("playBtn");
   const videoEmbed = document.getElementById("videoEmbed");
    if (playBtn && videoEmbed) {
      playBtn.addEventListener("click", () => {
        const videoId = videoEmbed.dataset.videoId;
        if (!videoId) {
          console.warn("No videoId found on #videoEmbed");
          return;
        }
        window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`, "_blank", "noopener");
      });
    } else {
     console.warn("Video elements not found:", { playBtn, videoEmbed });
   }

  /* ------------------------------------------------------------------
     RSVP FORM VALIDATION
  ------------------------------------------------------------------ */
  const rsvpForm = document.getElementById("rsvpForm");
  const successPopup = document.getElementById("successPopup");
  const closeSuccess = document.getElementById("closeSuccess");

  function setError(input, message) {
    const row = input.closest(".form-row");
    const err = row.querySelector(".form-error");
    if (message) {
      row.classList.add("invalid");
      err.textContent = message;
    } else {
      row.classList.remove("invalid");
      err.textContent = "";
    }
  }

  function validateField(input) {
    const value = input.value.trim();
    if (input.hasAttribute("required") && !value) {
      setError(input, "This field is required.");
      return false;
    }
    if (input.type === "email" && value) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!ok) { setError(input, "Enter a valid email address."); return false; }
    }
    if (input.type === "tel" && value) {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 10) { setError(input, "Enter a valid mobile number."); return false; }
    }
    if (input.type === "number" && value) {
      const n = Number(value);
      if (n < 1 || n > 20) { setError(input, "Guests must be between 1 and 20."); return false; }
    }
    const formRow = input.closest(".form-row");
    if (formRow) {
      formRow.classList.add("shake");
      setTimeout(() => formRow.classList.remove("shake"), 500);
    }
    setError(input, "");
    return true;
  }

  if (rsvpForm) {
    rsvpForm.querySelectorAll("input[required]").forEach(input => {
      input.addEventListener("blur", () => validateField(input));
    });

    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const requiredInputs = rsvpForm.querySelectorAll("input[required]");
      let allValid = true;
      requiredInputs.forEach(input => { if (!validateField(input)) allValid = false; });

      if (!allValid) {
        const firstInvalid = rsvpForm.querySelector(".invalid input, .invalid textarea");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const submitBtn = rsvpForm.querySelector(".form-submit");
      submitBtn.style.opacity = "0.7";
      submitBtn.querySelector("span").textContent = "Sending...";

      setTimeout(() => {
        submitBtn.style.opacity = "1";
        submitBtn.querySelector("span").textContent = "Send RSVP";
        rsvpForm.reset();
        successPopup.classList.remove("is-closed");
        document.body.style.overflow = "hidden";
        popupX.focus();
      }, 900);
    });
  }

  function closePopup() {
    successPopup.classList.add("is-closed");
    document.body.style.overflow = "";
  }

  if (closeSuccess) {
    closeSuccess.addEventListener("click", closePopup);
  }
  const popupX = document.getElementById("popupX");
  if (popupX) {
    popupX.addEventListener("click", closePopup);
  }
  if (successPopup) {
    successPopup.addEventListener("click", (e) => {
      if (e.target === successPopup) {
        closePopup();
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (successPopup && !successPopup.classList.contains("is-closed")) {
        closePopup();
      } else if (navLinks && navLinks.classList.contains("open")) {
        closeNav();
      }
    }
  });

  /* ------------------------------------------------------------------
     SOCIAL SHARE
  ------------------------------------------------------------------ */
  document.querySelectorAll(".share-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const url = window.location.href;
      const text = "You're invited to our Ganesh Chaturthi celebration! Join us:";
      const type = btn.dataset.share;

      if (navigator.share && (type === "whatsapp" || type === "instagram")) {
        try {
          await navigator.share({ title: "Ganesh Chaturthi Invitation", text, url });
          return;
        } catch (err) { /* user cancelled — fall through */ }
      }

      if (type === "whatsapp") {
        window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`, "_blank", "noopener");
      } else if (type === "facebook") {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank", "noopener");
      } else if (type === "instagram") {
        navigator.clipboard?.writeText(url);
        alert("Link copied! Paste it into your Instagram story or bio.");
      } else if (type === "copy") {
        try {
          await navigator.clipboard.writeText(url);
          btn.textContent = "\u2713";
          setTimeout(() => { btn.innerHTML = "&#128279;"; }, 1500);
        } catch (err) {
          alert(url);
        }
      }
    });
  });

  /* ------------------------------------------------------------------
     DONATE BUTTON (placeholder action)
  ------------------------------------------------------------------ */
  const donateBtn = document.querySelector(".donate-btn");
  if (donateBtn) {
    donateBtn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Thank you for your generosity! Please scan the QR code above or use the UPI ID to complete your contribution.");
    });
  }

  /* ------------------------------------------------------------------
     BACK TO TOP
  ------------------------------------------------------------------ */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------
     MUSIC PLAYER (uses Web Audio oscillator chime as a safe placeholder
     — no external audio file dependency)
  ------------------------------------------------------------------ */
  const musicToggle = document.getElementById("musicToggle");
  const musicPanel = document.getElementById("musicPanel");
  const musicPlayPause = document.getElementById("musicPlayPause");
  const musicVolume = document.getElementById("musicVolume");
  const musicMute = document.getElementById("musicMute");

  let audioCtx = null;
  let oscillators = [];
  let gainNode = null;
  let isPlaying = false;
  let previousVolume = 0.6;

  function ensureAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      gainNode = audioCtx.createGain();
      gainNode.gain.value = (musicVolume ? musicVolume.value / 100 : 0.6);
      gainNode.connect(audioCtx.destination);
    }
  }

  function startAmbientTone() {
    ensureAudioContext();
    const notes = [261.63, 329.63, 392.0]; // simple bell-like triad, evokes temple bells
    oscillators = notes.map((freq, i) => {
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      const noteGain = audioCtx.createGain();
      noteGain.gain.value = 0.18 / (i + 1);
      osc.connect(noteGain);
      noteGain.connect(gainNode);
      osc.start();
      return osc;
    });
    isPlaying = true;
    musicPlayPause.innerHTML = "&#10073;&#10073;";
    musicPlayPause.setAttribute("aria-label", "Pause music");
  }

  function stopAmbientTone() {
    oscillators.forEach(osc => { try { osc.stop(); } catch (e) {} });
    oscillators = [];
    isPlaying = false;
    musicPlayPause.innerHTML = "&#9658;";
    musicPlayPause.setAttribute("aria-label", "Play devotional music");
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      const open = musicPanel.classList.toggle("open");
      musicToggle.setAttribute("aria-expanded", String(open));
      musicToggle.setAttribute("aria-label", open ? "Close music player controls" : "Open music player controls");
    });
  }
  if (musicPlayPause) {
    musicPlayPause.addEventListener("click", () => {
      if (isPlaying) stopAmbientTone(); else startAmbientTone();
    });
  }
  if (musicVolume) {
    musicVolume.addEventListener("input", () => {
      const v = musicVolume.value / 100;
      previousVolume = v;
      if (gainNode) gainNode.gain.value = v;
    });
  }
  if (musicMute) {
    musicMute.addEventListener("click", () => {
      if (!gainNode) return;
      if (gainNode.gain.value > 0) {
        previousVolume = gainNode.gain.value;
        gainNode.gain.value = 0;
        musicMute.innerHTML = "&#128263;";
      } else {
        gainNode.gain.value = previousVolume || 0.6;
        musicMute.innerHTML = "&#128266;";
      }
    });
  }

  /* ------------------------------------------------------------------
     IMAGE BLUR PLACEHOLDER
  ------------------------------------------------------------------ */
  document.querySelectorAll(".img-placeholder img").forEach(img => {
    if (img.complete && img.naturalWidth) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"), { once: true });
    }
  });

  /* ------------------------------------------------------------------
     KEYBOARD TRAP — lightbox + success popup
  ------------------------------------------------------------------ */
  function trapFocus(container, focusableSelector) {
    const focusable = Array.from(container.querySelectorAll(focusableSelector)).filter(el => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    container.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    first.focus();
  }

  const lightboxEl = document.getElementById("lightbox");
  if (lightboxEl) {
    lightboxEl.addEventListener("transitionend", () => {
      if (!lightboxEl.classList.contains("is-closed")) {
        trapFocus(lightboxEl, "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
      }
    });
  }

  const successPopupEl = document.getElementById("successPopup");
  if (successPopupEl) {
    const observer = new MutationObserver(() => {
      if (!successPopupEl.classList.contains("is-closed")) {
        trapFocus(successPopupEl, "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
      }
    });
    observer.observe(successPopupEl, { attributes: true, attributeFilter: ["class"] });
  }

})();