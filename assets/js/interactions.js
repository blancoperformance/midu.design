document.addEventListener("DOMContentLoaded", () => {
  // Inicializa ícones do Lucide
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // 1. CÓPIA RÁPIDA DE CORES
  const swatches = document.querySelectorAll(".color-swatch");
  swatches.forEach(swatch => {
    swatch.addEventListener("click", () => {
      const hex = swatch.getAttribute("data-color");
      navigator.clipboard.writeText(hex).then(() => {
        // Mostra tooltip
        let tooltip = swatch.querySelector(".swatch-tooltip");
        if (!tooltip) {
          tooltip = document.createElement("div");
          tooltip.className = "swatch-tooltip";
          tooltip.innerText = "Copiado!";
          swatch.appendChild(tooltip);
        }
        tooltip.classList.add("show");
        setTimeout(() => {
          tooltip.classList.remove("show");
        }, 1500);
      });
    });
  });

  // 2. SIMULADOR DE RESOLUÇÃO DE VIEWPORT E ALTERNADOR DE ABAS DE CÓDIGO
  const deviceWrappers = document.querySelectorAll(".device-wrapper");
  deviceWrappers.forEach(wrapper => {
    const controls = wrapper.querySelectorAll(".viewport-btn");
    const container = wrapper.querySelector(".viewport-container");
    
    controls.forEach(btn => {
      btn.addEventListener("click", () => {
        // Remove active from sibling buttons
        controls.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const mode = btn.getAttribute("data-viewport");
        if (mode === "desktop") {
          container.style.width = "100%";
        } else if (mode === "tablet") {
          container.style.width = "810px";
        } else if (mode === "mobile") {
          container.style.width = "390px";
        }
      });
    });

    // Alternador de abas (Visualização vs Código)
    const tabBtns = wrapper.querySelectorAll(".tab-btn");
    const previewPane = wrapper.querySelector(".pane-preview");
    const codePane = wrapper.querySelector(".pane-code");

    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const tab = btn.getAttribute("data-tab");
        if (tab === "preview") {
          previewPane.style.display = "block";
          codePane.style.display = "none";
        } else {
          previewPane.style.display = "none";
          codePane.style.display = "block";
        }
      });
    });
  });

  // 3. PLAYGROUND DE TIPOGRAFIA INTERATIVO
  const typoInput = document.getElementById("typo-playground-input");
  if (typoInput) {
    const specimens = document.querySelectorAll(".typo-specimen-text");
    typoInput.addEventListener("input", (e) => {
      const text = e.target.value.trim() || "Exemplo de Texto do Specimen";
      specimens.forEach(spec => {
        // Se houver um span com a escala responsiva, preserva a marcação ou atualiza o texto interno
        const textSpan = spec.querySelector(".live-text-inner") || spec;
        textSpan.innerText = text;
      });
    });
  }

  // 4. CONTROLES DE REPLAY PARA ANIMAÇÕES
  // Word-by-word reveal
  const replayWordBtn = document.getElementById("replay-word-reveal");
  const wordRevealContainer = document.getElementById("word-reveal-demo");
  if (replayWordBtn && wordRevealContainer) {
    const originalText = wordRevealContainer.innerText.trim();
    
    function initWordReveal() {
      wordRevealContainer.innerHTML = "";
      wordRevealContainer.classList.remove("active");
      const words = originalText.split(" ");
      words.forEach((word, index) => {
        const span = document.createElement("span");
        span.className = "word";
        span.innerText = word;
        span.style.transitionDelay = `${index * 60}ms`;
        wordRevealContainer.appendChild(span);
      });
      
      // Forçar reflow
      void wordRevealContainer.offsetWidth;
      wordRevealContainer.classList.add("active");
    }

    replayWordBtn.addEventListener("click", initWordReveal);
    initWordReveal(); // Inicia no load
  }

  // Easing Curves & Appear timelines
  const replayAppearBtn = document.getElementById("replay-appear-timelines");
  if (replayAppearBtn) {
    const tracks = document.querySelectorAll(".timeline-progress");
    
    function triggerAppearTimelines() {
      tracks.forEach(track => {
        track.classList.remove("active");
        void track.offsetWidth; // Reflow
        track.classList.add("active");
      });
    }

    replayAppearBtn.addEventListener("click", triggerAppearTimelines);
    triggerAppearTimelines(); // Inicia no load
  }

  // 3D Rotate headings
  const replayRotate3dBtn = document.getElementById("replay-3d-rotate");
  const rotatePrimary = document.querySelector(".rotate-3d-primary");
  const rotateSecondary = document.querySelector(".rotate-3d-secondary");
  if (replayRotate3dBtn && rotatePrimary && rotateSecondary) {
    function trigger3dRotation() {
      rotatePrimary.classList.remove("active");
      rotateSecondary.classList.remove("active");
      void rotatePrimary.offsetWidth; // Reflow
      rotatePrimary.classList.add("active");
      rotateSecondary.classList.add("active");
    }
    replayRotate3dBtn.addEventListener("click", trigger3dRotation);
    trigger3dRotation(); // Inicia no load
  }

  // 5. CARD DE SERVIÇO 3D (PARALLAX TILT EFFECT)
  const serviceCards = document.querySelectorAll(".parallax-service-card");
  serviceCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside the element
      const y = e.clientY - rect.top;  // y position inside the element
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation angles (max 10 degrees)
      const rotateY = ((x - centerX) / centerX) * 8;
      const rotateX = -((y - centerY) / centerY) * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    });
  });

  // 6. SCROLL-TRIGGERED REVEAL (INTERSECTION OBSERVER)
  const revealElements = document.querySelectorAll(".scroll-reveal-box");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      } else {
        // Remove active class when out of view to allow re-triggering in documentation
        entry.target.classList.remove("active");
      }
    });
  }, {
    threshold: 0.1
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 7. FAQ ACCORDION INTERACTIVES
  const faqItems = document.querySelectorAll(".faq-accordion-item");
  faqItems.forEach(item => {
    const trigger = item.querySelector(".faq-question-container");
    const answer = item.querySelector(".faq-answer");
    const plusIcon = item.querySelector(".faq-toggle-icon");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      
      // Fecha outros (opcional para efeito acordeão limpo)
      faqItems.forEach(otherItem => {
        otherItem.classList.remove("open");
        const otherAnswer = otherItem.querySelector(".faq-answer");
        const otherIcon = otherItem.querySelector(".faq-toggle-icon");
        if (otherAnswer) otherAnswer.style.height = "0px";
        if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
      });

      if (!isOpen) {
        item.classList.add("open");
        answer.style.height = answer.scrollHeight + "px";
        plusIcon.style.transform = "rotate(45deg)";
      } else {
        item.classList.remove("open");
        answer.style.height = "0px";
        plusIcon.style.transform = "rotate(0deg)";
      }
    });
  });

  // 8. MENU CENTRAL PILL OPEN/CLOSE
  const menuPills = document.querySelectorAll(".menu-central-pill");
  menuPills.forEach(pill => {
    const toggle = pill.querySelector(".menu-toggle-trigger");
    const menuContent = pill.querySelector(".menu-expanded-content");
    
    if (toggle && menuContent) {
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const isClosed = pill.classList.contains("closed");
        if (isClosed) {
          pill.classList.remove("closed");
          pill.classList.add("open");
          pill.style.height = "auto";
        } else {
          pill.classList.remove("open");
          pill.classList.add("closed");
          pill.style.height = "60px";
        }
      });
    }
  });
});
