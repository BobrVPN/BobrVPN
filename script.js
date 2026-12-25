"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const toast = document.getElementById("toast");

  let toastTimer;

  // Показ уведомлений
  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  // Мобильное меню
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
      );
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
      }
    });
  }

  // Копирование ссылок подписок
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);
        textarea.select();

        const copied = document.execCommand("copy");
        textarea.remove();

        if (!copied) {
          throw new Error("Не удалось скопировать ссылку");
        }
      }

      showToast("✓ Ссылка скопирована");
    } catch (error) {
      showToast("Не удалось скопировать. Открой ссылку вручную.");

      console.error("Ошибка копирования:", error);
    }
  }

  document.querySelectorAll(".copy-button").forEach((button) => {
    button.addEventListener("click", () => {
      const url = button.dataset.copy;

      if (url) {
        copyText(url);
      }
    });
  });

  // ===== Снежинки-символы =====
  (function initSnowfall() {
    const container = document.getElementById("snowfall");
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const symbols = ["❄", "❅", "❆"];
    const isMobile = window.matchMedia("(max-width: 480px)").matches;
    const count = isMobile ? 18 : 42;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");

      flake.textContent = symbols[i % symbols.length];

      // Позиция по горизонтали
      flake.style.left = Math.random() * 100 + "%";

      // Размер
      const size = Math.random() * 14 + 8; // 8–22px
      flake.style.fontSize = size + "px";

      // Длительность падения (чем больше — тем медленнее)
      const duration = Math.random() * 9 + 7; // 7–16s
      flake.style.animationDuration = duration + "s";

      // Задержка старта
      flake.style.animationDelay = Math.random() * duration + "s";

      // Прозрачность
      flake.style.setProperty(
        "--flake-opacity",
        (Math.random() * 0.5 + 0.35).toFixed(2)
      );

      // Боковой снос
      const drift = Math.random() * 80 - 40; // -40…40px
      flake.style.setProperty("--drift", drift.toFixed(0) + "px");

      fragment.appendChild(flake);
    }

    container.appendChild(fragment);
  })();
});