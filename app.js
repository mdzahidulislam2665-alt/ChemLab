
// =================================
// CHEMLAB - APP.JS
// =================================

// PWA INSTALLATION

let deferredPrompt;

const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();

  deferredPrompt = event;

  if (installBtn) {
    installBtn.hidden = false;
  }
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {

    if (!deferredPrompt) {
      alert("এই মুহূর্তে Install করা যাচ্ছে না।");
      return;
    }

    deferredPrompt.prompt();

    const result = await deferredPrompt.userChoice;

    if (result.outcome === "accepted") {
      installBtn.hidden = true;
    }

    deferredPrompt = null;
  });
}

window.addEventListener("appinstalled", () => {
  if (installBtn) {
    installBtn.hidden = true;
  }
  console.log("ChemLab successfully installed!");
});


// =================================
// ELEMENT SEARCH
// =================================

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


// =================================
// SERVICE WORKER
// =================================

if ("serviceWorker" in navigator) {

  window.addEventListener("load", () => {

    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        console.log("ChemLab Service Worker Registered");
      })
      .catch(error => {
        console.error("Service Worker Error:", error);
      });

  });

}


// =================================
// CHEMLAB STARTED
// =================================

console.log("Welcome to ChemLab!");
