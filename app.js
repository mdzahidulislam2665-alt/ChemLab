
/* =========================================
   CHEMLAB - FUTURISTIC SCIENCE LAB
   APP.JS
   Navigation + Search + 118 Elements
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  console.log("ChemLab Science Laboratory Started");

  const content = document.getElementById("pageContent");
  const dashboard = document.getElementById("dashboard");
  const hero = document.getElementById("heroSection");
  const homeSearch = document.getElementById("homeSearch");
  const globalSearch = document.getElementById("elementSearch");
  const splash = document.getElementById("splashScreen");
  const installBtn = document.getElementById("installBtn");
  const installMessage = document.getElementById("installMessage");

  let currentPage = "";
  let deferredPrompt = null;

  // =========================================
  // 118 ELEMENT DATABASE
  // Symbol | Name | Atomic Mass | Bengali Name
  // =========================================

  const rawElements = `
H|Hydrogen|1.008|হাইড্রোজেন
He|Helium|4.0026|হিলিয়াম
Li|Lithium|6.94|লিথিয়াম
Be|Beryllium|9.0122|বেরিলিয়াম
B|Boron|10.81|বোরন
C|Carbon|12.011|কার্বন
N|Nitrogen|14.007|নাইট্রোজেন
O|Oxygen|15.999|অক্সিজেন
F|Fluorine|18.998|ফ্লোরিন
Ne|Neon|20.180|নিয়ন
Na|Sodium|22.990|সোডিয়াম
Mg|Magnesium|24.305|ম্যাগনেসিয়াম
Al|Aluminium|26.982|অ্যালুমিনিয়াম
Si|Silicon|28.085|সিলিকন
P|Phosphorus|30.974|ফসফরাস
S|Sulfur|32.06|সালফার
Cl|Chlorine|35.45|ক্লোরিন
Ar|Argon|39.948|আর্গন
K|Potassium|39.098|পটাশিয়াম
Ca|Calcium|40.078|ক্যালসিয়াম
Sc|Scandium|44.956|স্ক্যান্ডিয়াম
Ti|Titanium|47.867|টাইটানিয়াম
V|Vanadium|50.942|ভ্যানাডিয়াম
Cr|Chromium|51.996|ক্রোমিয়াম
Mn|Manganese|54.938|ম্যাঙ্গানিজ
Fe|Iron|55.845|লোহা
Co|Cobalt|58.933|কোবাল্ট
Ni|Nickel|58.693|নিকেল
Cu|Copper|63.546|তামা
Zn|Zinc|65.38|দস্তা
Ga|Gallium|69.723|গ্যালিয়াম
Ge|Germanium|72.630|জার্মেনিয়াম
As|Arsenic|74.922|আর্সেনিক
Se|Selenium|78.971|সেলেনিয়াম
Br|Bromine|79.904|ব্রোমিন
Kr|Krypton|83.798|ক্রিপ্টন
Rb|Rubidium|85.468|রুবিডিয়াম
Sr|Strontium|87.62|স্ট্রনশিয়াম
Y|Yttrium|88.906|ইট্রিয়াম
Zr|Zirconium|91.224|জিরকোনিয়াম
Nb|Niobium|92.906|নিওবিয়াম
Mo|Molybdenum|95.95|মলিবডেনাম
Tc|Technetium|98|টেকনেশিয়াম
Ru|Ruthenium|101.07|রুথেনিয়াম
Rh|Rhodium|102.91|রোডিয়াম
Pd|Palladium|106.42|প্যালাডিয়াম
Ag|Silver|107.87|রূপা
Cd|Cadmium|112.41|ক্যাডমিয়াম
In|Indium|114.82|ইন্ডিয়াম
Sn|Tin|118.71|টিন
Sb|Antimony|121.76|অ্যান্টিমনি
Te|Tellurium|127.60|টেলুরিয়াম
I|Iodine|126.90|আয়োডিন
Xe|Xenon|131.29|জেনন
Cs|Caesium|132.91|সিজিয়াম
Ba|Barium|137.33|বেরিয়াম
La|Lanthanum|138.91|ল্যান্থানাম
Ce|Cerium|140.12|সেরিয়াম
Pr|Praseodymium|140.91|প্রাসিওডিমিয়াম
Nd|Neodymium|144.24|নিওডিমিয়াম
Pm|Promethium|145|প্রমিথিয়াম
Sm|Samarium|150.36|সামারিয়াম
Eu|Europium|151.96|ইউরোপিয়াম
Gd|Gadolinium|157.25|গ্যাডোলিনিয়াম
Tb|Terbium|158.93|টার্বিয়াম
Dy|Dysprosium|162.50|ডিসপ্রোসিয়াম
Ho|Holmium|164.93|হলমিয়াম
Er|Erbium|167.26|এরবিয়াম
Tm|Thulium|168.93|থুলিয়াম
Yb|Ytterbium|173.05|ইটারবিয়াম
Lu|Lutetium|174.97|লুটেশিয়াম
Hf|Hafnium|178.49|হাফনিয়াম
Ta|Tantalum|180.95|ট্যান্টালাম
W|Tungsten|183.84|টাংস্টেন
Re|Rhenium|186.21|রেনিয়াম
Os|Osmium|190.23|অসমিয়াম
Ir|Iridium|192.22|ইরিডিয়াম
Pt|Platinum|195.08|প্লাটিনাম
Au|Gold|196.97|সোনা
Hg|Mercury|200.59|পারদ
Tl|Thallium|204.38|থ্যালিয়াম
Pb|Lead|207.2|সীসা
Bi|Bismuth|208.98|বিসমাথ
Po|Polonium|209|পোলোনিয়াম
At|Astatine|210|অ্যাস্টাটিন
Rn|Radon|222|রেডন
Fr|Francium|223|ফ্রান্সিয়াম
Ra|Radium|226|রেডিয়াম
Ac|Actinium|227|অ্যাক্টিনিয়াম
Th|Thorium|232.04|থোরিয়াম
Pa|Protactinium|231.04|প্রোট্যাক্টিনিয়াম
U|Uranium|238.03|ইউরেনিয়াম
Np|Neptunium|237|নেপচুনিয়াম
Pu|Plutonium|244|প্লুটোনিয়াম
Am|Americium|243|আমেরিসিয়াম
Cm|Curium|247|কিউরিয়াম
Bk|Berkelium|247|বার্কেলিয়াম
Cf|Californium|251|ক্যালিফোর্নিয়াম
Es|Einsteinium|252|আইনস্টাইনিয়াম
Fm|Fermium|257|ফার্মিয়াম
Md|Mendelevium|258|মেন্ডেলেভিয়াম
No|Nobelium|259|নোবেলিয়াম
Lr|Lawrencium|266|লরেনসিয়াম
Rf|Rutherfordium|267|রাদারফোর্ডিয়াম
Db|Dubnium|268|ডাবনিয়াম
Sg|Seaborgium|269|সিবর্গিয়াম
Bh|Bohrium|270|বোহরিয়াম
Hs|Hassium|277|হ্যাসিয়াম
Mt|Meitnerium|278|মাইটনারিয়াম
Ds|Darmstadtium|281|ডার্মস্টাডটিয়াম
Rg|Roentgenium|282|রন্টজেনিয়াম
Cn|Copernicium|285|কোপার্নিসিয়াম
Nh|Nihonium|286|নিহোনিয়াম
Fl|Flerovium|289|ফ্লেরোভিয়াম
Mc|Moscovium|290|মস্কোভিয়াম
Lv|Livermorium|293|লিভারমোরিয়াম
Ts|Tennessine|294|টেনেসিন
Og|Oganesson|294|ওগানেসন
`.trim();

  const elements = rawElements.split("\n").map((line, index) => {
    const [symbol, name, mass, bn] = line.split("|");

    return {
      number: index + 1,
      symbol,
      name,
      mass,
      bn
    };
  });

  // =========================================
  // COMPOUNDS DATABASE
  // =========================================

  const compounds = [
    ["H2O","Water","পানি","18.015","জীবনের জন্য অপরিহার্য যৌগ।"],
    ["NaCl","Sodium Chloride","সোডিয়াম ক্লোরাইড","58.44","সাধারণ খাবার লবণ।"],
    ["CO2","Carbon Dioxide","কার্বন ডাই-অক্সাইড","44.01","উদ্ভিদের সালোকসংশ্লেষণে ব্যবহৃত হয়।"],
    ["NH3","Ammonia","অ্যামোনিয়া","17.03","একটি নাইট্রোজেনযুক্ত যৌগ।"],
    ["CH4","Methane","মিথেন","16.04","প্রাকৃতিক গ্যাসের প্রধান উপাদান।"],
    ["H2SO4","Sulfuric Acid","সালফিউরিক অ্যাসিড","98.08","শক্তিশালী খনিজ অ্যাসিড।"],
    ["HCl","Hydrochloric Acid","হাইড্রোক্লোরিক অ্যাসিড","36.46","গ্যাস্ট্রিক রসে উপস্থিত থাকে।"],
    ["HNO3","Nitric Acid","নাইট্রিক অ্যাসিড","63.01","একটি শক্তিশালী খনিজ অ্যাসিড।"],
    ["NaOH","Sodium Hydroxide","সোডিয়াম হাইড্রোক্সাইড","40.00","একটি শক্তিশালী ক্ষার।"],
    ["KOH","Potassium Hydroxide","পটাশিয়াম হাইড্রোক্সাইড","56.11","একটি শক্তিশালী ক্ষার।"],
    ["CaCO3","Calcium Carbonate","ক্যালসিয়াম কার্বনেট","100.09","চুনাপাথরের প্রধান উপাদান।"],
    ["NaHCO3","Sodium Bicarbonate","সোডিয়াম বাইকার্বনেট","84.01","বেকিং সোডা নামে পরিচিত।"],
    ["C6H12O6","Glucose","গ্লুকোজ","180.16","একটি সরল শর্করা।"],
    ["C2H5OH","Ethanol","ইথানল","46.07","একটি জৈব অ্যালকোহল।"],
    ["H2O2","Hydrogen Peroxide","হাইড্রোজেন পারঅক্সাইড","34.01","একটি পারঅক্সাইড যৌগ।"],
    ["CaO","Calcium Oxide","ক্যালসিয়াম অক্সাইড","56.08","পোড়া চুন নামে পরিচিত।"],
    ["CO","Carbon Monoxide","কার্বন মনোক্সাইড","28.01","বিষাক্ত গ্যাস।"],
    ["SO2","Sulfur Dioxide","সালফার ডাই-অক্সাইড","64.07","একটি বর্ণহীন গ্যাস।"],
    ["MgO","Magnesium Oxide","ম্যাগনেসিয়াম অক্সাইড","40.30","একটি ধাতব অক্সাইড।"],
    ["KNO3","Potassium Nitrate","পটাশিয়াম নাইট্রেট","101.10","একটি আয়নিক যৌগ।"]
  ];

  const acids = [
    ["HCl","Hydrochloric Acid","হাইড্রোক্লোরিক অ্যাসিড","Strong"],
    ["H2SO4","Sulfuric Acid","সালফিউরিক অ্যাসিড","Strong"],
    ["HNO3","Nitric Acid","নাইট্রিক অ্যাসিড","Strong"],
    ["CH3COOH","Acetic Acid","অ্যাসিটিক অ্যাসিড","Weak"],
    ["H2CO3","Carbonic Acid","কার্বনিক অ্যাসিড","Weak"],
    ["H3PO4","Phosphoric Acid","ফসফরিক অ্যাসিড","Weak"],
    ["HCOOH","Formic Acid","ফর্মিক অ্যাসিড","Weak"],
    ["NaOH","Sodium Hydroxide","সোডিয়াম হাইড্রোক্সাইড","Strong Base"],
    ["KOH","Potassium Hydroxide","পটাশিয়াম হাইড্রোক্সাইড","Strong Base"],
    ["Ca(OH)2","Calcium Hydroxide","ক্যালসিয়াম হাইড্রোক্সাইড","Base"],
    ["NH4OH","Ammonium Hydroxide","অ্যামোনিয়াম হাইড্রোক্সাইড","Weak Base"]
  ];

  const reactions = [
    ["Combination","সংযোজন বিক্রিয়া","A + B → AB","দুই বা ততোধিক পদার্থ যুক্ত হয়ে একটি নতুন পদার্থ তৈরি করে।"],
    ["Decomposition","বিয়োজন বিক্রিয়া","AB → A + B","একটি যৌগ ভেঙে একাধিক পদার্থ তৈরি হয়।"],
    ["Displacement","প্রতিস্থাপন বিক্রিয়া","A + BC → AC + B","একটি মৌল অন্য মৌলকে প্রতিস্থাপন করে।"],
    ["Double Displacement","দ্বি-প্রতিস্থাপন","AB + CD → AD + CB","দুটি যৌগের আয়নের বিনিময় ঘটে।"],
    ["Combustion","দহন বিক্রিয়া","Fuel + O2 → Products","অক্সিজেনের সঙ্গে বিক্রিয়ায় শক্তি নির্গত হয়।"],
    ["Neutralization","প্রশমন বিক্রিয়া","Acid + Base → Salt + Water","অ্যাসিড ও ক্ষারের বিক্রিয়ায় লবণ ও পানি তৈরি হয়।"],
    ["Oxidation","জারণ বিক্রিয়া","Loss of electrons","ইলেকট্রন ত্যাগের প্রক্রিয়া।"],
    ["Reduction","বিজারণ বিক্রিয়া","Gain of electrons","ইলেকট্রন গ্রহণের প্রক্রিয়া।"]
  ];

  // =========================================
  // ELEMENT CATEGORY
  // =========================================

  function getCategory(n) {
    if ([1,2,6,7,8,9,10,15,16,17,18,34,35,36,53,54,85,86,117,118].includes(n))
      return "Nonmetal";

    if ([3,11,19,37,55,87].includes(n))
      return "Alkali Metal";

    if ([4,12,20,38,56,88].includes(n))
      return "Alkaline Earth";

    if (n >= 57 && n <= 71)
      return "Lanthanide";

    if (n >= 89 && n <= 103)
      return "Actinide";

    if ([5,14,32,33,51,52].includes(n))
      return "Metalloid";

    if ([13,31,49,50,81,82,83,84].includes(n))
      return "Post-transition Metal";

    if (n >= 104 && n <= 112)
      return "Transition Metal";

    if ([21,22,23,24,25,26,27,28,29,30,39,40,41,42,43,44,45,46,47,48,72,73,74,75,76,77,78,79,80].includes(n))
      return "Transition Metal";

    return "Unknown";
  }

  // =========================================
  // ELECTRON CONFIGURATION
  // Simplified Madelung filling model
  // =========================================

  function getElectronConfig(z) {
    const orbitals = [
      [1,"s",2],[2,"s",2],[2,"p",6],
      [3,"s",2],[3,"p",6],[4,"s",2],
      [3,"d",10],[4,"p",6],[5,"s",2],
      [4,"d",10],[5,"p",6],[6,"s",2],
      [4,"f",14],[5,"d",10],[6,"p",6],
      [7,"s",2],[5,"f",14],[6,"d",10],
      [7,"p",6]
    ];

    let remaining = z;
    const result = [];

    for (const [level, orbital, capacity] of orbitals) {
      if (remaining <= 0) break;

      const electrons = Math.min(remaining, capacity);
      result.push(`${level}${orbital}${electrons}`);
      remaining -= electrons;
    }

    return result.join(" ");
  }

  function getShells(z) {
    const orbitals = [
      [1,0,2],[2,0,2],[2,1,6],
      [3,0,2],[3,1,6],[4,0,2],
      [3,2,10],[4,1,6],[5,0,2],
      [4,2,10],[5,1,6],[6,0,2],
      [4,3,14],[5,2,10],[6,1,6],
      [7,0,2],[5,3,14],[6,2,10],
      [7,1,6]
    ];

    const shells = [0,0,0,0,0,0,0];
    let remaining = z;

    for (const [level, orbital, capacity] of orbitals) {
      if (remaining <= 0) break;

      const amount = Math.min(remaining, capacity);
      shells[level - 1] += amount;
      remaining -= amount;
    }

    return shells.filter(n => n > 0);
  }

  // =========================================
  // COMMON ELEMENT DETAILS
  // =========================================

  const uses = {
    H: "জ্বালানি গবেষণা, পানি ও রাসায়নিক শিল্পে গুরুত্বপূর্ণ।",
    He: "বেলুন, ক্রায়োজেনিক গবেষণা ও বিশেষ গ্যাস মিশ্রণে ব্যবহৃত হয়।",
    C: "জীবদেহ, জ্বালানি, গ্রাফাইট ও হীরার গুরুত্বপূর্ণ উপাদান।",
    N: "সার ও বিভিন্ন রাসায়নিক শিল্পে ব্যবহৃত হয়।",
    O: "শ্বসন ও চিকিৎসাক্ষেত্রে গুরুত্বপূর্ণ।",
    Na: "সোডিয়াম যৌগ ও রাসায়নিক শিল্পে ব্যবহৃত হয়।",
    Mg: "হালকা ধাতু ও সংকর ধাতু তৈরিতে ব্যবহৃত হয়।",
    Al: "বিমান, প্যাকেজিং ও নির্মাণশিল্পে ব্যবহৃত হয়।",
    Si: "কম্পিউটার চিপ ও সোলার সেলে ব্যবহৃত হয়।",
    S: "সালফিউরিক অ্যাসিড তৈরিতে ব্যবহৃত হয়।",
    Cl: "পানি শোধন ও বিভিন্ন রাসায়নিক শিল্পে ব্যবহৃত হয়।",
    Ca: "হাড়, দাঁত ও চুনাপাথরের গুরুত্বপূর্ণ উপাদান।",
    Fe: "ইস্পাত ও নির্মাণশিল্পের গুরুত্বপূর্ণ ধাতু।",
    Cu: "বৈদ্যুতিক তার ও তড়িৎ পরিবাহীতে ব্যবহৃত হয়।",
    Zn: "ধাতুতে সুরক্ষামূলক প্রলেপ দিতে ব্যবহৃত হয়।",
    Ag: "গয়না, ইলেকট্রনিক্স ও বিশেষ আবরণে ব্যবহৃত হয়।",
    Au: "গয়না ও ইলেকট্রনিক্সে ব্যবহৃত হয়।",
    Hg: "বিশেষ বৈজ্ঞানিক যন্ত্রে ঐতিহাসিকভাবে ব্যবহৃত হয়েছে।",
    Pb: "ব্যাটারি ও কিছু শিল্পক্ষেত্রে ব্যবহৃত হয়।",
    U: "পারমাণবিক শক্তি উৎপাদনে ব্যবহৃত হয়।"
  };

  // =========================================
  // SEARCH NORMALIZATION
  // =========================================

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/\s+/g, "")
      .trim();
  }

  function noResults(query) {
    return `
      <div class="empty-lab">
        <div class="empty-lab-icon">⌕</div>
        <h2>No Results Found</h2>
        <p>"${escapeHTML(query)}" এর কোনো তথ্য পাওয়া যায়নি।</p>
      </div>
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

  // =========================================
  // SPLASH SCREEN
  // =========================================

  function hideSplash() {
    if (splash) {
      splash.classList.add("hide");
    }
  }

  window.addEventListener("load", () => {
    setTimeout(hideSplash, 1700);
  });

  setTimeout(hideSplash, 4500);

  // =========================================
  // INSTALL APP
  // =========================================

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredPrompt = event;

    if (installBtn) {
      installBtn.style.display = "block";
    }
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) {
        showMessage(
          "Install করতে Chrome-এর menu থেকে Add to Home Screen ব্যবহার করুন।"
        );
        return;
      }

      deferredPrompt.prompt();

      const result = await deferredPrompt.userChoice;

      if (result.outcome === "accepted") {
        showMessage("ChemLab Install করা হয়েছে!");
      }

      deferredPrompt = null;
    });
  }

  window.addEventListener("appinstalled", () => {
    showMessage("Welcome to ChemLab!");
  });

  function showMessage(message) {
    if (!installMessage) return;

    installMessage.textContent = message;

    setTimeout(() => {
      installMessage.textContent = "";
    }, 3500);
  }

  // =========================================
  // PAGE NAVIGATION
  // =========================================

  const pages = {
    periodic: {
      title: "Periodic Table",
      subtitle: "Explore all 118 chemical elements",
      icon: "⚛",
      placeholder: "Search element: Hydrogen, H, 1, হাইড্রোজেন..."
    },

    atom: {
      title: "Atomic Structure",
      subtitle: "Explore protons, neutrons and electrons",
      icon: "◉",
      placeholder: "Search atom by name or atomic number..."
    },

    electron: {
      title: "Electron Configuration",
      subtitle: "Explore electron arrangements",
      icon: "〰",
      placeholder: "Search electron configuration..."
    },

    compounds: {
      title: "Chemical Compounds",
      subtitle: "Discover chemical formulas and compounds",
      icon: "🧬",
      placeholder: "Search H2O, NaCl, Water, পানি..."
    },

    acids: {
      title: "Acids & Bases",
      subtitle: "Explore acids, bases and their properties",
      icon: "⚗",
      placeholder: "Search acid, base or chemical formula..."
    },

    reactions: {
      title: "Chemical Reactions",
      subtitle: "Discover chemical reaction types",
      icon: "✧",
      placeholder: "Search reaction name..."
    },

    information: {
      title: "Information Center",
      subtitle: "Learn about ChemLab",
      icon: "⌘",
      placeholder: "Search ChemLab information..."
    }
  };

  window.openPage = function(page) {
    if (!pages[page]) return;

    currentPage = page;

    if (dashboard) dashboard.style.display = "none";
    if (hero) hero.style.display = "none";
    if (homeSearch) homeSearch.style.display = "none";

    content.style.display = "block";

    renderPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  window.goHome = function() {
    currentPage = "";

    content.style.display = "none";

    if (dashboard) dashboard.style.display = "block";
    if (hero) hero.style.display = "block";
    if (homeSearch) homeSearch.style.display = "block";

    if (globalSearch) globalSearch.value = "";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // =========================================
  // PAGE TEMPLATE
  // =========================================

  function renderPage(page) {
    const data = pages[page];

    content.innerHTML = `
      <div class="page-top">

        <button class="back-button" onclick="goHome()">
          ← Back to Home
        </button>

        <div class="page-title-box">
          <div class="page-big-icon">${data.icon}</div>
          <p class="section-label">CHEMLAB LABORATORY</p>
          <h2>${data.title}</h2>
          <p>${data.subtitle}</p>
        </div>

        <div class="page-search">
          <input
            type="search"
            id="pageSearch"
            placeholder="${data.placeholder}"
            autocomplete="off"
          >
        </div>

        <div id="pageResults"></div>

      </div>
    `;

    const search = document.getElementById("pageSearch");

    search.addEventListener("input", event => {
      renderResults(page, event.target.value);
    });

    renderResults(page, "");
  }

  // =========================================
  // PAGE RESULTS
  // =========================================

  function renderResults(page, query) {
    const result = document.getElementById("pageResults");
    if (!result) return;

    switch (page) {
      case "periodic":
        renderPeriodic(query, result);
        break;

      case "atom":
        renderAtom(query, result);
        break;

      case "electron":
        renderElectron(query, result);
        break;

      case "compounds":
        renderCompounds(query, result);
        break;

      case "acids":
        renderAcids(query, result);
        break;

      case "reactions":
        renderReactions(query, result);
        break;

      case "information":
        renderInformation(query, result);
        break;
    }
  }

  // =========================================
  // PERIODIC TABLE
  // =========================================

  function renderPeriodic(query, result) {
    const q = normalize(query);

    const filtered = elements.filter(e =>
      normalize(e.name).includes(q) ||
      normalize(e.symbol).includes(q) ||
      normalize(e.bn).includes(q) ||
      String(e.number).includes(q)
    );

    if (!filtered.length) {
      result.innerHTML = noResults(query);
      return;
    }

    result.innerHTML = `
      <div class="result-count">
        ${filtered.length} ELEMENTS FOUND
      </div>

      <div class="element-grid">
        ${filtered.map(e => `
          <div
            class="element-card"
            onclick="showElement(${e.number})"
            style="--element-color:${getElementColor(e.number)}"
          >
            <span class="element-number">${e.number}</span>
            <span class="element-symbol">${e.symbol}</span>
            <span class="element-name">${e.name}</span>
            <span class="element-mass">${e.mass}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function getElementColor(n) {
    const category = getCategory(n);

    const colors = {
      "Nonmetal": "#22D3EE",
      "Alkali Metal": "#F87171",
      "Alkaline Earth": "#FBBF24",
      "Transition Metal": "#A78BFA",
      "Metalloid": "#34D399",
      "Lanthanide": "#F472B6",
      "Actinide": "#FB923C",
      "Post-transition Metal": "#60A5FA"
    };

    return colors[category] || "#94A3B8";
  }

  // =========================================
  // ELEMENT DETAILS
  // =========================================

  window.showElement = function(number) {
    const e = elements[number - 1];
    if (!e) return;

    const electrons = getShells(number);
    const category = getCategory(number);
    const config = getElectronConfig(number);

    const details = document.getElementById("elementDetails");
    const result = document.getElementById("pageResults");

    const box = `
      <div class="element-details" style="--element-color:${getElementColor(number)}">

        <button class="back-button" onclick="backToElements()">
          ← All Elements
        </button>

        <div class="atom-visual-card">

          <div class="atom-visual">
            <div class="atom-nucleus">${e.symbol}</div>

            ${electrons.map((count, index) => `
              <div
                class="atom-shell"
                style="
                  --shell-size:${90 + index * 48}px;
                  --shell-speed:${5 + index * 2}s;
                "
              >
                <span class="shell-electron"></span>
              </div>
            `).join("")}
          </div>

          <p>INTERACTIVE ATOMIC MODEL</p>

          <h2>${e.name}</h2>
          <h3>${e.bn}</h3>
          <div class="big-symbol">${e.symbol}</div>

        </div>

        <div class="element-stats">

          <div class="stat-card">
            <span>ATOMIC NUMBER</span>
            <strong>${e.number}</strong>
          </div>

          <div class="stat-card">
            <span>ATOMIC MASS</span>
            <strong>${e.mass}</strong>
          </div>

          <div class="stat-card">
            <span>PROTONS</span>
            <strong>${number}</strong>
          </div>

          <div class="stat-card">
            <span>ELECTRONS</span>
            <strong>${number}</strong>
          </div>

          <div class="stat-card">
            <span>NEUTRONS*</span>
            <strong>${Math.max(0,Math.round(Number(e.mass))-number)}</strong>
          </div>

          <div class="stat-card">
            <span>CATEGORY</span>
            <strong>${category}</strong>
          </div>

        </div>

        <div class="science-info-card">
          <h3>⚛ Electron Shell Distribution</h3>

          <div class="shell-list">
            ${electrons.map((count,index) => `
              <div class="shell-row">
                <span>${String.fromCharCode(75+index)} Shell</span>
                <strong>${count} Electrons</strong>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="science-info-card">
          <h3>⌘ Electron Configuration</h3>
          <p class="config-text">${config}</p>
        </div>

        <div class="science-info-card">
          <h3>◈ About This Element</h3>
          <p>${uses[e.symbol] || `${e.name} একটি রাসায়নিক মৌল। এর বৈশিষ্ট্য, গঠন ও ব্যবহার সম্পর্কে রসায়নে অধ্যয়ন করা হয়।`}</p>
        </div>

        <p class="data-note">
          *Neutron সংখ্যা আনুমানিক; এখানে পারমাণবিক ভরকে নিকটতম পূর্ণসংখ্যায় নেওয়া হয়েছে।
          Electron configuration সাধারণ Madelung filling model অনুযায়ী দেখানো।
          কিছু মৌলের প্রকৃত বিন্যাসে ব্যতিক্রম রয়েছে।
        </p>

      </div>
    `;

    if (result) {
      result.innerHTML = box;
    }
  };

  window.backToElements = function() {
    renderPeriodic(
      document.getElementById("pageSearch")?.value || "",
      document.getElementById("pageResults")
    );
  };

  // =========================================
  // ATOMIC STRUCTURE
  // =========================================

  function renderAtom(query, result) {
    const q = normalize(query);

    const filtered = elements.filter(e =>
      normalize(e.name).includes(q) ||
      normalize(e.bn).includes(q) ||
      normalize(e.symbol).includes(q) ||
      String(e.number).includes(q)
    );

    if (!filtered.length) {
      result.innerHTML = noResults(query);
      return;
    }

    result.innerHTML = `
      <div class="result-count">ATOMIC STRUCTURE DATABASE</div>

      <div class="science-list">
        ${filtered.map(e => `
          <div class="science-item" onclick="showElement(${e.number})">
            <div class="science-item-icon">⚛</div>
            <div>
              <h3>${e.name} (${e.symbol})</h3>
              <p>${e.bn} • Atomic Number ${e.number}</p>
            </div>
            <span>↗</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  // =========================================
  // ELECTRON CONFIGURATION
  // =========================================

  function renderElectron(query, result) {
    const q = normalize(query);

    const filtered = elements.filter(e =>
      normalize(e.name).includes(q) ||
      normalize(e.symbol).includes(q) ||
      normalize(e.bn).includes(q) ||
      String(e.number).includes(q)
    );

    if (!filtered.length) {
      result.innerHTML = noResults(query);
      return;
    }

    result.innerHTML = `
      <div class="result-count">ELECTRON CONFIGURATION DATABASE</div>

      <div class="science-list">
        ${filtered.map(e => `
          <div class="config-card" onclick="showElement(${e.number})">
            <div class="config-head">
              <strong>${e.symbol}</strong>
              <div>
                <h3>${e.name}</h3>
                <p>Atomic Number: ${e.number}</p>
              </div>
            </div>

            <div class="config-value">
              ${getElectronConfig(e.number)}
            </div>

            <p>Shells: ${getShells(e.number).join(" • ")}</p>
            <span class="config-link">View Full Details ↗</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  // =========================================
  // CHEMICAL COMPOUNDS
  // =========================================

  function renderCompounds(query, result) {
    const q = normalize(query);

    const filtered = compounds.filter(c =>
      c.some(v => normalize(v).includes(q))
    );

    if (!filtered.length) {
      result.innerHTML = noResults(query);
      return;
    }

    result.innerHTML = `
      <div class="result-count">${filtered.length} COMPOUNDS FOUND</div>

      <div class="science-list">
        ${filtered.map(c => `
          <div class="compound-card">
            <div class="compound-formula">${c[0]}</div>

            <div class="compound-info">
              <h3>${c[1]}</h3>
              <p>${c[2]}</p>
              <p>Molar Mass: ${c[3]} g/mol</p>
              <p>${c[4]}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // =========================================
  // ACIDS & BASES
  // =========================================

  function renderAcids(query, result) {
    const q = normalize(query);

    const filtered = acids.filter(c =>
      c.some(v => normalize(v).includes(q))
    );

    if (!filtered.length) {
      result.innerHTML = noResults(query);
      return;
    }

    result.innerHTML = `
      <div class="result-count">${filtered.length} ACIDS & BASES FOUND</div>

      <div class="science-list">
        ${filtered.map(c => `
          <div class="acid-card">
            <div class="acid-formula">${c[0]}</div>

            <div>
              <h3>${c[1]}</h3>
              <p>${c[2]}</p>
              <span class="acid-strength">${c[3]}</span>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="science-info-card">
        <h3>pH Scale Information</h3>
        <p>pH 7-এর নিচে সাধারণত অম্লীয়, pH 7 নিরপেক্ষ এবং pH 7-এর ওপরে ক্ষারীয় দ্রবণ নির্দেশ করে (সাধারণ জলীয় অবস্থায়)।</p>
      </div>
    `;
  }

  // =========================================
  // CHEMICAL REACTIONS
  // =========================================

  function renderReactions(query, result) {
    const q = normalize(query);

    const filtered = reactions.filter(r =>
      r.some(v => normalize(v).includes(q))
    );

    if (!filtered.length) {
      result.innerHTML = noResults(query);
      return;
    }

    result.innerHTML = `
      <div class="result-count">${filtered.length} REACTION TYPES</div>

      <div class="science-list">
        ${filtered.map(r => `
          <div class="reaction-card">
            <h3>${r[1]}</h3>
            <p>${r[0]}</p>
            <div class="reaction-equation">${r[2]}</div>
            <p>${r[3]}</p>
          </div>
        `).join("")}
      </div>
    `;
  }

  // =========================================
  // INFORMATION CENTER
  // =========================================

  const information = [
    ["About ChemLab","ChemLab একটি ইন্টারঅ্যাকটিভ বিজ্ঞান ও রসায়ন শিক্ষার প্ল্যাটফর্ম।"],
    ["Periodic Table","Periodic Table-এ বর্তমানে স্বীকৃত ১১৮টি রাসায়নিক মৌল রয়েছে।"],
    ["Atomic Number","কোনো মৌলের নিউক্লিয়াসে প্রোটনের সংখ্যাকে পারমাণবিক সংখ্যা বলে।"],
    ["Atomic Mass","কোনো মৌলের পরমাণুর ভরের পরিমাপকে পারমাণবিক ভর বলা হয়।"],
    ["Electron","ইলেকট্রন হলো ঋণাত্মক আধানযুক্ত উপপারমাণবিক কণা।"],
    ["Proton","প্রোটন হলো ধনাত্মক আধানযুক্ত উপপারমাণবিক কণা।"],
    ["Neutron","নিউট্রন হলো আধানহীন উপপারমাণবিক কণা।"],
    ["Molecule","দুই বা ততোধিক পরমাণু রাসায়নিক বন্ধনে যুক্ত হলে অণু তৈরি হয়।"],
    ["Chemical Bond","পরমাণু বা আয়নকে একত্রে ধরে রাখে রাসায়নিক বন্ধন।"],
    ["Chemical Reaction","যে প্রক্রিয়ায় এক বা একাধিক পদার্থ পরিবর্তিত হয়ে নতুন পদার্থ তৈরি করে।"]
  ];

  function renderInformation(query, result) {
    const q = normalize(query);

    const filtered = information.filter(item =>
      item.some(v => normalize(v).includes(q))
    );

    if (!filtered.length) {
      result.innerHTML = noResults(query);
      return;
    }

    result.innerHTML = `
      <div class="result-count">SCIENCE KNOWLEDGE CENTER</div>

      <div class="science-list">
        ${filtered.map(item => `
          <div class="info-card">
            <div class="info-icon">◈</div>
            <div>
              <h3>${item[0]}</h3>
              <p>${item[1]}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // =========================================
  // HOME SEARCH
  // =========================================

  if (globalSearch) {
    globalSearch.addEventListener("input", () => {
      const query = normalize(globalSearch.value);

      document.querySelectorAll(".lab-card").forEach(card => {
        const match = normalize(card.textContent).includes(query);

        card.style.display = match ? "" : "none";
      });

      const heading = document.querySelector(".section-heading");

      if (heading) {
        heading.style.display = query ? "none" : "";
      }
    });
  }

  // =========================================
  // SERVICE WORKER
  // =========================================

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js")
        .then(() => console.log("ChemLab Offline System Ready"))
        .catch(error => console.log("Service Worker:", error));
    });
  }

});
