
// =================================
// CHEMLAB - APP.JS (FIXED)
// =================================

document.addEventListener("DOMContentLoaded", () => {

  console.log("ChemLab App Started");

  // SPLASH SCREEN SAFETY
  const splash = document.getElementById("splashScreen");

  function hideSplash() {
    if (splash) {
      splash.classList.add("hide");
    }
  }

  setTimeout(hideSplash, 2500);

  // PWA INSTALLATION
  let deferredPrompt;

  const installBtn = document.getElementById("installBtn");

  if (installBtn) {
    installBtn.classList.remove("visible");

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      installBtn.classList.add("visible");
    });

    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) {
        alert("এই মুহূর্তে Install করা যাচ্ছে না।");
        return;
      }

      deferredPrompt.prompt();

      const result = await deferredPrompt.userChoice;

      if (result.outcome === "accepted") {
        installBtn.classList.remove("visible");
      }

      deferredPrompt = null;
    });

    window.addEventListener("appinstalled", () => {
      installBtn.classList.remove("visible");
    });
  }

  // ELEMENT SEARCH
  const searchInput = document.getElementById("elementSearch");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const searchValue = this.value.toLowerCase().trim();
      const cards = document.querySelectorAll(".lab-card");

      cards.forEach(card => {
        const cardText = card.innerText.toLowerCase();

        card.style.display =
          cardText.includes(searchValue) ? "" : "none";
      });
    });
  }

  // SERVICE WORKER
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
      .then(registration => {
        console.log("Service Worker Registered:", registration.scope);
      })
      .catch(error => {
        console.error("Service Worker Error:", error);
      });
  }

});
