
// ============================================
// CHEMLAB - COMPLETE APP.JS
// Futuristic Chemistry Learning Application
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const $ = id => document.getElementById(id);

  const content = $("pageContent");
  const dashboard = $("dashboard");
  const hero = $("heroSection");
  const homeSearch = $("homeSearch");
  const elementSearch = $("elementSearch");
  const splash = $("splashScreen");
  const installBtn = $("installBtn");
  const installMessage = $("installMessage");

  if (!content) return;

  // ============================================
  // ELEMENT DATABASE - ALL 118 ELEMENTS
  // ============================================

  const rawElements = [
    ["H","Hydrogen","হাইড্রোজেন",1,1.008,"Nonmetal"],
    ["He","Helium","হিলিয়াম",2,4.0026,"Noble Gas"],
    ["Li","Lithium","লিথিয়াম",3,6.94,"Alkali Metal"],
    ["Be","Beryllium","বেরিলিয়াম",4,9.0122,"Alkaline Earth"],
    ["B","Boron","বোরন",5,10.81,"Metalloid"],
    ["C","Carbon","কার্বন",6,12.011,"Nonmetal"],
    ["N","Nitrogen","নাইট্রোজেন",7,14.007,"Nonmetal"],
    ["O","Oxygen","অক্সিজেন",8,15.999,"Nonmetal"],
    ["F","Fluorine","ফ্লোরিন",9,18.998,"Halogen"],
    ["Ne","Neon","নিয়ন",10,20.180,"Noble Gas"],
    ["Na","Sodium","সোডিয়াম",11,22.990,"Alkali Metal"],
    ["Mg","Magnesium","ম্যাগনেসিয়াম",12,24.305,"Alkaline Earth"],
    ["Al","Aluminium","অ্যালুমিনিয়াম",13,26.982,"Post-transition Metal"],
    ["Si","Silicon","সিলিকন",14,28.085,"Metalloid"],
    ["P","Phosphorus","ফসফরাস",15,30.974,"Nonmetal"],
    ["S","Sulfur","সালফার",16,32.06,"Nonmetal"],
    ["Cl","Chlorine","ক্লোরিন",17,35.45,"Halogen"],
    ["Ar","Argon","আর্গন",18,39.948,"Noble Gas"],
    ["K","Potassium","পটাশিয়াম",19,39.098,"Alkali Metal"],
    ["Ca","Calcium","ক্যালসিয়াম",20,40.078,"Alkaline Earth"],
    ["Sc","Scandium","স্ক্যান্ডিয়াম",21,44.956,"Transition Metal"],
    ["Ti","Titanium","টাইটানিয়াম",22,47.867,"Transition Metal"],
    ["V","Vanadium","ভ্যানাডিয়াম",23,50.942,"Transition Metal"],
    ["Cr","Chromium","ক্রোমিয়াম",24,51.996,"Transition Metal"],
    ["Mn","Manganese","ম্যাঙ্গানিজ",25,54.938,"Transition Metal"],
    ["Fe","Iron","লোহা",26,55.845,"Transition Metal"],
    ["Co","Cobalt","কোবাল্ট",27,58.933,"Transition Metal"],
    ["Ni","Nickel","নিকেল",28,58.693,"Transition Metal"],
    ["Cu","Copper","তামা",29,63.546,"Transition Metal"],
    ["Zn","Zinc","দস্তা",30,65.38,"Transition Metal"],
    ["Ga","Gallium","গ্যালিয়াম",31,69.723,"Post-transition Metal"],
    ["Ge","Germanium","জার্মেনিয়াম",32,72.630,"Metalloid"],
    ["As","Arsenic","আর্সেনিক",33,74.922,"Metalloid"],
    ["Se","Selenium","সেলেনিয়াম",34,78.971,"Nonmetal"],
    ["Br","Bromine","ব্রোমিন",35,79.904,"Halogen"],
    ["Kr","Krypton","ক্রিপটন",36,83.798,"Noble Gas"],
    ["Rb","Rubidium","রুবিডিয়াম",37,85.468,"Alkali Metal"],
    ["Sr","Strontium","স্ট্রনশিয়াম",38,87.62,"Alkaline Earth"],
    ["Y","Yttrium","ইট্রিয়াম",39,88.906,"Transition Metal"],
    ["Zr","Zirconium","জিরকোনিয়াম",40,91.224,"Transition Metal"],
    ["Nb","Niobium","নাইওবিয়াম",41,92.906,"Transition Metal"],
    ["Mo","Molybdenum","মলিবডেনাম",42,95.95,"Transition Metal"],
    ["Tc","Technetium","টেকনেশিয়াম",43,98,"Transition Metal"],
    ["Ru","Ruthenium","রুথেনিয়াম",44,101.07,"Transition Metal"],
    ["Rh","Rhodium","রোডিয়াম",45,102.91,"Transition Metal"],
    ["Pd","Palladium","প্যালাডিয়াম",46,106.42,"Transition Metal"],
    ["Ag","Silver","রূপা",47,107.87,"Transition Metal"],
    ["Cd","Cadmium","ক্যাডমিয়াম",48,112.41,"Transition Metal"],
    ["In","Indium","ইন্ডিয়াম",49,114.82,"Post-transition Metal"],
    ["Sn","Tin","টিন",50,118.71,"Post-transition Metal"],
    ["Sb","Antimony","অ্যান্টিমনি",51,121.76,"Metalloid"],
    ["Te","Tellurium","টেলুরিয়াম",52,127.60,"Metalloid"],
    ["I","Iodine","আয়োডিন",53,126.90,"Halogen"],
    ["Xe","Xenon","জেনন",54,131.29,"Noble Gas"],
    ["Cs","Cesium","সিজিয়াম",55,132.91,"Alkali Metal"],
    ["Ba","Barium","বেরিয়াম",56,137.33,"Alkaline Earth"],
    ["La","Lanthanum","ল্যান্থানাম",57,138.91,"Lanthanide"],
    ["Ce","Cerium","সেরিয়াম",58,140.12,"Lanthanide"],
    ["Pr","Praseodymium","প্রাসিওডিমিয়াম",59,140.91,"Lanthanide"],
    ["Nd","Neodymium","নিওডিমিয়াম",60,144.24,"Lanthanide"],
    ["Pm","Promethium","প্রমিথিয়াম",61,145,"Lanthanide"],
    ["Sm","Samarium","সামারিয়াম",62,150.36,"Lanthanide"],
    ["Eu","Europium","ইউরোপিয়াম",63,151.96,"Lanthanide"],
    ["Gd","Gadolinium","গ্যাডোলিনিয়াম",64,157.25,"Lanthanide"],
    ["Tb","Terbium","টার্বিয়াম",65,158.93,"Lanthanide"],
    ["Dy","Dysprosium","ডিসপ্রোসিয়াম",66,162.50,"Lanthanide"],
    ["Ho","Holmium","হলমিয়াম",67,164.93,"Lanthanide"],
    ["Er","Erbium","আরবিয়াম",68,167.26,"Lanthanide"],
    ["Tm","Thulium","থুলিয়াম",69,168.93,"Lanthanide"],
    ["Yb","Ytterbium","ইটারবিয়াম",70,173.05,"Lanthanide"],
    ["Lu","Lutetium","লুটেশিয়াম",71,174.97,"Lanthanide"],
    ["Hf","Hafnium","হাফনিয়াম",72,178.49,"Transition Metal"],
    ["Ta","Tantalum","ট্যান্টালাম",73,180.95,"Transition Metal"],
    ["W","Tungsten","টাংস্টেন",74,183.84,"Transition Metal"],
    ["Re","Rhenium","রেনিয়াম",75,186.21,"Transition Metal"],
    ["Os","Osmium","অসমিয়াম",76,190.23,"Transition Metal"],
    ["Ir","Iridium","ইরিডিয়াম",77,192.22,"Transition Metal"],
    ["Pt","Platinum","প্লাটিনাম",78,195.08,"Transition Metal"],
    ["Au","Gold","সোনা",79,196.97,"Transition Metal"],
    ["Hg","Mercury","পারদ",80,200.59,"Transition Metal"],
    ["Tl","Thallium","থ্যালিয়াম",81,204.38,"Post-transition Metal"],
    ["Pb","Lead","সীসা",82,207.2,"Post-transition Metal"],
    ["Bi","Bismuth","বিসমাথ",83,208.98,"Post-transition Metal"],
    ["Po","Polonium","পোলোনিয়াম",84,209,"Metalloid"],
    ["At","Astatine","অ্যাস্টাটিন",85,210,"Halogen"],
    ["Rn","Radon","রেডন",86,222,"Noble Gas"],
    ["Fr","Francium","ফ্রান্সিয়াম",87,223,"Alkali Metal"],
    ["Ra","Radium","রেডিয়াম",88,226,"Alkaline Earth"],
    ["Ac","Actinium","অ্যাক্টিনিয়াম",89,227,"Actinide"],
    ["Th","Thorium","থোরিয়াম",90,232.04,"Actinide"],
    ["Pa","Protactinium","প্রোট্যাক্টিনিয়াম",91,231.04,"Actinide"],
    ["U","Uranium","ইউরেনিয়াম",92,238.03,"Actinide"],
    ["Np","Neptunium","নেপচুনিয়াম",93,237,"Actinide"],
    ["Pu","Plutonium","প্লুটোনিয়াম",94,244,"Actinide"],
    ["Am","Americium","আমেরিসিয়াম",95,243,"Actinide"],
    ["Cm","Curium","কিউরিয়াম",96,247,"Actinide"],
    ["Bk","Berkelium","বার্কেলিয়াম",97,247,"Actinide"],
    ["Cf","Californium","ক্যালিফোর্নিয়াম",98,251,"Actinide"],
    ["Es","Einsteinium","আইনস্টাইনিয়াম",99,252,"Actinide"],
    ["Fm","Fermium","ফার্মিয়াম",100,257,"Actinide"],
    ["Md","Mendelevium","মেন্ডেলিভিয়াম",101,258,"Actinide"],
    ["No","Nobelium","নোবেলিয়াম",102,259,"Actinide"],
    ["Lr","Lawrencium","লরেন্সিয়াম",103,266,"Actinide"],
    ["Rf","Rutherfordium","রাদারফোর্ডিয়াম",104,267,"Transition Metal"],
    ["Db","Dubnium","ডাবনিয়াম",105,268,"Transition Metal"],
    ["Sg","Seaborgium","সিবর্গিয়াম",106,269,"Transition Metal"],
    ["Bh","Bohrium","বোরিয়াম",107,270,"Transition Metal"],
    ["Hs","Hassium","হ্যাসিয়াম",108,277,"Transition Metal"],
    ["Mt","Meitnerium","মাইটনারিয়াম",109,278,"Unknown"],
    ["Ds","Darmstadtium","ডার্মস্টাডটিয়াম",110,281,"Unknown"],
    ["Rg","Roentgenium","রন্টজেনিয়াম",111,282,"Unknown"],
    ["Cn","Copernicium","কোপার্নিসিয়াম",112,285,"Transition Metal"],
    ["Nh","Nihonium","নিহোনিয়াম",113,286,"Unknown"],
    ["Fl","Flerovium","ফ্লেরোভিয়াম",114,289,"Unknown"],
    ["Mc","Moscovium","মস্কোভিয়াম",115,290,"Unknown"],
    ["Lv","Livermorium","লিভারমোরিয়াম",116,293,"Unknown"],
    ["Ts","Tennessine","টেনেসিন",117,294,"Halogen"],
    ["Og","Oganesson","ওগানেসন",118,294,"Noble Gas"]
  ];

  const elements = rawElements.map(e => ({
    symbol:e[0], name:e[1], bn:e[2],
    number:e[3], mass:e[4], category:e[5]
  }));

  // ============================================
  // COMPOUNDS
  // ============================================

  const compounds = [
    ["H2O","Water","পানি","18.015"],
    ["NaCl","Sodium Chloride","সোডিয়াম ক্লোরাইড","58.44"],
    ["CO2","Carbon Dioxide","কার্বন ডাই-অক্সাইড","44.01"],
    ["NH3","Ammonia","অ্যামোনিয়া","17.03"],
    ["CH4","Methane","মিথেন","16.04"],
    ["H2SO4","Sulfuric Acid","সালফিউরিক অ্যাসিড","98.08"],
    ["HCl","Hydrochloric Acid","হাইড্রোক্লোরিক অ্যাসিড","36.46"],
    ["HNO3","Nitric Acid","নাইট্রিক অ্যাসিড","63.01"],
    ["NaOH","Sodium Hydroxide","সোডিয়াম হাইড্রোক্সাইড","40.00"],
    ["KOH","Potassium Hydroxide","পটাশিয়াম হাইড্রোক্সাইড","56.11"],
    ["CaCO3","Calcium Carbonate","ক্যালসিয়াম কার্বনেট","100.09"],
    ["NaHCO3","Sodium Bicarbonate","সোডিয়াম বাইকার্বোনেট","84.01"],
    ["C6H12O6","Glucose","গ্লুকোজ","180.16"],
    ["C2H5OH","Ethanol","ইথানল","46.07"],
    ["H2O2","Hydrogen Peroxide","হাইড্রোজেন পারঅক্সাইড","34.01"],
    ["CaO","Calcium Oxide","ক্যালসিয়াম অক্সাইড","56.08"],
    ["CO","Carbon Monoxide","কার্বন মনোক্সাইড","28.01"],
    ["SO2","Sulfur Dioxide","সালফার ডাই-অক্সাইড","64.07"],
    ["MgO","Magnesium Oxide","ম্যাগনেসিয়াম অক্সাইড","40.30"],
    ["KNO3","Potassium Nitrate","পটাশিয়াম নাইট্রেট","101.10"]
  ].map(c => ({
    formula:c[0], name:c[1], bn:c[2], mass:c[3]
  }));

  // ============================================
  // ACIDS
  // ============================================

  const acids = [
    ["HCl","Hydrochloric Acid","হাইড্রোক্লোরিক অ্যাসিড"],
    ["H2SO4","Sulfuric Acid","সালফিউরিক অ্যাসিড"],
    ["HNO3","Nitric Acid","নাইট্রিক অ্যাসিড"],
    ["CH3COOH","Acetic Acid","অ্যাসিটিক অ্যাসিড"],
    ["H2CO3","Carbonic Acid","কার্বনিক অ্যাসিড"],
    ["H3PO4","Phosphoric Acid","ফসফরিক অ্যাসিড"],
    ["HCOOH","Formic Acid","ফর্মিক অ্যাসিড"]
  ].map(a => ({
    formula:a[0], name:a[1], bn:a[2]
  }));

  // ============================================
  // REACTIONS
  // ============================================

  const reactions = [
    ["Combination","A + B → AB","দুই বা ততোধিক পদার্থ যুক্ত হয়ে একটি পদার্থ তৈরি হয়।"],
    ["Decomposition","AB → A + B","একটি যৌগ ভেঙে একাধিক পদার্থ তৈরি হয়।"],
    ["Displacement","A + BC → AC + B","একটি মৌল অন্য মৌলকে প্রতিস্থাপন করে।"],
    ["Double Displacement","AB + CD → AD + CB","দুটি যৌগের আয়ন বিনিময় হয়।"],
    ["Combustion","Fuel + O₂ → Products","অক্সিজেনের সঙ্গে বিক্রিয়ায় শক্তি নির্গত হয়।"],
    ["Neutralization","Acid + Base → Salt + Water","অম্ল ও ক্ষার বিক্রিয়া করে লবণ ও পানি তৈরি করে।"],
    ["Oxidation","Loss of electrons","ইলেকট্রন ত্যাগ বা জারণ সংখ্যা বৃদ্ধি।"],
    ["Reduction","Gain of electrons","ইলেকট্রন গ্রহণ বা জারণ সংখ্যা হ্রাস।"]
  ];

  // ============================================
  // HELPERS
  // ============================================

  const normalize = value =>
    String(value || "").toLowerCase().trim();

  const escapeHTML = value =>
    String(value).replace(/[&<>"']/g, char => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#039;"
    })[char]);

  function showMessage(message) {
    if (!installMessage) return;
    installMessage.textContent = message;
    installMessage.classList.add("show");
    setTimeout(() => {
      installMessage.classList.remove("show");
    }, 3000);
  }

  function noResults() {
    return `<div class="no-results">
      <h3>কোনো তথ্য পাওয়া যায়নি</h3>
      <p>অন্য নাম বা Formula দিয়ে খুঁজে দেখুন।</p>
    </div>`;
  }

  function getShells(number) {
    const capacities = [2,8,18,32,32,18,8];
    const shells = [];
    let remaining = number;

    for (const capacity of capacities) {
      if (remaining <= 0) break;
      const count = Math.min(remaining,capacity);
      shells.push(count);
      remaining -= count;
    }

    return shells;
  }

  function getElectronConfig(n) {
    const orbitals = [
      ["1s",2],["2s",2],["2p",6],["3s",2],
      ["3p",6],["4s",2],["3d",10],["4p",6],
      ["5s",2],["4d",10],["5p",6],["6s",2],
      ["4f",14],["5d",10],["6p",6],["7s",2],
      ["5f",14],["6d",10],["7p",6]
    ];

    let left = n;
    const result = [];

    for (const [orbital,capacity] of orbitals) {
      if (!left) break;
      const count = Math.min(left,capacity);
      result.push(orbital + count);
      left -= count;
    }

    return result.join(" ");
  }

  // ============================================
  // SPLASH SCREEN
  // ============================================

  function hideSplash() {
    if (splash) {
      splash.classList.add("hide");
      setTimeout(() => {
        splash.style.display = "none";
      }, 700);
    }
  }

  window.addEventListener("load", () => {
    setTimeout(hideSplash, 1200);
  });

  setTimeout(hideSplash, 4000);

  // ============================================
  // INSTALL APP - SMART DETECTION
  // ============================================

  let deferredPrompt = null;

  function isAppInstalled() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  }

  function hideInstallButton() {
    if (installBtn) {
      installBtn.style.display = "none";
    }
  }

  if (isAppInstalled()) {
    hideInstallButton();
  } else {
    hideInstallButton();
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredPrompt = event;

    if (!isAppInstalled() && installBtn) {
      installBtn.style.display = "block";
    }
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (isAppInstalled()) {
        hideInstallButton();
        return;
      }

      if (!deferredPrompt) {
        showMessage("Chrome Menu থেকে Add to Home Screen নির্বাচন করুন।");
        return;
      }

      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;

      if (choice.outcome === "accepted") {
        showMessage("ChemLab Install করা হচ্ছে!");
      }

      deferredPrompt = null;
      hideInstallButton();
    });
  }

  window.addEventListener("appinstalled", () => {
    hideInstallButton();
    deferredPrompt = null;
    showMessage("ChemLab সফলভাবে Install হয়েছে!");
  });

  // ============================================
  // NAVIGATION SYSTEM
  // ============================================

  const pages = {
    periodic:"Periodic Table",
    atom:"Atomic Structure",
    electron:"Electron Configuration",
    compounds:"Chemical Compounds",
    acids:"Acids & Bases",
    reactions:"Chemical Reactions",
    information:"About ChemLab"
  };

  const navItems = [
    {id:"home",label:"Home",icon:"⌂"},
    {id:"periodic",label:"Elements",icon:"⚛"},
    {id:"atom",label:"Atom",icon:"◉"},
    {id:"electron",label:"Electrons",icon:"e⁻"},
    {id:"compounds",label:"Compounds",icon:"⚗"},
    {id:"acids",label:"Acids",icon:"🧪"},
    {id:"reactions",label:"Reactions",icon:"⇌"},
    {id:"information",label:"About",icon:"ⓘ"}
  ];

  let bottomNav = $("bottomNav");

  if (!bottomNav) {
    bottomNav = document.createElement("nav");
    bottomNav.id = "bottomNav";
    bottomNav.className = "bottom-nav";
    bottomNav.setAttribute("aria-label","Main Navigation");

    bottomNav.innerHTML = navItems.map(item => `
      <button
        type="button"
        class="nav-item nav-${item.id}"
        data-page="${item.id}"
        aria-label="${item.label}"
      >
        <span class="nav-icon">${item.icon}</span>
        <span class="nav-label">${item.label}</span>
      </button>
    `).join("");

    document.body.appendChild(bottomNav);
  }

  function setActiveNav(page) {
    document.querySelectorAll(".nav-item").forEach(button => {
      const active = button.dataset.page === page;

      button.classList.toggle("active",active);
      button.setAttribute(
        "aria-current",
        active ? "page" : "false"
      );
    });
  }

  bottomNav.addEventListener("click", event => {
    const button = event.target.closest(".nav-item");
    if (!button) return;

    const page = button.dataset.page;

    if (page === "home") {
      window.goHome();
    } else {
      window.openPage(page);
    }
  });

  window.openPage = function(page) {
    if (!pages[page]) return;

    if (dashboard) dashboard.style.display = "none";
    if (hero) hero.style.display = "none";
    if (homeSearch) homeSearch.style.display = "none";

    content.style.display = "block";

    setActiveNav(page);
    renderPage(page);

    window.scrollTo({top:0,behavior:"smooth"});
  };

  window.goHome = function() {
    content.innerHTML = "";
    content.style.display = "none";

    if (dashboard) dashboard.style.display = "";
    if (hero) hero.style.display = "";
    if (homeSearch) homeSearch.style.display = "";

    setActiveNav("home");

    window.scrollTo({top:0,behavior:"smooth"});
  };

  function renderPage(page) {
    content.innerHTML = `
      <div class="page-top">
        <button class="back-btn" onclick="goHome()">← Home</button>
        <h2>${pages[page]}</h2>
        <div class="page-search">
          <input
            id="pageSearch"
            type="search"
            placeholder="Search ${pages[page]}..."
            autocomplete="off"
          >
        </div>
      </div>
      <div id="pageResults"></div>
    `;

    const search = $("pageSearch");
    const results = $("pageResults");

    function update() {
      const query = normalize(search.value);
      renderResults(page,query,results);
    }

    search.addEventListener("input",update);
    update();
  }

  // ============================================
  // PAGE ROUTER
  // ============================================

  function renderResults(page,query,target) {
    switch(page) {
      case "periodic":
        renderPeriodic(query,target);
        break;
      case "atom":
        renderAtom(query,target);
        break;
      case "electron":
        renderElectron(query,target);
        break;
      case "compounds":
        renderCompounds(query,target);
        break;
      case "acids":
        renderAcids(query,target);
        break;
      case "reactions":
        renderReactions(query,target);
        break;
      case "information":
        renderInformation(query,target);
        break;
    }
  }

  // ============================================
  // PERIODIC TABLE
  // ============================================

  function renderPeriodic(query,target) {
    const filtered = elements.filter(e =>
      normalize(`${e.symbol} ${e.name} ${e.bn} ${e.number}`)
      .includes(query)
    );

    if (!filtered.length) {
      target.innerHTML = noResults();
      return;
    }

    target.innerHTML = `
      <div class="element-grid">
        ${filtered.map(e => `
          <button class="element-card"
            onclick="showElement(${e.number})">
            <small>${e.number}</small>
            <strong>${e.symbol}</strong>
            <span>${e.name}</span>
            <small>${e.bn}</small>
          </button>
        `).join("")}
      </div>
    `;
  }

  // ============================================
  // ELEMENT DETAILS
  // ============================================

  window.showElement = function(number) {
    const e = elements.find(x => x.number === number);
    if (!e) return;

    setActiveNav("periodic");

    const shells = getShells(e.number);

    content.style.display = "block";

    if (dashboard) dashboard.style.display = "none";
    if (hero) hero.style.display = "none";
    if (homeSearch) homeSearch.style.display = "none";

    content.innerHTML = `
      <button class="back-btn" onclick="openPage('periodic')">
        ← Back to Periodic Table
      </button>

      <div class="element-detail">
        <div class="element-symbol">
          <small>${e.number}</small>
          <h1>${e.symbol}</h1>
          <p>${e.name}</p>
          <p>${e.bn}</p>
        </div>

        <div class="atom-visual">
          <div class="nucleus">${e.symbol}</div>

          ${shells.map((count,index) => `
            <div class="orbit orbit-${index+1}">
              <span>${count} e⁻</span>
            </div>
          `).join("")}
        </div>

        <div class="element-stats">
          <h3>Element Information</h3>
          <p>Atomic Number: ${e.number}</p>
          <p>Atomic Mass: ${e.mass}</p>
          <p>Category: ${e.category}</p>
          <p>Electron Shell: ${shells.join(" , ")}</p>
          <p>Electron Configuration: ${getElectronConfig(e.number)}</p>
        </div>
      </div>
    `;

    window.scrollTo({top:0,behavior:"smooth"});
  };

  // ============================================
  // ATOMIC STRUCTURE
  // ============================================

  function renderAtom(query,target) {
    target.innerHTML = `
      <div class="science-info">
        <h3>Atomic Structure</h3>
        <p>পরমাণু হলো মৌলের ক্ষুদ্রতম কণা যা মৌলের রাসায়নিক ধর্ম বজায় রাখে।</p>

        <div class="atom-visual">
          <div class="nucleus">+</div>
          <div class="orbit orbit-1"></div>
          <div class="orbit orbit-2"></div>
          <div class="orbit orbit-3"></div>
        </div>

        <h3>পরমাণুর প্রধান কণা</h3>
        <p>Proton: ধনাত্মক চার্জযুক্ত কণা।</p>
        <p>Neutron: চার্জ নিরপেক্ষ কণা।</p>
        <p>Electron: ঋণাত্মক চার্জযুক্ত কণা।</p>
      </div>
    `;
  }

  // ============================================
  // ELECTRON CONFIGURATION
  // ============================================

  function renderElectron(query,target) {
    const filtered = elements.filter(e =>
      normalize(`${e.symbol} ${e.name} ${e.bn} ${e.number}`)
      .includes(query)
    );

    if (!filtered.length) {
      target.innerHTML = noResults();
      return;
    }

    target.innerHTML = `
      <div class="science-list">
        ${filtered.map(e => `
          <div class="config-card">
            <h3>${e.symbol} - ${e.name}</h3>
            <p>Atomic Number: ${e.number}</p>
            <p>Shell Distribution: ${getShells(e.number).join(" , ")}</p>
            <p>Electron Configuration:</p>
            <strong>${getElectronConfig(e.number)}</strong>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ============================================
  // MOLECULE VISUALS
  // ============================================

  function getMoleculeVisual(formula) {
    const models = {
      H2O: `
        <svg viewBox="0 0 220 150">
          <line x1="110" y1="75" x2="65" y2="110" stroke="#9ca3af" stroke-width="9"/>
          <line x1="110" y1="75" x2="155" y2="110" stroke="#9ca3af" stroke-width="9"/>
          <circle cx="110" cy="65" r="30" fill="#ef4444"/>
          <circle cx="60" cy="115" r="21" fill="#e5e7eb"/>
          <circle cx="160" cy="115" r="21" fill="#e5e7eb"/>
          <text x="110" y="72" text-anchor="middle" fill="white">O</text>
          <text x="60" y="121" text-anchor="middle" fill="#111">H</text>
          <text x="160" y="121" text-anchor="middle" fill="#111">H</text>
        </svg>`,

      CO2: `
        <svg viewBox="0 0 220 150">
          <line x1="60" y1="75" x2="160" y2="75" stroke="#9ca3af" stroke-width="8"/>
          <circle cx="45" cy="75" r="25" fill="#ef4444"/>
          <circle cx="110" cy="75" r="27" fill="#333"/>
          <circle cx="175" cy="75" r="25" fill="#ef4444"/>
          <text x="45" y="81" text-anchor="middle" fill="white">O</text>
          <text x="110" y="81" text-anchor="middle" fill="white">C</text>
          <text x="175" y="81" text-anchor="middle" fill="white">O</text>
        </svg>`,

      NH3: `
        <svg viewBox="0 0 220 150">
          <line x1="110" y1="70" x2="65" y2="120" stroke="#9ca3af" stroke-width="8"/>
          <line x1="110" y1="70" x2="155" y2="120" stroke="#9ca3af" stroke-width="8"/>
          <line x1="110" y1="70" x2="110" y2="20" stroke="#9ca3af" stroke-width="8"/>
          <circle cx="110" cy="75" r="27" fill="#2563eb"/>
          <circle cx="65" cy="120" r="19" fill="#e5e7eb"/>
          <circle cx="155" cy="120" r="19" fill="#e5e7eb"/>
          <circle cx="110" cy="20" r="19" fill="#e5e7eb"/>
          <text x="110" y="81" text-anchor="middle" fill="white">N</text>
          <text x="65" y="126" text-anchor="middle" fill="#111">H</text>
          <text x="155" y="126" text-anchor="middle" fill="#111">H</text>
          <text x="110" y="26" text-anchor="middle" fill="#111">H</text>
        </svg>`,

      CH4: `
        <svg viewBox="0 0 220 150">
          <line x1="110" y1="75" x2="110" y2="20" stroke="#9ca3af" stroke-width="8"/>
          <line x1="110" y1="75" x2="55" y2="75" stroke="#9ca3af" stroke-width="8"/>
          <line x1="110" y1="75" x2="165" y2="75" stroke="#9ca3af" stroke-width="8"/>
          <line x1="110" y1="75" x2="110" y2="130" stroke="#9ca3af" stroke-width="8"/>
          <circle cx="110" cy="75" r="27" fill="#333"/>
          <circle cx="110" cy="17" r="18" fill="#eee"/>
          <circle cx="52" cy="75" r="18" fill="#eee"/>
          <circle cx="168" cy="75" r="18" fill="#eee"/>
          <circle cx="110" cy="133" r="18" fill="#eee"/>
          <text x="110" y="81" text-anchor="middle" fill="white">C</text>
        </svg>`
    };

    return models[formula] || `
      <div class="molecule-placeholder">
        <div class="molecule-orb">${escapeHTML(formula)}</div>
      </div>
    `;
  }

  // ============================================
  // COMPOUNDS
  // ============================================

  function renderCompounds(query,target) {
    const filtered = compounds.filter(c =>
      normalize(`${c.formula} ${c.name} ${c.bn}`).includes(query)
    );

    if (!filtered.length) {
      target.innerHTML = noResults();
      return;
    }

    target.innerHTML = `
      <div class="molecule-grid">
        ${filtered.map(c => `
          <div class="molecule-card">
            <div class="molecule-visual">
              ${getMoleculeVisual(c.formula)}
            </div>
            <h3>${c.name}</h3>
            <p>${c.bn}</p>
            <strong class="molecule-formula">${c.formula}</strong>
            <p>Molar Mass: ${c.mass} g/mol</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ============================================
  // ACIDS
  // ============================================

  function renderAcids(query,target) {
    const filtered = acids.filter(a =>
      normalize(`${a.formula} ${a.name} ${a.bn}`).includes(query)
    );

    if (!filtered.length) {
      target.innerHTML = noResults();
      return;
    }

    target.innerHTML = `
      <div class="science-list">
        ${filtered.map(a => `
          <div class="acid-card">
            <h3>${a.name}</h3>
            <p>${a.bn}</p>
            <strong>${a.formula}</strong>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ============================================
  // REACTIONS
  // ============================================

  function renderReactions(query,target) {
    const filtered = reactions.filter(r =>
      normalize(r.join(" ")).includes(query)
    );

    if (!filtered.length) {
      target.innerHTML = noResults();
      return;
    }

    target.innerHTML = `
      <div class="science-list">
        ${filtered.map(r => `
          <div class="reaction-card">
            <h3>${r[0]}</h3>
            <div class="reaction-equation">${r[1]}</div>
            <p>${r[2]}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ============================================
  // INFORMATION
  // ============================================

  function renderInformation(query,target) {
    const info = [
      ["ChemLab","A futuristic chemistry learning platform."],
      ["Periodic Table","Explore all 118 known chemical elements."],
      ["Atomic Structure","Learn about protons, neutrons and electrons."],
      ["Electron Configuration","Explore the arrangement of electrons."],
      ["Chemical Compounds","Learn common chemical formulas and compounds."],
      ["Acids & Bases","Learn about common acids and bases."],
      ["Chemical Reactions","Understand different types of chemical reactions."]
    ];

    const filtered = info.filter(x =>
      normalize(x.join(" ")).includes(query)
    );

    if (!filtered.length) {
      target.innerHTML = noResults();
      return;
    }

    target.innerHTML = `
      <div class="science-list">
        ${filtered.map(x => `
          <div class="info-card">
            <h3>${x[0]}</h3>
            <p>${x[1]}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ============================================
  // HOME SEARCH
  // ============================================

  if (elementSearch) {
    elementSearch.addEventListener("input", () => {
      const query = normalize(elementSearch.value);
      const cards = document.querySelectorAll(".lab-card");
      let visible = 0;

      cards.forEach(card => {
        const match = normalize(card.textContent).includes(query);
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });

      const heading = document.querySelector(".section-heading");
      if (heading) {
        heading.style.display = visible ? "" : "none";
      }
    });
  }

  // ============================================
  // SERVICE WORKER
  // ============================================

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js")
        .then(() => console.log("ChemLab Service Worker Ready"))
        .catch(error => console.log("Service Worker Error:",error));
    });
  }

  // ============================================
  // INITIAL STATE
  // ============================================

  setActiveNav("home");

  console.log("ChemLab Complete App Started");
  console.log("Elements:",elements.length);
  console.log("Compounds:",compounds.length);
  console.log("Acids:",acids.length);
  console.log("Reactions:",reactions.length);

});
