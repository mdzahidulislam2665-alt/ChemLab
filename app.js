
/* =========================================
   CHEMLAB - COMPLETE LEARNING APP
========================================= */

document.addEventListener("DOMContentLoaded", () => {
"use strict";

const $ = id => document.getElementById(id);
const splash = $("splashScreen");
const pageContent = $("pageContent");
const installBtn = $("installBtn");
const installMessage = $("installMessage");
const elementSearch = $("elementSearch");

let deferredPrompt = null;
let currentPage = "home";

/* =========================================
   118 ELEMENT DATABASE
========================================= */

const rawElements = `
H|Hydrogen
He|Helium
Li|Lithium
Be|Beryllium
B|Boron
C|Carbon
N|Nitrogen
O|Oxygen
F|Fluorine
Ne|Neon
Na|Sodium
Mg|Magnesium
Al|Aluminium
Si|Silicon
P|Phosphorus
S|Sulfur
Cl|Chlorine
Ar|Argon
K|Potassium
Ca|Calcium
Sc|Scandium
Ti|Titanium
V|Vanadium
Cr|Chromium
Mn|Manganese
Fe|Iron
Co|Cobalt
Ni|Nickel
Cu|Copper
Zn|Zinc
Ga|Gallium
Ge|Germanium
As|Arsenic
Se|Selenium
Br|Bromine
Kr|Krypton
Rb|Rubidium
Sr|Strontium
Y|Yttrium
Zr|Zirconium
Nb|Niobium
Mo|Molybdenum
Tc|Technetium
Ru|Ruthenium
Rh|Rhodium
Pd|Palladium
Ag|Silver
Cd|Cadmium
In|Indium
Sn|Tin
Sb|Antimony
Te|Tellurium
I|Iodine
Xe|Xenon
Cs|Caesium
Ba|Barium
La|Lanthanum
Ce|Cerium
Pr|Praseodymium
Nd|Neodymium
Pm|Promethium
Sm|Samarium
Eu|Europium
Gd|Gadolinium
Tb|Terbium
Dy|Dysprosium
Ho|Holmium
Er|Erbium
Tm|Thulium
Yb|Ytterbium
Lu|Lutetium
Hf|Hafnium
Ta|Tantalum
W|Tungsten
Re|Rhenium
Os|Osmium
Ir|Iridium
Pt|Platinum
Au|Gold
Hg|Mercury
Tl|Thallium
Pb|Lead
Bi|Bismuth
Po|Polonium
At|Astatine
Rn|Radon
Fr|Francium
Ra|Radium
Ac|Actinium
Th|Thorium
Pa|Protactinium
U|Uranium
Np|Neptunium
Pu|Plutonium
Am|Americium
Cm|Curium
Bk|Berkelium
Cf|Californium
Es|Einsteinium
Fm|Fermium
Md|Mendelevium
No|Nobelium
Lr|Lawrencium
Rf|Rutherfordium
Db|Dubnium
Sg|Seaborgium
Bh|Bohrium
Hs|Hassium
Mt|Meitnerium
Ds|Darmstadtium
Rg|Roentgenium
Cn|Copernicium
Nh|Nihonium
Fl|Flerovium
Mc|Moscovium
Lv|Livermorium
Ts|Tennessine
Og|Oganesson
`.trim().split("\n").map((line, i) => {
const [symbol, name] = line.split("|");
return {number:i+1,symbol,name};
});

/* =========================================
   BASIC HELPERS
========================================= */

function esc(value) {
return String(value).replace(/[&<>"']/g, c => ({
"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
}[c]));
}

function shellConfig(n) {
const capacities = [2,8,18,32,32,18,8];
let remaining = n;
const result = [];

for (const capacity of capacities) {
if (remaining <= 0) break;
const amount = Math.min(remaining,capacity);
result.push(amount);
remaining -= amount;
}
return result.join(", ");
}

function backButton() {
return `<button class="back-btn" onclick="showHome()">← Back to Home</button>`;
}

function render(title, content) {
currentPage = "inner";
pageContent.innerHTML = `
${backButton()}
<h2>${title}</h2>
${content}
`;
$("homeSearch").style.display = "none";
$("heroSection").style.display = "none";
$("dashboard").style.display = "none";
pageContent.scrollIntoView({behavior:"smooth",block:"start"});
}

function innerSearch(placeholder) {
return `<input class="inner-search" type="search"
data-inner-search placeholder="${placeholder}">`;
}

/* =========================================
   PERIODIC TABLE
========================================= */

function periodicPage() {
const tiles = rawElements.map(el => `
<button class="element-tile"
data-element="${el.number}">
<strong>${el.symbol}</strong>
<small>${el.number}. ${el.name}</small>
</button>
`).join("");

render("⚛️ Periodic Table",`
<div class="info-card">
<h3>পর্যায় সারণি</h3>
<p>পর্যায় সারণিতে ১১৮টি স্বীকৃত মৌল রয়েছে। পারমাণবিক সংখ্যা অনুসারে মৌলগুলো সাজানো হয়েছে।</p>
<p><b>Total Elements:</b> 118</p>
</div>
${innerSearch("মৌলের নাম বা প্রতীক লিখুন...")}
<div class="element-grid" id="elementGrid">${tiles}</div>
<div id="elementDetail"></div>
`);
}

/* =========================================
   ELEMENT DETAILS
========================================= */

function elementDetails(number) {
const el = rawElements[number-1];
if (!el) return;

const config = shellConfig(number);

$("elementDetail").innerHTML = `
<div class="detail-card">
<div class="detail-symbol">${el.symbol}</div>
<h3>${el.name}</h3>
<table class="data-table">
<tr><th>বিষয়</th><th>তথ্য</th></tr>
<tr><td>Atomic Number</td><td>${el.number}</td></tr>
<tr><td>Element Name</td><td>${el.name}</td></tr>
<tr><td>Symbol</td><td>${el.symbol}</td></tr>
<tr><td>Protons</td><td>${el.number}</td></tr>
<tr><td>Electrons (neutral atom)</td><td>${el.number}</td></tr>
<tr><td>Shell Distribution</td><td>${config}</td></tr>
</table>
<h3>পরমাণুর গঠন</h3>
<p>নিরপেক্ষ পরমাণুতে প্রোটন ও ইলেকট্রনের সংখ্যা সমান। নিউট্রনের সংখ্যা নির্দিষ্ট আইসোটোপের ওপর নির্ভর করে।</p>
</div>
`;

$("elementDetail").scrollIntoView({behavior:"smooth",block:"nearest"});
}

/* =========================================
   ATOMIC STRUCTURE
========================================= */

function atomPage() {
render("⚛️ Atomic Structure",`
<div class="info-card">
<h3>পরমাণু কী?</h3>
<p>মৌলের ধর্ম বজায় রাখা ক্ষুদ্রতম কণাকে পরমাণু বলে।</p>
</div>

<div class="atom-model">
<div class="atom-ring"></div>
<div class="atom-ring"></div>
<div class="atom-ring"></div>
<div class="atom-core"></div>
</div>

<div class="info-card">
<h3>পরমাণুর প্রধান কণিকা</h3>
<table class="data-table">
<tr><th>কণিকা</th><th>আধান</th><th>অবস্থান</th></tr>
<tr><td>Proton</td><td>+1</td><td>নিউক্লিয়াস</td></tr>
<tr><td>Neutron</td><td>0</td><td>নিউক্লিয়াস</td></tr>
<tr><td>Electron</td><td>-1</td><td>নিউক্লিয়াসের বাইরের অঞ্চল</td></tr>
</table>
</div>

<div class="info-card">
<h3>নিউক্লিয়াস</h3>
<p>পরমাণুর কেন্দ্রে অবস্থিত ঘন অংশকে নিউক্লিয়াস বলে। এতে প্রোটন ও নিউট্রন থাকে।</p>
</div>

<div class="info-card">
<h3>পারমাণবিক সংখ্যা</h3>
<div class="formula">Z = Proton Number</div>
<p>পারমাণবিক সংখ্যা হলো একটি পরমাণুর প্রোটন সংখ্যা।</p>
</div>

<div class="info-card">
<h3>ভর সংখ্যা</h3>
<div class="formula">A = Proton + Neutron</div>
<p>ভর সংখ্যা হলো প্রোটন ও নিউট্রনের মোট সংখ্যা।</p>
</div>

<div class="info-card">
<h3>আইসোটোপ</h3>
<p>একই মৌলের যেসব পরমাণুর প্রোটন সংখ্যা সমান কিন্তু নিউট্রন সংখ্যা ভিন্ন, তাদের আইসোটোপ বলে।</p>
</div>
`);
}

/* =========================================
   ELECTRON CONFIGURATION
========================================= */

function electronPage() {
const options = rawElements.map(el =>
`<option value="${el.number}">${el.number} - ${el.name} (${el.symbol})</option>`
).join("");

render("🔬 Electron Configuration",`
<div class="info-card">
<h3>ইলেকট্রন বিন্যাস কী?</h3>
<p>পরমাণুর বিভিন্ন শক্তিস্তরে ইলেকট্রনের বণ্টনকে ইলেকট্রন বিন্যাস বলে।</p>
</div>

<div class="info-card">
<h3>মৌল নির্বাচন করো</h3>
<select id="electronSelect" class="inner-search">
<option value="1">Hydrogen</option>
${options}
</select>
<div id="electronResult"></div>
</div>

<div class="info-card">
<h3>শক্তিস্তরের ধারণক্ষমতা</h3>
<div class="formula">2n²</div>
<p>এখানে n হলো প্রধান শক্তিস্তরের ক্রমিক সংখ্যা।</p>
<p>K = 2, L = 8, M = 18, N = 32 (সর্বোচ্চ ধারণক্ষমতা)।</p>
</div>

<div class="info-card">
<h3>উদাহরণ</h3>
<p>Hydrogen = 1</p>
<p>Helium = 2</p>
<p>Lithium = 2, 1</p>
<p>Carbon = 2, 4</p>
<p>Oxygen = 2, 6</p>
<p>Sodium = 2, 8, 1</p>
<p>Chlorine = 2, 8, 7</p>
</div>

<p class="empty-message">নোট: এখানে দেখানো বিন্যাসটি সরল shell distribution। এটি সম্পূর্ণ subshell orbital configuration নয়।</p>
`);

updateElectron(1);
}

function updateElectron(number) {
const el = rawElements[number-1];
if (!el) return;

$("electronResult").innerHTML = `
<div class="detail-card">
<div class="detail-symbol">${el.symbol}</div>
<h3>${el.name}</h3>
<p>Atomic Number: ${el.number}</p>
<div class="formula">${shellConfig(number)}</div>
<p>মোট ইলেকট্রন: ${number}</p>
</div>
`;
}

/* =========================================
   COMPOUND DATABASE
========================================= */

const compounds = [
["Water","H₂O","পানি","18.015"],
["Carbon Dioxide","CO₂","কার্বন ডাই-অক্সাইড","44.01"],
["Sodium Chloride","NaCl","সোডিয়াম ক্লোরাইড","58.44"],
["Ammonia","NH₃","অ্যামোনিয়া","17.031"],
["Methane","CH₄","মিথেন","16.04"],
["Glucose","C₆H₁₂O₆","গ্লুকোজ","180.16"],
["Calcium Carbonate","CaCO₃","ক্যালসিয়াম কার্বনেট","100.09"],
["Sulfuric Acid","H₂SO₄","সালফিউরিক অ্যাসিড","98.079"],
["Hydrochloric Acid","HCl","হাইড্রোক্লোরিক অ্যাসিড","36.46"],
["Nitric Acid","HNO₃","নাইট্রিক অ্যাসিড","63.01"],
["Sodium Hydroxide","NaOH","সোডিয়াম হাইড্রোক্সাইড","40.00"],
["Potassium Hydroxide","KOH","পটাশিয়াম হাইড্রোক্সাইড","56.11"],
["Calcium Oxide","CaO","ক্যালসিয়াম অক্সাইড","56.08"],
["Magnesium Oxide","MgO","ম্যাগনেসিয়াম অক্সাইড","40.30"],
["Sodium Bicarbonate","NaHCO₃","সোডিয়াম বাইকার্বনেট","84.01"],
["Ethanol","C₂H₅OH","ইথানল","46.07"],
["Acetic Acid","CH₃COOH","অ্যাসিটিক অ্যাসিড","60.05"],
["Hydrogen Peroxide","H₂O₂","হাইড্রোজেন পারঅক্সাইড","34.01"],
["Calcium Hydroxide","Ca(OH)₂","ক্যালসিয়াম হাইড্রোক্সাইড","74.09"],
["Potassium Nitrate","KNO₃","পটাশিয়াম নাইট্রেট","101.10"]
];

function compoundsPage() {
const cards = compounds.map((c,i)=>`
<div class="compound-card" data-compound="${esc(c.join(" ").toLowerCase())}">
<h3>${c[0]}</h3>
<div class="formula">${c[1]}</div>
<p>বাংলা নাম: ${c[2]}</p>
<p>Molar Mass: ${c[3]} g/mol</p>
</div>
`).join("");

render("🧬 Chemical Compounds",`
<div class="info-card">
<h3>রাসায়নিক যৌগ</h3>
<p>দুই বা ততোধিক মৌল নির্দিষ্ট অনুপাতে রাসায়নিকভাবে যুক্ত হয়ে যৌগ গঠন করে।</p>
<p>Database: ${compounds.length} compounds</p>
</div>
${innerSearch("যৌগের নাম বা সংকেত খুঁজুন...")}
<div id="compoundList">${cards}</div>
`);
}

/* =========================================
   ACIDS AND BASES
========================================= */

const acidList = [
["Hydrochloric Acid","HCl","পাকস্থলীর গ্যাস্ট্রিক রসে থাকে"],
["Sulfuric Acid","H₂SO₄","ব্যাটারিতে ব্যবহৃত হয়"],
["Nitric Acid","HNO₃","একটি শক্তিশালী অ্যাসিড"],
["Acetic Acid","CH₃COOH","ভিনেগারে থাকে"],
["Citric Acid","C₆H₈O₇","লেবুজাতীয় ফলে পাওয়া যায়"]
];

const baseList = [
["Sodium Hydroxide","NaOH","শক্তিশালী ক্ষার"],
["Potassium Hydroxide","KOH","শক্তিশালী ক্ষার"],
["Calcium Hydroxide","Ca(OH)₂","চুনের পানিতে থাকে"],
["Magnesium Hydroxide","Mg(OH)₂","দুর্বল ক্ষারধর্মী"],
["Ammonium Hydroxide","NH₄OH","অ্যামোনিয়ার জলীয় দ্রবণ"]
];

function acidsPage() {
const makeCards = (list) => list.map(a=>`
<div class="info-card">
<h3>${a[0]}</h3>
<div class="formula">${a[1]}</div>
<p>${a[2]}</p>
</div>
`).join("");

render("⚗️ Acids & Bases",`
<div class="info-card">
<h3>অ্যাসিড কী?</h3>
<p>Arrhenius মতবাদ অনুযায়ী, যে পদার্থ জলীয় দ্রবণে H⁺ আয়ন উৎপন্ন করে তাকে অ্যাসিড বলে।</p>
</div>

<h3>অ্যাসিডের উদাহরণ</h3>
${makeCards(acidList)}

<div class="info-card">
<h3>ক্ষার কী?</h3>
<p>Arrhenius মতবাদ অনুযায়ী, যে পদার্থ জলীয় দ্রবণে OH⁻ আয়ন উৎপন্ন করে তাকে ক্ষার বলে।</p>
</div>

<h3>ক্ষারের উদাহরণ</h3>
${makeCards(baseList)}

<div class="info-card">
<h3>pH Scale</h3>
<div class="formula">pH = -log₁₀[H⁺]</div>
<p>২৫°C তাপমাত্রায় সাধারণভাবে:</p>
<p>pH 7-এর কম = অম্লীয়</p>
<p>pH 7 = নিরপেক্ষ</p>
<p>pH 7-এর বেশি = ক্ষারীয়</p>
</div>

<div class="info-card">
<h3>নিরপেক্ষকরণ বিক্রিয়া</h3>
<div class="formula">HCl + NaOH → NaCl + H₂O</div>
<p>অ্যাসিড ও ক্ষারের বিক্রিয়ায় সাধারণত লবণ ও পানি উৎপন্ন হয়।</p>
</div>
`);
}

/* =========================================
   CHEMICAL REACTIONS
========================================= */

const reactions = [
["সংযোজন বিক্রিয়া","2H₂ + O₂ → 2H₂O","দুই বা ততোধিক পদার্থ যুক্ত হয়ে একটি উৎপাদ তৈরি করে।"],
["বিয়োজন বিক্রিয়া","CaCO₃ → CaO + CO₂","একটি যৌগ ভেঙে একাধিক পদার্থ তৈরি করে।"],
["প্রতিস্থাপন বিক্রিয়া","Zn + 2HCl → ZnCl₂ + H₂","একটি মৌল অন্য মৌলকে যৌগ থেকে প্রতিস্থাপন করে।"],
["দ্বি-প্রতিস্থাপন বিক্রিয়া","AgNO₃ + NaCl → AgCl + NaNO₃","দুটি যৌগের আয়ন পরস্পর বিনিময় করে।"],
["দহন বিক্রিয়া","CH₄ + 2O₂ → CO₂ + 2H₂O","অক্সিজেনের সঙ্গে বিক্রিয়ায় তাপ উৎপন্ন হয়।"],
["নিরপেক্ষকরণ","HCl + NaOH → NaCl + H₂O","অ্যাসিড ও ক্ষারের বিক্রিয়ায় লবণ ও পানি তৈরি হয়।"]
];

function reactionsPage() {
render("🧫 Chemical Reactions",`
<div class="info-card">
<h3>রাসায়নিক বিক্রিয়া কী?</h3>
<p>যে প্রক্রিয়ায় এক বা একাধিক পদার্থ পরিবর্তিত হয়ে নতুন পদার্থ তৈরি করে তাকে রাসায়নিক বিক্রিয়া বলে।</p>
</div>

${reactions.map(r=>`
<div class="reaction-card">
<h3>${r[0]}</h3>
<div class="formula">${r[1]}</div>
<p>${r[2]}</p>
</div>
`).join("")}

<div class="info-card">
<h3>রাসায়নিক সমীকরণ</h3>
<p>রাসায়নিক বিক্রিয়াকে প্রতীক ও সংকেতের মাধ্যমে প্রকাশ করাকে রাসায়নিক সমীকরণ বলে।</p>
<p><b>Reactants:</b> বিক্রিয়ক</p>
<p><b>Products:</b> উৎপাদ</p>
<p>সমীকরণ সমতাকরণের সময় উভয় পাশে প্রতিটি মৌলের পরমাণু সংখ্যা সমান রাখতে হয়।</p>
</div>
`);
}

/* =========================================
   INFORMATION
========================================= */

function informationPage() {
render("ℹ️ Information",`
<div class="info-card">
<h3>🧪 ChemLab সম্পর্কে</h3>
<p>ChemLab একটি Chemistry Learning App। রসায়ন বিষয় সহজভাবে শেখা ও বিভিন্ন রাসায়নিক বিষয় সম্পর্কে জানার জন্য এটি তৈরি করা হয়েছে।</p>
</div>

<div class="info-card">
<h3>🎯 উদ্দেশ্য</h3>
<p>শিক্ষার্থীদের কাছে Chemistry-কে সহজ, আকর্ষণীয় ও প্রযুক্তিনির্ভরভাবে উপস্থাপন করা।</p>
</div>

<div class="info-card">
<h3>📚 Learning Sections</h3>
<ul>
<li>Periodic Table</li>
<li>Atomic Structure</li>
<li>Electron Configuration</li>
<li>Chemical Compounds</li>
<li>Acids & Bases</li>
<li>Chemical Reactions</li>
</ul>
</div>

<div class="info-card">
<h3>📱 Version Information</h3>
<p>App Name: ChemLab</p>
<p>App Type: Chemistry Learning App</p>
<p>Platform: Web / PWA</p>
</div>
`);
}

/* =========================================
   NAVIGATION
========================================= */

const pages = {
periodic:periodicPage,
atom:atomPage,
electron:electronPage,
compounds:compoundsPage,
acids:acidsPage,
reactions:reactionsPage,
information:informationPage
};

window.openPage = function(name) {
if (pages[name]) pages[name]();
};

window.showHome = function() {
currentPage = "home";
$("homeSearch").style.display = "";
$("heroSection").style.display = "";
$("dashboard").style.display = "";
pageContent.innerHTML = `
<h2>Welcome to ChemLab</h2>
<p>Choose a laboratory section to get started.</p>
`;
window.scrollTo({top:0,behavior:"smooth"});
};

/* =========================================
   INNER INTERACTIONS
========================================= */

pageContent.addEventListener("click", event => {
const tile = event.target.closest("[data-element]");
if (tile) {
elementDetails(Number(tile.dataset.element));
}
});

pageContent.addEventListener("change", event => {
if (event.target.id === "electronSelect") {
updateElectron(Number(event.target.value));
}
});

pageContent.addEventListener("input", event => {
const query = event.target.value.trim().toLowerCase();

if (event.target.matches("[data-inner-search]")) {
if (currentPage === "inner" && $("elementGrid")) {
document.querySelectorAll(".element-tile").forEach(tile=>{
tile.style.display = tile.textContent.toLowerCase().includes(query) ? "" : "none";
});
}

if ($("compoundList")) {
document.querySelectorAll(".compound-card").forEach(card=>{
card.style.display = card.dataset.compound.includes(query) ? "" : "none";
});
}
}
});

/* =========================================
   HOME SEARCH
========================================= */

if (elementSearch) {
elementSearch.addEventListener("input", () => {
const query = elementSearch.value.toLowerCase().trim();
document.querySelectorAll(".lab-card").forEach(card=>{
card.style.display = card.textContent.toLowerCase().includes(query) ? "" : "none";
});
});
}

/* =========================================
   SPLASH SCREEN
========================================= */

function hideSplash() {
if (!splash) return;
splash.classList.add("hide");
setTimeout(()=>splash.style.display="none",800);
}

window.addEventListener("load",()=>setTimeout(hideSplash,1800));
setTimeout(hideSplash,4500);

/* =========================================
   PWA INSTALL
========================================= */

window.addEventListener("beforeinstallprompt",event=>{
event.preventDefault();
deferredPrompt = event;
if (installBtn) installBtn.classList.add("visible");
});

if (installBtn) {
installBtn.addEventListener("click",async()=>{
if (!deferredPrompt) {
installMessage.textContent = "ইনস্টল অপশন বর্তমানে পাওয়া যাচ্ছে না।";
return;
}

deferredPrompt.prompt();
const result = await deferredPrompt.userChoice;

installMessage.textContent =
result.outcome === "accepted"
? "ChemLab ইনস্টল করার অনুরোধ গ্রহণ করা হয়েছে।"
: "ইনস্টল বাতিল করা হয়েছে।";

deferredPrompt = null;
installBtn.classList.remove("visible");
});
}

window.addEventListener("appinstalled",()=>{
installBtn.style.display="none";
installMessage.textContent="ChemLab সফলভাবে ইনস্টল হয়েছে!";
});

/* =========================================
   SERVICE WORKER
========================================= */

if ("serviceWorker" in navigator) {
window.addEventListener("load",()=>{
navigator.serviceWorker.register("./sw.js")
.then(reg=>console.log("Service Worker:",reg.scope))
.catch(err=>console.error("SW Error:",err));
});
}

console.log("ChemLab Learning App Ready!");
});
