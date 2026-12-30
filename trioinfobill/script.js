document.addEventListener("DOMContentLoaded", () => {
  const downloadBtn = document.getElementById("downloadBtn");
  const toast = document.getElementById("toast");
  const featuresTrack = document.getElementById("featuresTrack");
  const phoneItems = document.querySelectorAll(".phone-menu-item, .phone-start-btn");

  // Clone feature cards for seamless infinite horizontal scroll on mobile
  if (featuresTrack) {
    const originals = Array.from(featuresTrack.querySelectorAll(".feature-card"));
    originals.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.classList.add("is-clone");
      clone.setAttribute("aria-hidden", "true");
      featuresTrack.appendChild(clone);
    });
  }

  const featureCards = document.querySelectorAll(".feature-card");

  const heroCopy = document.querySelector(".hero-copy");
  const heroTitle = document.getElementById("heroTitle");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const heroDots = document.getElementById("heroDots");

  const slides = [
    {
      title: ["Smart POS", "App for Android"],
      subtitle: ["Manage sales, inventory and billing", "from anywhere, anytime."],
      feature: "Fast Billing"
    },
    {
      title: ["Real-Time", "Inventory Control"],
      subtitle: ["Track stock levels, low-stock alerts", "and product updates live."],
      feature: "Inventory Control"
    },
    {
      title: ["Insightful", "Sales Reports"],
      subtitle: ["Monitor daily revenue, top items", "and profit trends at a glance."],
      feature: "Sales Reports"
    },
    {
      title: ["Automatic", "Cloud Sync"],
      subtitle: ["Keep your store data backed up", "and accessible from anywhere."],
      feature: "Cloud Sync"
    }
  ];

  let currentSlide = 0;
  let slideTimer = null;
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  function renderDots() {
    if (!heroDots) return;
    heroDots.innerHTML = "";
    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hero-dot${index === currentSlide ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `Show slide ${index + 1}`);
      dot.addEventListener("click", () => {
        goToSlide(index);
        restartAutoRotate();
      });
      heroDots.appendChild(dot);
    });
  }

  function highlightFeature(featureName) {
    featureCards.forEach((card) => {
      card.classList.toggle("is-active", card.dataset.feature === featureName);
    });
  }

  function goToSlide(index) {
    if (!heroCopy || !heroTitle || !heroSubtitle) return;
    currentSlide = index % slides.length;
    const slide = slides[currentSlide];

    heroCopy.classList.add("is-changing");

    setTimeout(() => {
      heroTitle.innerHTML = `${slide.title[0]}<br />${slide.title[1]}`;
      heroSubtitle.innerHTML = `${slide.subtitle[0]}<br />${slide.subtitle[1]}`;
      heroCopy.classList.remove("is-changing");
      highlightFeature(slide.feature);

      if (heroDots) {
        const dots = heroDots.querySelectorAll(".hero-dot");
        dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
      }
    }, 280);
  }

  function restartAutoRotate() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 3500);
  }

  if (heroTitle && heroSubtitle) {
    renderDots();
    highlightFeature(slides[0].feature);
    restartAutoRotate();
  }

  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const apkUrl = downloadBtn.dataset.apkUrl?.trim();
      if (apkUrl) {
        const link = document.createElement("a");
        link.href = apkUrl;
        link.download = "triobill.apk";
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast("Downloading trioinfo Smart POS APK...");
      } else {
        showToast("trioinfo Smart POS APK download will start shortly.");
      }
    });
  }

  featureCards.forEach((card) => {
    card.addEventListener("click", () => {
      const featureName = card.dataset.feature || "Feature";
      showToast(`${featureName} — Included in Smart POS App`);
    });
  });

  phoneItems.forEach((item) => {
    item.addEventListener("click", () => {
      const label = item.textContent.trim();
      showToast(`Smart POS: ${label}`);
    });
  });
});
