
// =========================================
// CHEMLAB - APP.JS
// Navigation + Information + PWA + Splash
// =========================================

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  console.log("ChemLab App Started");

  // =====================================
  // ELEMENTS
  // =====================================

  const splash = document.getElementById("splashScreen");
  const installBtn = document.getElementById("installBtn");
  const installMessage = document.getElementById("installMessage");
  const pageContent = document.getElementById("pageContent");
  const elementSearch = document.getElementById("elementSearch");

  let deferredPrompt = null;

  // =====================================
  // SPLASH SCREEN
  // =====================================

  function hideSplash() {
    if (!splash) return;

    splash.classList.add("hide");

    setTimeout(() => {
      splash.style.display = "none";
    }, 800);
  }

  window.addEventListener("load", () => {
    setTimeout(hideSplash, 2200);
  });

  // Safety fallback
  setTimeout(hideSplash, 5000);

  // =====================================
  // PWA INSTALLATION
  // =====================================

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();

    deferredPrompt = event;

    if (installBtn) {
      installBtn.classList.add("visible");
      installBtn.style.display = "block";
    }
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) {
        if (installMessage) {
          installMessage.textContent =
            "অ্যাপটি ইনস্টল করার অপশন ব্রাউজারে পাওয়া যাচ্ছে না।";
        }
        return;
      }

      deferredPrompt.prompt();

      const result = await deferredPrompt.userChoice;

      if (installMessage) {
        installMessage.textContent =
          result.outcome === "accepted"
            ? "ChemLab ইনস্টল করার অনুরোধ গ্রহণ করা হয়েছে।"
            : "ইনস্টল বাতিল করা হয়েছে।";
      }

      deferredPrompt = null;
      installBtn.classList.remove("visible");
      installBtn.style.display = "none";
    });
  }

  window.addEventListener("appinstalled", () => {
    if (installBtn) {
      installBtn.style.display = "none";
    }

    if (installMessage) {
      installMessage.textContent = "ChemLab সফলভাবে ইনস্টল হয়েছে!";
    }
  });

  // =====================================
  // HTML SAFETY
  // =====================================

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const replacements = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return replacements[character];
    });
  }

  // =====================================
  // PAGE HELPER
  // =====================================

  function showPage(title, content) {
    if (!pageContent) return;

    pageContent.innerHTML = `
      <div class="page-content">
        <button class="back-btn" onclick="showHome()">
          ← হোমে ফিরে যান
        </button>

        <h2>${title}</h2>

        ${content}
      </div>
    `;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // =====================================
  // INFORMATION PAGE
  // =====================================

  function informationPage() {
    const content = `
      <div class="info-card">
        <h3>🧪 ChemLab সম্পর্কে</h3>
        <p>
          ChemLab একটি Chemistry Learning App।
          রসায়ন বিষয়কে সহজভাবে শেখা এবং বিভিন্ন
          রাসায়নিক বিষয় সম্পর্কে জানার জন্য এই
          অ্যাপটি তৈরি করা হয়েছে।
        </p>
      </div>

      <div class="info-card">
        <h3>🎯 আমাদের উদ্দেশ্য</h3>
        <p>
          শিক্ষার্থীদের কাছে Chemistry-কে সহজ,
          আকর্ষণীয় এবং প্রযুক্তিনির্ভরভাবে উপস্থাপন করা।
        </p>
      </div>

      <div class="info-card">
        <h3>📚 এই অ্যাপে যা রয়েছে</h3>
        <ul>
          <li>Periodic Table</li>
          <li>Atom Model</li>
          <li>Electron Configuration</li>
          <li>Chemical Compounds</li>
          <li>Acids and Bases</li>
          <li>Chemical Reactions</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>📱 অ্যাপ ব্যবহার</h3>
        <p>
          হোমপেজ থেকে পছন্দের বিষয় নির্বাচন করে
          সংশ্লিষ্ট বিভাগে প্রবেশ করতে পারবে।
          অ্যাপটি ইনস্টল করার সুবিধা থাকলে
          Install বাটন ব্যবহার করতে পারবে।
        </p>
      </div>

      <div class="info-card">
        <h3>ℹ️ Version Information</h3>
        <p><strong>App Name:</strong> ChemLab</p>
        <p><strong>App Type:</strong> Chemistry Learning App</p>
        <p><strong>Platform:</strong> Web / PWA</p>
      </div>
    `;

    showPage("ℹ️ Information", content);
  }

  // =====================================
  // BASIC PAGES
  // =====================================

  function periodicPage() {
    showPage(
      "⚛️ Periodic Table",
      `
        <div class="info-card">
          <h3>Periodic Table</h3>
          <p>
            এখানে পর্যায় সারণির মৌলগুলো সম্পর্কে
            তথ্য দেখানো হবে।
          </p>
          <p>মৌলের নাম, প্রতীক ও পারমাণবিক সংখ্যা শেখার বিভাগ।</p>
        </div>
      `
    );
  }

  function atomPage() {
    showPage(
      "⚛️ Atom Model",
      `
        <div class="info-card">
          <h3>পরমাণুর গঠন</h3>
          <p>
            একটি পরমাণু মূলত নিউক্লিয়াস এবং
            ইলেকট্রন দ্বারা গঠিত।
          </p>
          <p>
            নিউক্লিয়াসে প্রোটন ও নিউট্রন থাকে।
          </p>
        </div>
      `
    );
  }

  function electronPage() {
    showPage(
      "🔵 Electron Configuration",
      `
        <div class="info-card">
          <h3>ইলেকট্রন বিন্যাস</h3>
          <p>
            পরমাণুর বিভিন্ন শক্তিস্তরে ইলেকট্রনের
            বিন্যাসকে ইলেকট্রন বিন্যাস বলে।
          </p>
          <p>উদাহরণ: Hydrogen = 1</p>
          <p>Helium = 2</p>
          <p>Lithium = 2, 1</p>
        </div>
      `
    );
  }

  function compoundsPage() {
    showPage(
      "🧬 Chemical Compounds",
      `
        <div class="info-card">
          <h3>রাসায়নিক যৌগ</h3>
          <p>
            দুই বা ততোধিক মৌল নির্দিষ্ট অনুপাতে
            রাসায়নিকভাবে যুক্ত হয়ে যৌগ গঠন করে।
          </p>
          <p>উদাহরণ:</p>
          <ul>
            <li>Water — H₂O</li>
            <li>Carbon Dioxide — CO₂</li>
            <li>Sodium Chloride — NaCl</li>
          </ul>
        </div>
      `
    );
  }

  function acidsPage() {
    showPage(
      "🧪 Acids and Bases",
      `
        <div class="info-card">
          <h3>অ্যাসিড</h3>
          <p>
            অ্যাসিড সাধারণত জলীয় দ্রবণে
            হাইড্রোজেন আয়ন উৎপন্ন করে।
          </p>
          <p>উদাহরণ: HCl, H₂SO₄</p>
        </div>

        <div class="info-card">
          <h3>ক্ষার</h3>
          <p>
            ক্ষার জলীয় দ্রবণে হাইড্রোক্সাইড
            আয়ন উৎপন্ন করতে পারে।
          </p>
          <p>উদাহরণ: NaOH, KOH</p>
        </div>
      `
    );
  }

  function reactionsPage() {
    showPage(
      "⚗️ Chemical Reactions",
      `
        <div class="info-card">
          <h3>রাসায়নিক বিক্রিয়া</h3>
          <p>
            যে প্রক্রিয়ায় এক বা একাধিক পদার্থ
            পরিবর্তিত হয়ে নতুন পদার্থ তৈরি করে,
            তাকে রাসায়নিক বিক্রিয়া বলে।
          </p>
          <p>উদাহরণ:</p>
          <p>2H₂ + O₂ → 2H₂O</p>
        </div>
      `
    );
  }

  // =====================================
  // NAVIGATION
  // =====================================

  const pages = {
    periodic: periodicPage,
    atom: atomPage,
    electron: electronPage,
    compounds: compoundsPage,
    acids: acidsPage,
    reactions: reactionsPage,
    information: informationPage
  };

  window.openPage = function (pageName) {
    const page = pages[pageName];

    if (typeof page === "function") {
      page();
    } else {
      console.warn("Page not found:", pageName);
    }
  };

  // =====================================
  // HOME PAGE
  // =====================================

  window.showHome = function () {
    if (!pageContent) return;

    pageContent.innerHTML = `
      <div class="page-content">
        <h2>Welcome to ChemLab</h2>
        <p>
          Chemistry শেখার নতুন অভিজ্ঞতায়
          তোমাকে স্বাগতম।
        </p>
        <p>
          হোমপেজ থেকে তোমার পছন্দের বিভাগ নির্বাচন করো।
        </p>
      </div>
    `;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // =====================================
  // GLOBAL SEARCH
  // =====================================

  if (elementSearch) {
    elementSearch.addEventListener("input", () => {
      const searchText = elementSearch.value
        .trim()
        .toLowerCase();

      const cards = document.querySelectorAll(".lab-card");

      cards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();

        card.style.display =
          cardText.includes(searchText) ? "" : "none";
      });
    });
  }

  // =====================================
  // SERVICE WORKER
  // =====================================

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .then((registration) => {
          console.log(
            "Service Worker registered:",
            registration.scope
          );
        })
        .catch((error) => {
          console.error(
            "Service Worker registration failed:",
            error
          );
        });
    });
  }

  console.log("ChemLab is ready!");
});
