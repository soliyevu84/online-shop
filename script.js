// ==== 1. Mahsulotlar ro'yxati ====
// Yangi mahsulot qo'shmoqchi bo'lsang, shu yerga yangi { ... } qator qo'sh.
const mahsulotlar = [
  { id: 1, nom: "Oq futbolka",     narx: 89000,  rasm: "👕", tavsif: "Paxta, yozgi" },
  { id: 2, nom: "Jinsi shim",      narx: 249000, rasm: "👖", tavsif: "Klassik kesim" },
  { id: 3, nom: "Krossovka",       narx: 399000, rasm: "👟", tavsif: "Yengil, sport" },
  { id: 4, nom: "Kepka",           narx: 65000,  rasm: "🧢", tavsif: "Quyoshdan himoya" },
  { id: 5, nom: "Ko'ylak",         narx: 179000, rasm: "👔", tavsif: "Ofis uchun" },
  { id: 6, nom: "Kurtka",          narx: 459000, rasm: "🧥", tavsif: "Kuz-bahor" },
  { id: 7, nom: "Paypoq (3 juft)", narx: 35000,  rasm: "🧦", tavsif: "Paxta" },
  { id: 8, nom: "Sumka",           narx: 129000, rasm: "👜", tavsif: "Kundalik" }
];

// Savat: { mahsulotId: soni }, masalan { 1: 2, 3: 1 }
let savat = {};

// ==== 2. HTML elementlarini topamiz ====
const royxatEl   = document.getElementById("royxat");
const topilmadiEl = document.getElementById("topilmadi");
const qidiruvEl  = document.getElementById("qidiruvInput");
const savatOyna  = document.getElementById("savatOyna");
const pardaEl    = document.getElementById("parda");
const savatRoyxatEl = document.getElementById("savatRoyxat");
const savatSoniEl   = document.getElementById("savatSoni");
const jamiNarxEl    = document.getElementById("jamiNarx");

// Narxni chiroyli ko'rinishda yozadi: 89000 -> "89 000"
function pulSoni(son) {
  return son.toLocaleString("ru-RU");
}

// ==== 3. Mahsulotlarni ekranga chiqarish ====
function mahsulotlarniChiz(qidiruvMatni = "") {
  royxatEl.innerHTML = "";

  const topilganlar = mahsulotlar.filter(function (m) {
    return m.nom.toLowerCase().includes(qidiruvMatni.toLowerCase());
  });

  topilmadiEl.hidden = topilganlar.length > 0;

  topilganlar.forEach(function (m) {
    const karta = document.createElement("article");
    karta.className = "karta";
    karta.innerHTML = `
      <div class="karta-rasm" aria-hidden="true">${m.rasm}</div>
      <div class="karta-tana">
        <h3 class="karta-nomi">${m.nom}</h3>
        <p class="karta-tavsif">${m.tavsif}</p>
        <p class="karta-narx">${pulSoni(m.narx)} so'm</p>
        <button class="asosiy-tugma" type="button" data-id="${m.id}">Savatga</button>
      </div>
    `;
    royxatEl.appendChild(karta);
  });
}

// "Savatga" tugmalarini tinglaymiz (hodisa delegatsiyasi)
royxatEl.addEventListener("click", function (hodisa) {
  const tugma = hodisa.target.closest("button[data-id]");
  if (!tugma) return;

  const id = Number(tugma.dataset.id);
  savat[id] = (savat[id] || 0) + 1;

  savatniChiz();
  savatniOch();

  // Qisqa tasdiq: tugma matni o'zgaradi
  tugma.textContent = "Qo'shildi ✓";
  setTimeout(function () { tugma.textContent = "Savatga"; }, 900);
});

// ==== 4. Savatni chizish ====
function savatniChiz() {
  savatRoyxatEl.innerHTML = "";

  let jamiSoni = 0;
  let jamiNarx = 0;

  Object.keys(savat).forEach(function (kalit) {
    const id = Number(kalit);
    const soni = savat[id];
    const m = mahsulotlar.find(function (x) { return x.id === id; });
    if (!m) return;

    jamiSoni += soni;
    jamiNarx += m.narx * soni;

    const qator = document.createElement("li");
    qator.className = "savat-qator";
    qator.innerHTML = `
      <span aria-hidden="true">${m.rasm}</span>
      <span class="nomi">${m.nom}<br><small>${soni} × ${pulSoni(m.narx)}</small></span>
      <button type="button" data-amal="kam" data-id="${id}" aria-label="${m.nom} sonini kamaytirish">−</button>
      <button type="button" data-amal="kop" data-id="${id}" aria-label="${m.nom} sonini ko'paytirish">+</button>
    `;
    savatRoyxatEl.appendChild(qator);
  });

  if (jamiSoni === 0) {
    savatRoyxatEl.innerHTML = '<li class="savat-qator"><span class="nomi">Savat bo\'sh. Mahsulot qo\'shing 🙂</span></li>';
  }

  savatSoniEl.textContent = jamiSoni;
  jamiNarxEl.textContent = pulSoni(jamiNarx);
}

// Savat ichidagi − va + tugmalari
savatRoyxatEl.addEventListener("click", function (hodisa) {
  const tugma = hodisa.target.closest("button[data-amal]");
  if (!tugma) return;

  const id = Number(tugma.dataset.id);

  if (tugma.dataset.amal === "kop") {
    savat[id] = savat[id] + 1;
  } else {
    savat[id] = savat[id] - 1;
    if (savat[id] <= 0) delete savat[id]; // 0 bo'lsa o'chiramiz
  }

  savatniChiz();
});

// ==== 5. Savat oynasini ochish / yopish ====
function savatniOch() {
  savatOyna.classList.add("ochiq");
  savatOyna.setAttribute("aria-hidden", "false");
  pardaEl.hidden = false;
}

function savatniYop() {
  savatOyna.classList.remove("ochiq");
  savatOyna.setAttribute("aria-hidden", "true");
  pardaEl.hidden = true;
}

document.getElementById("savatTugma").addEventListener("click", savatniOch);
document.getElementById("yopishTugma").addEventListener("click", savatniYop);
pardaEl.addEventListener("click", savatniYop);

document.addEventListener("keydown", function (hodisa) {
  if (hodisa.key === "Escape") savatniYop();
});

// ==== 6. Buyurtma berish ====
document.getElementById("buyurtmaTugma").addEventListener("click", function () {
  if (Object.keys(savat).length === 0) {
    alert("Savat bo'sh. Avval mahsulot tanlang 🙂");
    return;
  }

  alert("Buyurtmangiz qabul qilindi! Jami: " + jamiNarxEl.textContent + " so'm");
  savat = {};
  savatniChiz();
  savatniYop();
});

// ==== 7. Qidiruv ====
qidiruvEl.addEventListener("input", function () {
  mahsulotlarniChiz(qidiruvEl.value.trim());
});

// ==== Ishga tushirish ====
mahsulotlarniChiz();
savatniChiz();
