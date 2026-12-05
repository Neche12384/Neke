document.addEventListener("DOMContentLoaded", () => {
  const loveButton = document.querySelector("#love-button");
  const musicButton = document.querySelector("#music-button");
  const music = document.querySelector("#music");
  const featureCards = document.querySelectorAll(".feature-card");
  const panels = document.querySelectorAll(".feature-panel");
  const closeButtons = document.querySelectorAll(".close-panel");
  const photoGallery = document.querySelector("#photo-gallery");
  const startDateInput = document.querySelector("#start-date");
  const relationshipTime = document.querySelector("#relationship-time");

  const pixelStar = document.createElement("div");
  pixelStar.className = "pixel-star";
  pixelStar.setAttribute("aria-hidden", "true");

  const starShape = [
    "0000001000000",
    "0000011100000",
    "0000011100000",
    "1111111111111",
    "0111111111110",
    "0011111111100",
    "0001111111000",
    "0000111110000",
    "0001101011000",
    "0011000001100",
    "0110000000110"
  ];

  starShape.forEach((row, rowIndex) => {
    Array.from(row).forEach((pixel, columnIndex) => {
      if (pixel === "1") {
        const block = document.createElement("span");
        block.className = (rowIndex + columnIndex) % 3 === 0 ? "pink-pixel" : "black-pixel";
        pixelStar.appendChild(block);
      } else {
        pixelStar.appendChild(document.createElement("span"));
      }
    });
  });

  document.body.appendChild(pixelStar);

  loveButton?.addEventListener("click", () => {
    celebrate();
  });

  musicButton?.addEventListener("click", async () => {
    if (!music) return;

    try {
      if (music.paused) {
        await music.play();
      } else {
        music.pause();
      }
    } catch {
      musicButton.textContent = "♪ Song unavailable ♪";
      musicButton.setAttribute("aria-label", "Song unavailable");
    }
  });

  music?.addEventListener("play", () => {
    document.body.classList.add("music-playing");
    musicButton.textContent = "❚❚ Pause our song";
    musicButton.setAttribute("aria-label", "Pause our song");
  });

  music?.addEventListener("pause", () => {
    document.body.classList.remove("music-playing");
    musicButton.textContent = "♥ Play our song ♥";
    musicButton.setAttribute("aria-label", "Play our song");
  });

  music?.addEventListener("ended", () => {
    document.body.classList.remove("music-playing");
  });

  featureCards.forEach((card) => {
    card.addEventListener("click", () => {
      panels.forEach((panel) => {
        panel.hidden = panel.id !== card.dataset.panel;
      });
      document.querySelector(`#${card.dataset.panel}`)?.querySelector(".close-panel")?.focus();
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".feature-panel").hidden = true;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      panels.forEach((panel) => {
        panel.hidden = true;
      });
    }
  });

  const savedStartDate = localStorage.getItem("anniversary-start-date") || "2025-12-26";
  if (startDateInput) {
    startDateInput.value = savedStartDate;
  }

  startDateInput?.addEventListener("change", () => {
    localStorage.setItem("anniversary-start-date", startDateInput.value);
    updateRelationshipTime();
  });

  function updateRelationshipTime() {
    if (!startDateInput || !relationshipTime) return;

    if (!startDateInput.value) {
      relationshipTime.textContent = "Choose our start date";
      return;
    }

    const start = new Date(`${startDateInput.value}T00:00:00`);
    const now = new Date();

    if (Number.isNaN(start.getTime()) || start > now) {
      relationshipTime.textContent = "Choose a valid past date";
      return;
    }

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();

    if (now.getDate() < start.getDate()) {
      months -= 1;
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const dayAfterWholeMonths = new Date(start);
    dayAfterWholeMonths.setFullYear(start.getFullYear() + years);
    dayAfterWholeMonths.setMonth(start.getMonth() + months);
    const remainingDays = Math.max(0, Math.floor((now - dayAfterWholeMonths) / 86400000));

    const startUtc = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
    const nowUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const totalDays = Math.max(0, Math.floor((nowUtc - startUtc) / 86400000));

    relationshipTime.innerHTML = `
      <div class="total-days"><strong>${totalDays}</strong><span>days together and counting</span></div>
      <div><strong>${years}</strong><span>years</span></div>
      <div><strong>${months}</strong><span>months</span></div>
      <div><strong>${remainingDays}</strong><span>days</span></div>
    `;
  }

  updateRelationshipTime();
  window.setInterval(updateRelationshipTime, 60000);

  function celebrate() {
    const rect = loveButton.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let index = 0; index < 18; index += 1) {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = "♥";
      heart.style.left = `${centerX + (Math.random() - 0.5) * 160}px`;
      heart.style.top = `${centerY + (Math.random() - 0.5) * 30}px`;
      heart.style.color = index % 2 === 0 ? "#c92f64" : "#ffffff";
      heart.style.animationDelay = `${Math.random() * 0.25}s`;
      document.body.appendChild(heart);

      heart.addEventListener("animationend", () => heart.remove());
    }

    loveButton.textContent = "♥ Happy Anniversary! ♥";
  }
});
