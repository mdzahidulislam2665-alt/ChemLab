
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const content = document.getElementById("pageContent");
  const globalSearch = document.getElementById("elementSearch");
  const installBtn = document.getElementById("installBtn");

  // =================================
  // SPLASH SCREEN
  // =================================

  const splash = document.getElementById("splashScreen");

  setTimeout(() => {
    splash?.classList.add("hide");
  }, 2500);

  window.addEventListener("load", () => {
    setTimeout(() => splash?.classList.add("hide"), 500);
  });

  // =================================
  // PWA INSTALL
  // =================================

  let deferredPrompt = null;

  if (installBtn) {
    installBtn.classList.remove("visible");

    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      deferredPrompt = event;
      installBtn.classList.add("visible");
    });

    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) {
        alert("Install অপশন বর্তমানে পাওয়া যাচ্ছে না।");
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
      deferredPrompt = null;
    });

    if (window.matchMedia("(display-mode: standalone)").matches) {
      installBtn.classList.remove("visible");
    }
  }

  // =================================
  // 118 ELEMENTS
  // =================================

  const rawElements = `
H|Hydrogen|হাইড্রোজেন
He|Helium|হিলিয়াম
Li|Lithium|লিথিয়াম
Be|Beryllium|বেরিলিয়াম
B|Boron|বোরন
C|Carbon|কার্বন
N|Nitrogen|নাইট্রোজেন
O|Oxygen|অক্সিজেন
F|Fluorine|ফ্লোরিন
Ne|Neon|নিয়ন
Na|Sodium|সোডিয়াম
Mg|Magnesium|ম্যাগনেসিয়াম
Al|Aluminium|অ্যালুমিনিয়াম
Si|Silicon|সিলিকন
P|Phosphorus|ফসফরাস
S|Sulfur|সালফার
Cl|Chlorine|ক্লোরিন
Ar|Argon|আর্গন
K|Potassium|পটাশিয়াম
Ca|Calcium|ক্যালসিয়াম
Sc|Scandium|স্ক্যান্ডিয়াম
Ti|Titanium|টাইটানিয়াম
V|Vanadium|ভ্যানাডিয়াম
Cr|Chromium|ক্রোমিয়াম
Mn|Manganese|ম্যাঙ্গানিজ
Fe|Iron|লোহা
Co|Cobalt|কোবাল্ট
Ni|Nickel|নিকেল
Cu|Copper|তামা
Zn|Zinc|দস্তা
Ga|Gallium|গ্যালিয়াম
Ge|Germanium|জার্মেনিয়াম
As|Arsenic|আর্সেনিক
Se|Selenium|সেলেনিয়াম
Br|Bromine|ব্রোমিন
Kr|Krypton|ক্রিপ্টন
Rb|Rubidium|রুবিডিয়াম
Sr|Strontium|স্ট্রনশিয়াম
Y|Yttrium|ইট্রিয়াম
Zr|Zirconium|জিরকোনিয়াম
Nb|Niobium|নাইওবিয়াম
Mo|Molybdenum|মলিবডেনাম
Tc|Technetium|টেকনেশিয়াম
Ru|Ruthenium|রুথেনিয়াম
Rh|Rhodium|রোডিয়াম
Pd|Palladium|প্যালাডিয়াম
Ag|Silver|রূপা
Cd|Cadmium|ক্যাডমিয়াম
In|Indium|ইন্ডিয়াম
Sn|Tin|টিন
Sb|Antimony|অ্যান্টিমনি
Te|Tellurium|টেলুরিয়াম
I|Iodine|আয়োডিন
Xe|Xenon|জেনন
Cs|Caesium|সিজিয়াম
Ba|Barium|বেরিয়াম
La|Lanthanum|ল্যান্থানাম
Ce|Cerium|সেরিয়াম
Pr|Praseodymium|প্রাসিওডিমিয়াম
Nd|Neodymium|নিওডিমিয়াম
Pm|Promethium|প্রমিথিয়াম
Sm|Samarium|সামারিয়াম
Eu|Europium|ইউরোপিয়াম
Gd|Gadolinium|গ্যাডোলিনিয়াম
Tb|Terbium|টার্বিয়াম
Dy|Dysprosium|ডিসপ্রোসিয়াম
Ho|Holmium|হোলমিয়াম
Er|Erbium|এরবিয়াম
Tm|Thulium|থুলিয়াম
Yb|Ytterbium|ইটারবিয়াম
Lu|Lutetium|লুটেশিয়াম
Hf|Hafnium|হাফনিয়াম
Ta|Tantalum|ট্যান্টালাম
W|Tungsten|টাংস্টেন
Re|Rhenium|রেনিয়াম
Os|Osmium|অসমিয়াম
Ir|Iridium|ইরিডিয়াম
Pt|Platinum|প্লাটিনাম
Au|Gold|সোনা
Hg|Mercury|পারদ
Tl|Thallium|থ্যালিয়াম
Pb|Lead|সিসা
Bi|Bismuth|বিসমাথ
Po|Polonium|পোলোনিয়াম
At|Astatine|অ্যাসটাটিন
Rn|Radon|রেডন
Fr|Francium|ফ্রান্সিয়াম
Ra|Radium|রেডিয়াম
Ac|Actinium|অ্যাক্টিনিয়াম
Th|Thorium|থোরিয়াম
Pa|Protactinium|প্রোট্যাক্টিনিয়াম
U|Uranium|ইউরেনিয়াম
Np|Neptunium|নেপচুনিয়াম
Pu|Plutonium|প্লুটোনিয়াম
Am|Americium|আমেরিসিয়াম
Cm|Curium|কিউরিয়াম
Bk|Berkelium|বার্কেলিয়াম
Cf|Californium|ক্যালিফোর্নিয়াম
Es|Einsteinium|আইনস্টাইনিয়াম
Fm|Fermium|ফার্মিয়াম
Md|Mendelevium|মেন্ডেলিভিয়াম
No|Nobelium|নোবেলিয়াম
Lr|Lawrencium|লরেন্সিয়াম
Rf|Rutherfordium|রাদারফোর্ডিয়াম
Db|Dubnium|ডাবনিয়াম
Sg|Seaborgium|সিবর্গিয়াম
Bh|Bohrium|বোহরিয়াম
Hs|Hassium|হাসিয়াম
Mt|Meitnerium|মাইটনারিয়াম
Ds|Darmstadtium|ডার্মস্টাডটিয়াম
Rg|Roentgenium|রন্টজেনিয়াম
Cn|Copernicium|কোপার্নিসিয়াম
Nh|Nihonium|নিহোনিয়াম
Fl|Flerovium|ফ্লেরোভিয়াম
Mc|Moscovium|মস্কোভিয়াম
Lv|Livermorium|লিভারমোরিয়াম
Ts|Tennessine|টেনেসিন
Og|Oganesson|ওগানেসন
`.trim();

  const elements = rawElements.split("\n").map((line, index) => {
    const [symbol, name, bn] = line.split("|");
    return {
      number: index + 1,
      symbol,
      name,
      bn
    };
  });

  // =================================
  // COMPOUNDS
  // =================================

  const compounds = [
    ["H₂O","Water","পানি","জীবনের জন্য অপরিহার্য।"],
    ["NaCl","Sodium Chloride","সাধারণ লবণ","খাবারে ব্যবহৃত হয়।"],
    ["CO₂","Carbon Dioxide","কার্বন ডাই-অক্সাইড","সালোকসংশ্লেষণে ব্যবহৃত হয়।"],
    ["NH₃","Ammonia","অ্যামোনিয়া","সার উৎপাদনে ব্যবহৃত হয়।"],
    ["CH₄","Methane","মিথেন","একটি দাহ্য গ্যাস।"],
    ["HCl","Hydrochloric Acid","হাইড্রোক্লোরিক অ্যাসিড","শক্তিশালী অ্যাসিড।"],
    ["H₂SO₄","Sulfuric Acid","সালফিউরিক অ্যাসিড","শিল্পে ব্যবহৃত হয়।"],
    ["HNO₃","Nitric Acid","নাইট্রিক অ্যাসিড","সার উৎপাদনে ব্যবহৃত হয়।"],
    ["NaOH","Sodium Hydroxide","সোডিয়াম হাইড্রোক্সাইড","শক্তিশালী ক্ষার।"],
    ["KOH","Potassium Hydroxide","পটাশিয়াম হাইড্রোক্সাইড","শক্তিশালী ক্ষার।"],
    ["CaCO₃","Calcium Carbonate","ক্যালসিয়াম কার্বনেট","চুনাপাথরের প্রধান উপাদান।"],
    ["NaHCO₃","Sodium Bicarbonate","খাবার সোডা","বেকিংয়ে ব্যবহৃত হয়।"],
    ["C₆H₁₂O₆","Glucose","গ্লুকোজ","কোষের শক্তির উৎস।"],
    ["C₂H₅OH","Ethanol","ইথানল","একটি জৈব যৌগ।"],
    ["H₂O₂","Hydrogen Peroxide","হাইড্রোজেন পারঅক্সাইড","একটি অক্সিডাইজিং যৌগ।"],
    ["CaO","Calcium Oxide","ক্যালসিয়াম অক্সাইড","পোড়া চুন।"],
    ["CuSO₄","Copper Sulfate","কপার সালফেট","নীল স্ফটিক যৌগ।"],
    ["MgO","Magnesium Oxide","ম্যাগনেসিয়াম অক্সাইড","একটি আয়নিক যৌগ।"]
  ];

  // =================================
  // ELECTRON CONFIGURATION
  // =================================

  const electrons = [
    ["H","Hydrogen","1","1s¹"],
    ["He","Helium","2","1s²"],
    ["Li","Lithium","2,1","1s² 2s¹"],
    ["Be","Beryllium","2,2","1s² 2s²"],
    ["B","Boron","2,3","1s² 2s² 2p¹"],
    ["C","Carbon","2,4","1s² 2s² 2p²"],
    ["N","Nitrogen","2,5","1s² 2s² 2p³"],
    ["O","Oxygen","2,6","1s² 2s² 2p⁴"],
    ["F","Fluorine","2,7","1s² 2s² 2p⁵"],
    ["Ne","Neon","2,8","1s² 2s² 2p⁶"],
    ["Na","Sodium","2,8,1","1s² 2s² 2p⁶ 3s¹"],
    ["Mg","Magnesium","2,8,2","1s² 2s² 2p⁶ 3s²"],
    ["Al","Aluminium","2,8,3","[Ne] 3s² 3p¹"],
    ["Si","Silicon","2,8,4","[Ne] 3s² 3p²"],
    ["P","Phosphorus","2,8,5","[Ne] 3s² 3p³"],
    ["S","Sulfur","2,8,6","[Ne] 3s² 3p⁴"],
    ["Cl","Chlorine","2,8,7","[Ne] 3s² 3p⁵"],
    ["Ar","Argon","2,8,8","[Ne] 3s² 3p⁶"],
    ["K","Potassium","2,8,8,1","[Ar] 4s¹"],
    ["Ca","Calcium","2,8,8,2","[Ar] 4s²"],
    ["Fe","Iron","2,8,14,2","[Ar] 3d⁶ 4s²"],
    ["Cu","Copper","2,8,18,1","[Ar] 3d¹⁰ 4s¹"],
    ["Zn","Zinc","2,8,18,2","[Ar] 3d¹⁰ 4s²"]
  ];

  // =================================
  // ACIDS AND BASES
  // =================================

  const acids = [
    ["HCl","Hydrochloric Acid","হাইড্রোক্লোরিক অ্যাসিড","শক্তিশালী অ্যাসিড"],
    ["H₂SO₄","Sulfuric Acid","সালফিউরিক অ্যাসিড","শক্তিশালী অ্যাসিড"],
    ["HNO₃","Nitric Acid","নাইট্রিক অ্যাসিড","শক্তিশালী অ্যাসিড"],
    ["CH₃COOH","Acetic Acid","অ্যাসিটিক অ্যাসিড","দুর্বল অ্যাসিড"],
    ["H₂CO₃","Carbonic Acid","কার্বনিক অ্যাসিড","দুর্বল অ্যাসিড"]
  ];

  const bases = [
    ["NaOH","Sodium Hydroxide","সোডিয়াম হাইড্রোক্সাইড","শক্তিশালী ক্ষার"],
    ["KOH","Potassium Hydroxide","পটাশিয়াম হাইড্রোক্সাইড","শক্তিশালী ক্ষার"],
    ["Ca(OH)₂","Calcium Hydroxide","ক্যালসিয়াম হাইড্রোক্সাইড","ক্ষার"],
    ["Mg(OH)₂","Magnesium Hydroxide","ম্যাগনেসিয়াম হাইড্রোক্সাইড","ক্ষারীয় যৌগ"],
    ["NH₄OH","Ammonium Hydroxide","অ্যামোনিয়াম হাইড্রোক্সাইড","দুর্বল ক্ষার"]
  ];

  // =================================
  // CHEMICAL REACTIONS
  // =================================

  const reactions = [
    ["সংযোজন বিক্রিয়া","2H₂ + O₂ → 2H₂O","একাধিক পদার্থ যুক্ত হয়ে একটি যৌগ তৈরি করে।"],
    ["বিয়োজন বিক্রিয়া","CaCO₃ → CaO + CO₂","একটি যৌগ ভেঙে একাধিক পদার্থ তৈরি করে।"],
    ["প্রতিস্থাপন বিক্রিয়া","Zn + CuSO₄ → ZnSO₄ + Cu","একটি মৌল অন্য মৌলকে প্রতিস্থাপন করে।"],
    ["দ্বি-প্রতিস্থাপন বিক্রিয়া","AgNO₃ + NaCl → AgCl + NaNO₃","দুটি যৌগের আয়ন স্থান পরিবর্তন করে।"],
    ["দহন বিক্রিয়া","CH₄ + 2O₂ → CO₂ + 2H₂O","অক্সিজেনের সঙ্গে বিক্রিয়ায় তাপ উৎপন্ন হয়।"],
    ["প্রশমন বিক্রিয়া","HCl + NaOH → NaCl + H₂O","অ্যাসিড ও ক্ষার থেকে লবণ ও পানি তৈরি হয়।"]
  ];

  // =================================
  // HELPER FUNCTIONS
  // =================================

  function header(title, subtitle) {
    return `
      <div class="section-heading">
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
    `;
  }

  function card(title, description, color = "card-1") {
    return `
      <div class="lab-card ${color}">
        <h3>${title}</h3>
        <p>${description}</p>
      </div>
    `;
  }

  function searchBox(value = "") {
    return `
      <input
        id="sectionSearch"
        type="search"
        placeholder="Search in this section..."
        value="${escapeHTML(value)}"
      >
    `;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#39;"
    })[char]);
  }

  function bindSearch(callback) {
    const input = document.getElementById("sectionSearch");
    if (!input) return;

    input.addEventListener("input", () => {
      const value = input.value;
      const position = input.selectionStart;
      callback(value);
      const next = document.getElementById("sectionSearch");
      next?.focus();
      next?.setSelectionRange(position, position);
    });
  }

  function showDetails(title, html) {
    content.innerHTML = `
      <button class="back-btn" onclick="showHome()">← Back</button>
      <h2>${escapeHTML(title)}</h2>
      <div class="info-card">${html}</div>
    `;
    content.scrollIntoView({behavior:"smooth"});
  }

  // =================================
  // PERIODIC TABLE
  // =================================

  function periodicPage(query = "") {
    const filtered = elements.filter(e =>
      `${e.number} ${e.symbol} ${e.name} ${e.bn}`
        .toLowerCase().includes(query.toLowerCase())
    );

    content.innerHTML = `
      ${header("Periodic Table","Explore all 118 elements")}
      ${searchBox(query)}
      <p>মোট মৌল: ${elements.length}</p>
      <div class="card-grid">
        ${filtered.map(e => `
          <div class="lab-card card-1 element-card"
               onclick="elementDetails(${e.number})">
            <small>${e.number}</small>
            <h2>${e.symbol}</h2>
            <h3>${e.name}</h3>
            <p>${e.bn}</p>
          </div>
        `).join("")}
      </div>
      ${filtered.length ? "" : "<p>কোনো মৌল পাওয়া যায়নি।</p>"}
    `;

    bindSearch(periodicPage);
  }

  window.elementDetails = number => {
    const e = elements[number - 1];
    if (!e) return;

    showDetails(e.name, `
      <h1>${e.symbol}</h1>
      <p>বাংলা নাম: ${e.bn}</p>
      <p>English Name: ${e.name}</p>
      <p>Atomic Number: ${e.number}</p>
      <p>Proton Number: ${e.number}</p>
      <p>Neutral Atom Electron Number: ${e.number}</p>
      <p>পারমাণবিক ভর: নির্দিষ্ট আইসোটোপভেদে পরিবর্তিত হয়।</p>
    `);
  };

  // =================================
  // ATOMIC STRUCTURE
  // =================================

  function atomPage() {
    content.innerHTML = `
      ${header("Atomic Structure","পরমাণুর গঠন সম্পর্কে জানো")}

      <div class="info-card">
        <h2>⚛️ পরমাণু কী?</h2>
        <p>মৌলের ধর্ম বজায় রাখা ক্ষুদ্রতম কণাকে পরমাণু বলে।</p>
      </div>

      <div class="info-card">
        <h3>🔴 প্রোটন (Proton)</h3>
        <p>ধনাত্মক আধানযুক্ত কণা। এটি নিউক্লিয়াসে থাকে।</p>
        <p>আধান: +1</p>
      </div>

      <div class="info-card">
        <h3>⚪ নিউট্রন (Neutron)</h3>
        <p>আধানহীন কণা। এটি নিউক্লিয়াসে থাকে।</p>
        <p>আধান: 0</p>
      </div>

      <div class="info-card">
        <h3>🔵 ইলেকট্রন (Electron)</h3>
        <p>ঋণাত্মক আধানযুক্ত কণা। এটি নিউক্লিয়াসের বাইরের অঞ্চলে থাকে।</p>
        <p>আধান: -1</p>
      </div>

      <div class="info-card">
        <h3>গুরুত্বপূর্ণ সূত্র</h3>
        <p>পারমাণবিক সংখ্যা = প্রোটন সংখ্যা</p>
        <p>ভরসংখ্যা = প্রোটন + নিউট্রন</p>
        <p>নিরপেক্ষ পরমাণুতে প্রোটন = ইলেকট্রন</p>
      </div>

      <div class="info-card">
        <h3>হাইড্রোজেন পরমাণু</h3>
        <p>প্রোটন: ১</p>
        <p>নিউট্রন: ০ (সাধারণ হাইড্রোজেন-১)</p>
        <p>ইলেকট্রন: ১</p>
      </div>
    `;
  }

  // =================================
  // ELECTRON CONFIGURATION
  // =================================

  function electronPage(query = "") {
    const filtered = electrons.filter(e =>
      e.join(" ").toLowerCase().includes(query.toLowerCase())
    );

    content.innerHTML = `
      ${header("Electron Configuration","ইলেকট্রন বিন্যাস")}
      ${searchBox(query)}

      <div class="card-grid">
        ${filtered.map(e => `
          <div class="lab-card card-3">
            <h2>${e[0]}</h2>
            <h3>${e[1]}</h3>
            <p>Shell: ${e[2]}</p>
            <h3>${e[3]}</h3>
          </div>
        `).join("")}
      </div>

      <div class="info-card">
        <h3>ইলেকট্রন বিন্যাস কী?</h3>
        <p>পরমাণুর বিভিন্ন শক্তিস্তর ও উপশক্তিস্তরে ইলেকট্রনের বণ্টনকে ইলেকট্রন বিন্যাস বলে।</p>
        <p>প্রথম ২০টি মৌলের খোলক বিন্যাসে 2, 8, 8, 2 নিয়মটি সাধারণভাবে ব্যবহৃত হয়।</p>
      </div>

      ${filtered.length ? "" : "<p>কোনো তথ্য পাওয়া যায়নি।</p>"}
    `;

    bindSearch(electronPage);
  }

  // =================================
  // CHEMICAL COMPOUNDS
  // =================================

  function compoundsPage(query = "") {
    const filtered = compounds.filter(e =>
      e.join(" ").toLowerCase().includes(query.toLowerCase())
    );

    content.innerHTML = `
      ${header("Chemical Compounds","রাসায়নিক যৌগ")}
      ${searchBox(query)}

      <div class="card-grid">
        ${filtered.map(e => `
          <div class="lab-card card-4">
            <h2>${e[0]}</h2>
            <h3>${e[1]}</h3>
            <p>${e[2]}</p>
            <p>${e[3]}</p>
          </div>
        `).join("")}
      </div>

      ${filtered.length ? "" : "<p>কোনো যৌগ পাওয়া যায়নি।</p>"}
    `;

    bindSearch(compoundsPage);
  }

  // =================================
  // ACIDS AND BASES
  // =================================

  function acidsPage(query = "") {
    const all = [
      ...acids.map(e => [...e, "Acid"]),
      ...bases.map(e => [...e, "Base"])
    ];

    const filtered = all.filter(e =>
      e.join(" ").toLowerCase().includes(query.toLowerCase())
    );

    content.innerHTML = `
      ${header("Acids & Bases","অ্যাসিড ও ক্ষার")}
      ${searchBox(query)}

      <div class="card-grid">
        ${filtered.map(e => `
          <div class="lab-card ${e[4] === "Acid" ? "card-5" : "card-3"}">
            <h2>${e[0]}</h2>
            <h3>${e[1]}</h3>
            <p>${e[2]}</p>
            <p>${e[3]}</p>
            <p>${e[4]}</p>
          </div>
        `).join("")}
      </div>

      <div class="info-card">
        <h3>pH Scale</h3>
        <p>pH 7-এর কম: অম্লীয়</p>
        <p>pH 7: নিরপেক্ষ</p>
        <p>pH 7-এর বেশি: ক্ষারীয়</p>
        <p>সাধারণ জলীয় দ্রবণের ক্ষেত্রে pH স্কেল সাধারণত ০–১৪ হিসেবে দেখানো হয়।</p>
      </div>

      ${filtered.length ? "" : "<p>কোনো তথ্য পাওয়া যায়নি।</p>"}
    `;

    bindSearch(acidsPage);
  }

  // =================================
  // CHEMICAL REACTIONS
  // =================================

  function reactionsPage(query = "") {
    const filtered = reactions.filter(e =>
      e.join(" ").toLowerCase().includes(query.toLowerCase())
    );

    content.innerHTML = `
      ${header("Chemical Reactions","রাসায়নিক বিক্রিয়া")}
      ${searchBox(query)}

      ${filtered.map(e => `
        <div class="info-card">
          <h3>${e[0]}</h3>
          <h2>${e[1]}</h2>
          <p>${e[2]}</p>
        </div>
      `).join("")}

      ${filtered.length ? "" : "<p>কোনো বিক্রিয়া পাওয়া যায়নি।</p>"}
    `;

    bindSearch(reactionsPage);
  }

  // =================================
  // NAVIGATION
  // =================================

  window.openPage = function(page) {
    const pages = {
      periodic: periodicPage,
      atom: atomPage,
      electron: electronPage,
      compounds: compoundsPage,
      acids: acidsPage,
      reactions: reactionsPage
    };

    if (!pages[page]) return;

    pages[page]();

    if (globalSearch) globalSearch.value = "";

    content.scrollIntoView({behavior:"smooth"});
  };

  window.showHome = function() {
    content.innerHTML = `
      <h2>Welcome to ChemLab</h2>
      <p>Select a laboratory section to get started.</p>
    `;
    if (globalSearch) globalSearch.value = "";
  };

  // =================================
  // GLOBAL SEARCH
  // =================================

  if (globalSearch) {
    globalSearch.addEventListener("input", () => {
      const query = globalSearch.value.trim().toLowerCase();

      const cards = document.querySelectorAll(".lab-card");

      cards.forEach(card => {
        card.style.display =
          card.innerText.toLowerCase().includes(query) ? "" : "none";
      });

      if (!query) {
        cards.forEach(card => card.style.display = "");
      }
    });
  }

  // =================================
  // SERVICE WORKER
  // =================================

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js")
        .then(registration => {
          console.log("ChemLab Service Worker:", registration.scope);
        })
        .catch(error => {
          console.error("Service Worker Error:", error);
        });
    });
  }

  console.log("ChemLab Fully Loaded!");
});
