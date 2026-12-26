(() => {
  "use strict";

  const STORAGE_KEY = "rekomendasi_baju_matriks_v1";
  const THEME_KEY = "rekomendasi_baju_theme";

  // 10 dimensi fitur gaya & cuaca (kolom matriks)
  const FEATURES = [
    "Kasual",
    "Formal",
    "Sporty",
    "Hangat",
    "Adem",
    "Minimalis",
    "Streetwear",
    "Elegan",
    "Outdoor",
    "Unisex"
  ];

  // Preset kebutuhan acara untuk vektor pengguna u
  const PRESETS = {
    ngampus:   [5, 1, 0, 1, 4, 4, 2, 0, 1, 3],
    kerja:     [1, 5, 0, 1, 3, 5, 0, 4, 0, 2],
    kondangan: [0, 5, 0, 1, 3, 2, 0, 5, 0, 1],
    nongkrong: [4, 0, 1, 3, 1, 2, 5, 0, 2, 4],
    olahraga:  [2, 0, 5, 0, 5, 2, 1, 0, 4, 4],
    pantai:    [5, 0, 1, 0, 5, 3, 1, 0, 4, 4]
  };

  // Urutan vektor:
  // [Kasual, Formal, Sporty, Hangat, Adem, Minimalis, Streetwear, Elegan, Outdoor, Unisex]
  const DEFAULT_OUTFITS = [
    {
      id: 1,
      name: "Kaos Katun Combed Oversized",
      category: "Atasan",
      icon: "tshirt",
      colorHex: "#eae4da",
      colorName: "Putih Gading",
      material: "Katun Combed 24s",
      price: 95000,
      occasion: "Harian, Ngampus, Santai",
      vector: [1, 0, 0, 0, 1, 1, 1, 0, 0, 1],
      desc: "Potongan longgar yang adem dipakai seharian, gampang dipadukan dengan celana jeans, chino, atau jogger."
    },
    {
      id: 2,
      name: "Kemeja Linen Lengan Panjang",
      category: "Atasan",
      icon: "shirt",
      colorHex: "#c9bba6",
      colorName: "Sand Beige",
      material: "Linen Blend",
      price: 175000,
      occasion: "Kafe, Semi-Formal, Liburan",
      vector: [1, 1, 0, 0, 1, 1, 0, 1, 0, 1],
      desc: "Serat kainnya ringan dan menyerap keringat; rapi saat dikancing maupun dijadikan outer santai."
    },
    {
      id: 3,
      name: "Kemeja Flanel Kotak-Kotak",
      category: "Outerwear",
      icon: "shirt",
      colorHex: "#8d3f35",
      colorName: "Maroon Bata",
      material: "Katun Flanel",
      price: 165000,
      occasion: "Ngampus, Malam Hari, Jalan",
      vector: [1, 0, 0, 1, 0, 0, 1, 0, 1, 1],
      desc: "Tekstur kain lembut dan agak tebal, pas dipakai sendiri atau dilayer di atas kaos polos saat cuaca sejuk."
    },
    {
      id: 4,
      name: "Batik Modern Slim Fit",
      category: "Atasan",
      icon: "shirt",
      colorHex: "#495867",
      colorName: "Biru Sogan",
      material: "Katun Primisima",
      price: 245000,
      occasion: "Kondangan, Kantor, Wisuda",
      vector: [0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
      desc: "Motif kontemporer yang rapi dan tidak kaku, memberi kesan elegan sekaligus nyaman di acara resmi."
    },
    {
      id: 5,
      name: "Blazer Minimalis Tailored",
      category: "Outerwear",
      icon: "blazer",
      colorHex: "#2d3138",
      colorName: "Charcoal",
      material: "Semi-Wool Twill",
      price: 385000,
      occasion: "Presentasi, Meeting, Pesta",
      vector: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
      desc: "Potongan bahu tegas dengan warna netral yang langsung menaikkan tampilan formal tanpa terasa berlebihan."
    },
    {
      id: 6,
      name: "Hoodie Fleece Heavyweight",
      category: "Outerwear",
      icon: "hoodie",
      colorHex: "#434c47",
      colorName: "Hijau Sage Tua",
      material: "Cotton Fleece 300gsm",
      price: 220000,
      occasion: "Nongkrong Malam, Perjalanan",
      vector: [1, 0, 1, 1, 0, 0, 1, 0, 0, 1],
      desc: "Bagian dalam lembut dan hangat untuk malam hari atau ruangan ber-AC, cocok dengan gaya streetwear."
    },
    {
      id: 7,
      name: "Jaket Windbreaker Parasut",
      category: "Outerwear",
      icon: "jacket",
      colorHex: "#2f6b7a",
      colorName: "Teal Gelap",
      material: "Nilon Ripstop Ringan",
      price: 240000,
      occasion: "Motoran, Hiking, Jogging",
      vector: [1, 0, 1, 1, 0, 0, 1, 0, 1, 1],
      desc: "Tahan angin ringan dan mudah dilipat kecil, praktis dibawa saat aktivitas luar ruangan maupun berkendara."
    },
    {
      id: 8,
      name: "Kaos Jersey Dry-Fit",
      category: "Atasan",
      icon: "tshirt",
      colorHex: "#3a7ca5",
      colorName: "Biru Cerah",
      material: "Polyester Dry-Fit",
      price: 110000,
      occasion: "Gym, Lari, Futsal",
      vector: [0, 0, 1, 0, 1, 1, 0, 0, 1, 1],
      desc: "Cepat kering dan sangat ringan, dirancang khusus untuk aktivitas intens agar tubuh tetap sejuk."
    },
    {
      id: 9,
      name: "Polo Shirt Rajut Pique",
      category: "Atasan",
      icon: "tshirt",
      colorHex: "#344e41",
      colorName: "Hijau Forest",
      material: "Katun Pique",
      price: 145000,
      occasion: "Smart Casual, Kantor Santai",
      vector: [1, 1, 0, 0, 1, 1, 0, 0, 0, 1],
      desc: "Jembatan ideal antara kaos dan kemeja; kerah rapi membuat penampilan tetap sopan tapi santai."
    },
    {
      id: 10,
      name: "Sweater Crewneck Minimalis",
      category: "Outerwear",
      icon: "hoodie",
      colorHex: "#8e7b6d",
      colorName: "Cokelat Taupe",
      material: "Baby Terry",
      price: 185000,
      occasion: "Ngampus, Kerja Santai, Hujan",
      vector: [1, 0, 0, 1, 0, 1, 0, 0, 0, 1],
      desc: "Siluet polos yang rapi dan hangat sedang, pas dikenakan di musim hujan atau ruangan dingin."
    },
    {
      id: 11,
      name: "Dress Satin A-Line",
      category: "Dress & Tunik",
      icon: "dress",
      colorHex: "#b07d62",
      colorName: "Terracotta Lembut",
      material: "Satin Silk Matte",
      price: 295000,
      occasion: "Kondangan, Makan Malam, Pesta",
      vector: [0, 1, 0, 0, 1, 1, 0, 1, 0, 0],
      desc: "Kilau kain halus yang tidak mencolok dengan jatuhan rok anggun untuk acara spesial."
    },
    {
      id: 12,
      name: "Tunik Katun Bordir Simpel",
      category: "Dress & Tunik",
      icon: "shirt",
      colorHex: "#d8c3b3",
      colorName: "Nude Dusty",
      material: "Katun Toyobo",
      price: 190000,
      occasion: "Lebaran, Ngaji, Kerja",
      vector: [1, 1, 0, 0, 1, 1, 0, 1, 0, 0],
      desc: "Adem dan jatuh rapi saat dipakai, cocok dipadukan dengan kulot atau rok plisket polos."
    },
    {
      id: 13,
      name: "Setelan Tracksuit Sporty",
      category: "Setelan",
      icon: "blazer",
      colorHex: "#3b4252",
      colorName: "Abu Slate",
      material: "Polyester Scuba Ringan",
      price: 275000,
      occasion: "Olahraga, Bandara, Santai",
      vector: [1, 0, 1, 1, 0, 0, 1, 0, 1, 1],
      desc: "Satu set praktis atasan dan bawahan yang fleksibel bergerak, cocok untuk olahraga pagi atau bepergian."
    },
    {
      id: 14,
      name: "Kemeja Rayon Resort Kerah Camp",
      category: "Atasan",
      icon: "shirt",
      colorHex: "#6a994e",
      colorName: "Olive Muda",
      material: "Rayon Twill",
      price: 140000,
      occasion: "Pantai, Liburan, Kafe Siang",
      vector: [1, 0, 0, 0, 1, 1, 0, 0, 1, 1],
      desc: "Super adem dengan kerah terbuka yang santai, ideal untuk cuaca terik dan suasana liburan."
    },
    {
      id: 15,
      name: "Jaket Denim Washed",
      category: "Outerwear",
      icon: "jacket",
      colorHex: "#4d6d9a",
      colorName: "Biru Denim",
      material: "Denim Katun 12oz",
      price: 265000,
      occasion: "Konser, Nongkrong, Touring",
      vector: [1, 0, 0, 1, 0, 0, 1, 0, 1, 1],
      desc: "Klasik dan tahan lama; memberi aksen tegas saat dipadukan dengan kaos putih atau hitam."
    },
    {
      id: 16,
      name: "Setelan Jas & Celana Formal",
      category: "Setelan",
      icon: "blazer",
      colorHex: "#1f2937",
      colorName: "Navy Gelap",
      material: "Wool Blend Halus",
      price: 590000,
      occasion: "Wisuda, Resepsi, Sidang",
      vector: [0, 1, 0, 1, 0, 1, 0, 1, 0, 0],
      desc: "Satu set jas rapi dengan potongan bersih yang menghadirkan kesan profesional dan berwibawa."
    }
  ];

  // Ikon SVG minimalis untuk ilustrasi pakaian (100% offline, tanpa gambar eksternal)
  function getGarmentSvg(type, hexColor, size = 76) {
    const color = /^#[0-9a-fA-F]{6}$/.test(hexColor || "") ? hexColor : "#c8a98a";
    const stroke = "rgba(0,0,0,0.28)";
    const detail = "rgba(255,255,255,0.28)";

    let shape = "";
    switch (type) {
      case "shirt":
        shape = `
          <path d="M31 18 L18 28 L10 52 L24 57 L28 42 L28 84 L72 84 L72 42 L76 57 L90 52 L82 28 L69 18 L59 24 L50 28 L41 24 Z" fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M41 24 L50 35 L59 24" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="50" y1="35" x2="50" y2="83" stroke="${stroke}" stroke-width="2"/>
          <circle cx="50" cy="46" r="1.8" fill="${detail}"/>
          <circle cx="50" cy="58" r="1.8" fill="${detail}"/>
          <circle cx="50" cy="70" r="1.8" fill="${detail}"/>
        `;
        break;
      case "hoodie":
        shape = `
          <path d="M35 16 Q50 4 65 16 L80 28 L91 56 L77 61 L71 42 L71 84 L29 84 L29 42 L23 61 L9 56 L20 28 Z" fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M36 17 Q50 29 64 17" fill="none" stroke="${stroke}" stroke-width="2.2"/>
          <line x1="45" y1="24" x2="45" y2="41" stroke="${detail}" stroke-width="2" stroke-linecap="round"/>
          <line x1="55" y1="24" x2="55" y2="41" stroke="${detail}" stroke-width="2" stroke-linecap="round"/>
          <path d="M36 62 L64 62 L68 74 L32 74 Z" fill="rgba(0,0,0,0.08)" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        `;
        break;
      case "jacket":
        shape = `
          <path d="M32 18 L18 27 L9 58 L23 62 L28 42 L28 84 L72 84 L72 42 L77 62 L91 58 L82 27 L68 18 L57 25 L43 25 Z" fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
          <line x1="50" y1="25" x2="50" y2="84" stroke="${stroke}" stroke-width="2.6"/>
          <path d="M36 21 L44 33 L50 28 L56 33 L64 21" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
          <line x1="34" y1="56" x2="43" y2="66" stroke="${detail}" stroke-width="2" stroke-linecap="round"/>
          <line x1="66" y1="56" x2="57" y2="66" stroke="${detail}" stroke-width="2" stroke-linecap="round"/>
        `;
        break;
      case "blazer":
        shape = `
          <path d="M32 16 L18 25 L10 60 L23 64 L27 42 L27 84 L48 84 L50 54 L52 84 L73 84 L73 42 L77 64 L90 60 L82 25 L68 16 L50 29 Z" fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M37 19 L43 44 L50 29 L57 44 L63 19" fill="none" stroke="${detail}" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="50" cy="54" r="2.2" fill="${detail}"/>
          <circle cx="50" cy="64" r="2.2" fill="${detail}"/>
        `;
        break;
      case "dress":
        shape = `
          <path d="M38 14 L44 26 L56 26 L62 14 L67 19 L62 40 L82 86 L18 86 L38 40 L33 19 Z" fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M38 41 Q50 45 62 41" fill="none" stroke="${detail}" stroke-width="2.5"/>
          <line x1="42" y1="54" x2="34" y2="82" stroke="${detail}" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="58" y1="54" x2="66" y2="82" stroke="${detail}" stroke-width="1.6" stroke-linecap="round"/>
        `;
        break;
      default: // tshirt
        shape = `
          <path d="M33 18 L14 27 L8 46 L23 51 L27 38 L27 82 L73 82 L73 38 L77 51 L92 46 L86 27 L67 18 Q50 29 33 18 Z" fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M36 20 Q50 32 64 20" fill="none" stroke="${stroke}" stroke-width="2"/>
          <path d="M36 24 L64 24" fill="none" stroke="${detail}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.6"/>
        `;
    }

    return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${shape}</svg>`;
  }

  function getSunIcon() {
    return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
  }

  function getMoonIcon() {
    return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  // Operasi Aljabar Linear
  function dotProduct(vecA, vecB) {
    let sum = 0;
    for (let i = 0; i < vecA.length; i++) {
      sum += vecA[i] * vecB[i];
    }
    return sum;
  }

  function vectorNorm(vec) {
    return Math.sqrt(dotProduct(vec, vec));
  }

  function cosineSimilarity(vecA, vecB) {
    const normA = vectorNorm(vecA);
    const normB = vectorNorm(vecB);
    if (normA === 0 || normB === 0) return 0;
    return dotProduct(vecA, vecB) / (normA * normB);
  }

  function formatVec(vec) {
    return `[${vec.join(", ")}]`;
  }

  function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(amount);
  }

  function featuresFromVector(vec) {
    return FEATURES.filter((_, idx) => vec[idx] > 0);
  }

  function shortLabel(text, maxLen = 15) {
    return text.length > maxLen ? text.slice(0, maxLen - 1) + "…" : text;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadOutfits() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_OUTFITS.map((item) => ({ ...item, vector: [...item.vector], isCustom: false }));
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return DEFAULT_OUTFITS.map((item) => ({ ...item, vector: [...item.vector], isCustom: false }));
      }
      return parsed;
    } catch {
      return DEFAULT_OUTFITS.map((item) => ({ ...item, vector: [...item.vector], isCustom: false }));
    }
  }

  function saveOutfits(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Abaikan jika penyimpanan browser dinonaktifkan
    }
  }

  // State
  let outfits = loadOutfits();
  let currentMode = "item";
  let userWeights = [...PRESETS.ngampus];
  let activePreset = "ngampus";
  let selectedRowId = null;

  // DOM References
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const heroStats = document.getElementById("heroStats");
  const outfitSelect = document.getElementById("outfitSelect");
  const categoryFilter = document.getElementById("categoryFilter");
  const topKSelect = document.getElementById("topKSelect");
  const selectedOutfitSummary = document.getElementById("selectedOutfitSummary");
  const featureSliders = document.getElementById("featureSliders");
  const userVectorPreview = document.getElementById("userVectorPreview");
  const recommendationsGrid = document.getElementById("recommendationsGrid");
  const resultsTitle = document.getElementById("resultsTitle");
  const mathInspector = document.getElementById("mathInspector");
  const mathDetails = document.getElementById("mathDetails");
  const featureMatrixTable = document.getElementById("featureMatrixTable");
  const rowHighlightInfo = document.getElementById("rowHighlightInfo");
  const matrixSearch = document.getElementById("matrixSearch");
  const matrixFeatureFilter = document.getElementById("matrixFeatureFilter");
  const heatmapTable = document.getElementById("heatmapTable");
  const heatmapDetail = document.getElementById("heatmapDetail");
  const newFeatureCheckboxes = document.getElementById("newFeatureCheckboxes");
  const newColorHex = document.getElementById("newColorHex");
  const colorHexLabel = document.getElementById("colorHexLabel");
  const addOutfitForm = document.getElementById("addOutfitForm");
  const formMessage = document.getElementById("formMessage");

  // Pengaturan Mode Terang / Gelap
  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncThemeButton() {
    const isDark = getCurrentTheme() === "dark";
    themeIcon.innerHTML = isDark ? getSunIcon() : getMoonIcon();
    themeLabel.textContent = isDark ? "Mode Terang" : "Mode Gelap";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
    syncThemeButton();
    renderHeatmap();
  }

  themeToggleBtn.addEventListener("click", () => {
    setTheme(getCurrentTheme() === "dark" ? "light" : "dark");
  });

  function renderStats() {
    const categories = new Set(outfits.map((o) => o.category)).size;
    const totalOnes = outfits.reduce(
      (acc, o) => acc + o.vector.reduce((s, v) => s + (v > 0 ? 1 : 0), 0),
      0
    );
    const density = ((totalOnes / (outfits.length * FEATURES.length)) * 100).toFixed(1);
    const avgPrice = outfits.reduce((acc, o) => acc + o.price, 0) / outfits.length;

    heroStats.innerHTML = `
      <div class="stat-chip"><strong>5 &times; 6</strong> Matriks Rating Inti (R)</div>
      <div class="stat-chip"><strong>3</strong> Kriteria SPL Bobot</div>
      <div class="stat-chip"><strong>7</strong> Materi Aljabar Matriks</div>
      <div class="stat-chip"><strong>${outfits.length} &times; ${FEATURES.length}</strong> Katalog Pendamping (${categories} kategori, kepadatan ${density}%)</div>
    `;
  }

  function populateSelectors() {
    const prevOutfit = outfitSelect.value;
    outfitSelect.innerHTML = outfits
      .map((o) => `<option value="${o.id}">${escapeHtml(o.name)} — ${escapeHtml(o.category)}</option>`)
      .join("");
    if (prevOutfit && outfits.some((o) => String(o.id) === prevOutfit)) {
      outfitSelect.value = prevOutfit;
    }

    const categories = Array.from(new Set(outfits.map((o) => o.category)));
    const prevCat = categoryFilter.value;
    categoryFilter.innerHTML =
      `<option value="ALL">Semua Kategori</option>` +
      categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    if (prevCat && (prevCat === "ALL" || categories.includes(prevCat))) {
      categoryFilter.value = prevCat;
    }

    const prevFeat = matrixFeatureFilter.value;
    matrixFeatureFilter.innerHTML =
      `<option value="ALL">Semua Fitur</option>` +
      FEATURES.map((f, idx) => `<option value="${idx}">${f}</option>`).join("");
    if (prevFeat) matrixFeatureFilter.value = prevFeat;
  }

  function renderSliders() {
    featureSliders.innerHTML = FEATURES.map(
      (f, idx) => `
      <div class="slider-item">
        <div class="slider-top">
          <span>${f}</span>
          <span class="slider-val" id="sliderVal-${idx}">${userWeights[idx]}</span>
        </div>
        <input
          type="range"
          min="0"
          max="5"
          step="1"
          value="${userWeights[idx]}"
          data-idx="${idx}"
          aria-label="Bobot fitur ${f}"
        />
      </div>
    `
    ).join("");

    featureSliders.querySelectorAll('input[type="range"]').forEach((input) => {
      input.addEventListener("input", (e) => {
        const idx = Number(e.target.dataset.idx);
        const val = Number(e.target.value);
        userWeights[idx] = val;
        activePreset = null;
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
        document.getElementById(`sliderVal-${idx}`).textContent = String(val);
        userVectorPreview.textContent = formatVec(userWeights);
        renderRecommendations();
      });
    });

    userVectorPreview.textContent = formatVec(userWeights);
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === activePreset);
    });
  }

  function renderNewFeatureCheckboxes() {
    newFeatureCheckboxes.innerHTML = FEATURES.map(
      (f, idx) => `
      <label class="check-pill">
        <input type="checkbox" name="featureVec" value="${idx}" />
        <span>${f}</span>
      </label>
    `
    ).join("");
  }

  function showMathInspector(labelA, vecA, itemB) {
    const dot = dotProduct(vecA, itemB.vector);
    const normA = vectorNorm(vecA);
    const normB = vectorNorm(itemB.vector);
    const sim = cosineSimilarity(vecA, itemB.vector);
    const terms = vecA.map((val, i) => `(${val}&times;${itemB.vector[i]})`).join(" + ");

    mathDetails.innerHTML = `
      <p class="muted">Perbandingan vektor antara <strong>${escapeHtml(labelA)}</strong> dan <strong>${escapeHtml(itemB.name)}</strong>:</p>
      <div class="math-grid">
        <div class="math-box">
          <div class="label">Dimensi Fitur</div>
          <div class="value">[${FEATURES.join(", ")}]</div>
        </div>
        <div class="math-box">
          <div class="label">Vektor A (${escapeHtml(labelA)})</div>
          <div class="value">${formatVec(vecA)}<br /><span class="muted">&Vert;A&Vert; = &radic;${dotProduct(vecA, vecA)} = ${normA.toFixed(4)}</span></div>
        </div>
        <div class="math-box">
          <div class="label">Vektor B (${escapeHtml(itemB.name)})</div>
          <div class="value">${formatVec(itemB.vector)}<br /><span class="muted">&Vert;B&Vert; = &radic;${dotProduct(itemB.vector, itemB.vector)} = ${normB.toFixed(4)}</span></div>
        </div>
        <div class="math-box">
          <div class="label">Dot Product (A &middot; B)</div>
          <div class="value">${terms} = <strong>${dot}</strong></div>
        </div>
        <div class="math-box">
          <div class="label">Cosine Similarity</div>
          <div class="value">${dot} / (${normA.toFixed(4)} &times; ${normB.toFixed(4)}) = <strong>${sim.toFixed(4)} (${(sim * 100).toFixed(1)}%)</strong></div>
        </div>
      </div>
    `;
    mathInspector.classList.remove("hidden");
    mathInspector.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function renderRecommendations() {
    let targetLabel = "";
    let targetVec = [];
    let candidates = [];

    if (currentMode === "item") {
      const targetId = Number(outfitSelect.value);
      const target = outfits.find((o) => o.id === targetId) || outfits[0];
      const catFilter = categoryFilter.value;
      const limit = Number(topKSelect.value);

      targetLabel = target.name;
      targetVec = target.vector;

      selectedOutfitSummary.innerHTML = `
        <div class="selected-left">
          <div class="mini-thumb">${getGarmentSvg(target.icon, target.colorHex, 42)}</div>
          <div>
            <strong>${escapeHtml(target.name)}</strong> &bull; ${escapeHtml(target.category)} &bull; ${formatRupiah(target.price)}
            <div class="muted" style="font-size:0.82rem;">${escapeHtml(target.material)} &bull; <span class="color-dot" style="background:${escapeHtml(target.colorHex)}"></span> ${escapeHtml(target.colorName)}</div>
            <div class="tags" style="margin-top:0.35rem;">
              ${featuresFromVector(target.vector).map((f) => `<span class="tag match">${f}</span>`).join("")}
            </div>
          </div>
        </div>
        <div>
          <span class="muted">Vektor:</span>
          <code class="vector-code">${formatVec(target.vector)}</code>
        </div>
      `;

      resultsTitle.textContent = `Rekomendasi Serupa dengan "${target.name}"`;
      candidates = outfits
        .filter((o) => o.id !== target.id && (catFilter === "ALL" || o.category === catFilter))
        .map((o) => ({
          item: o,
          dot: dotProduct(targetVec, o.vector),
          sim: cosineSimilarity(targetVec, o.vector)
        }))
        .sort((a, b) => b.sim - a.sim || b.dot - a.dot || a.item.price - b.item.price)
        .slice(0, limit);
    } else {
      targetLabel = activePreset ? `Preset ${capitalize(activePreset)}` : "Preferensi Gaya";
      targetVec = [...userWeights];
      selectedOutfitSummary.innerHTML = "";
      resultsTitle.textContent = "Rekomendasi Berdasarkan Gaya & Kebutuhanmu";

      candidates = outfits
        .map((o) => ({
          item: o,
          dot: dotProduct(targetVec, o.vector),
          sim: cosineSimilarity(targetVec, o.vector)
        }))
        .sort((a, b) => b.sim - a.sim || b.dot - a.dot || a.item.price - b.item.price)
        .slice(0, 8);
    }

    if (vectorNorm(targetVec) === 0) {
      recommendationsGrid.innerHTML = `
        <div class="card">
          <p class="muted">Vektor preferensimu masih nol semua. Pilih salah satu preset acara atau geser minimal satu slider fitur di atas untuk melihat rekomendasi baju.</p>
        </div>
      `;
      mathInspector.classList.add("hidden");
      return;
    }

    if (candidates.length === 0) {
      recommendationsGrid.innerHTML = `
        <div class="card">
          <p class="muted">Tidak ada baju lain pada kategori tersebut. Ubah filter kategori ke "Semua Kategori".</p>
        </div>
      `;
      return;
    }

    recommendationsGrid.innerHTML = candidates
      .map((entry, idx) => {
        const { item, dot, sim } = entry;
        const pct = (sim * 100).toFixed(1);
        const tagsHtml = featuresFromVector(item.vector)
          .map((f) => {
            const fIdx = FEATURES.indexOf(f);
            const shared = targetVec[fIdx] > 0;
            return `<span class="tag ${shared ? "match" : ""}">${f}</span>`;
          })
          .join("");

        return `
          <article class="outfit-card">
            <div class="outfit-preview">
              <span class="rank-badge">#${idx + 1}</span>
              <span class="score-pill">${pct}%</span>
              ${getGarmentSvg(item.icon, item.colorHex, 84)}
            </div>
            <div class="outfit-body">
              <h3 class="outfit-title">${escapeHtml(item.name)}</h3>
              <div class="outfit-meta">
                <span>${escapeHtml(item.category)}</span>
                <span>&bull;</span>
                <span><span class="color-dot" style="background:${escapeHtml(item.colorHex)}"></span> ${escapeHtml(item.colorName)}</span>
                <span>&bull;</span>
                <span>${escapeHtml(item.material)}</span>
              </div>
              <div class="outfit-price">${formatRupiah(item.price)}</div>
              <div class="progress-track" aria-label="Kecocokan ${pct} persen">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
              <p class="outfit-desc">${escapeHtml(item.desc)}</p>
              <div class="muted" style="font-size:0.8rem;">Cocok untuk: <strong>${escapeHtml(item.occasion)}</strong></div>
              <div class="tags">${tagsHtml}</div>
              <div class="outfit-footer">
                <span>dot = <strong>${dot}</strong> &bull; cos = <strong>${sim.toFixed(3)}</strong></span>
                <div class="footer-btns">
                  ${item.isCustom ? `<button class="btn danger small delete-btn" data-id="${item.id}" type="button">Hapus</button>` : ""}
                  <button class="btn ghost small inspect-btn" data-id="${item.id}" type="button">Lihat Rumus</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    recommendationsGrid.querySelectorAll(".inspect-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const itemB = outfits.find((o) => o.id === Number(btn.dataset.id));
        if (itemB) showMathInspector(targetLabel, targetVec, itemB);
      });
    });

    recommendationsGrid.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delId = Number(btn.dataset.id);
        outfits = outfits.filter((o) => o.id !== delId);
        saveOutfits(outfits);
        mathInspector.classList.add("hidden");
        refreshAll();
      });
    });
  }

  function capitalize(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
  }

  function renderFeatureMatrix() {
    const query = matrixSearch.value.trim().toLowerCase();
    const featFilter = matrixFeatureFilter.value;

    const filtered = outfits.filter((o) => {
      const hay = `${o.name} ${o.category} ${o.material} ${o.occasion} ${o.colorName}`.toLowerCase();
      const matchQuery = hay.includes(query);
      const matchFeat = featFilter === "ALL" || o.vector[Number(featFilter)] === 1;
      return matchQuery && matchFeat;
    });

    const head = `
      <thead>
        <tr>
          <th class="name-col">Nama Baju</th>
          <th>Kategori</th>
          ${FEATURES.map((f) => `<th>${f}</th>`).join("")}
          <th>&Vert;v&Vert;</th>
        </tr>
      </thead>
    `;

    const body = filtered
      .map((o) => {
        const norm = vectorNorm(o.vector).toFixed(2);
        const cls = selectedRowId === o.id ? "selected-row" : "";
        return `
          <tr data-id="${o.id}" class="${cls}">
            <td class="name-col"><strong>${escapeHtml(o.name)}</strong></td>
            <td>${escapeHtml(o.category)}</td>
            ${o.vector
              .map((val) => (val === 1 ? `<td class="cell-one">1</td>` : `<td class="cell-zero">0</td>`))
              .join("")}
            <td><code>${norm}</code></td>
          </tr>
        `;
      })
      .join("");

    featureMatrixTable.innerHTML =
      head +
      `<tbody>${body || `<tr><td colspan="${FEATURES.length + 3}" class="muted">Tidak ada baju yang cocok dengan pencarian.</td></tr>`}</tbody>`;

    featureMatrixTable.querySelectorAll("tbody tr[data-id]").forEach((row) => {
      row.addEventListener("click", () => {
        const item = outfits.find((x) => x.id === Number(row.dataset.id));
        if (!item) return;
        selectedRowId = item.id;
        renderFeatureMatrix();
        const activeFeatures = featuresFromVector(item.vector).join(", ");
        rowHighlightInfo.innerHTML = `
          <strong>${escapeHtml(item.name)}</strong> (${escapeHtml(item.category)}, ${formatRupiah(item.price)}) &rarr;
          Vektor: <code>${formatVec(item.vector)}</code> &bull;
          Norma <code>&Vert;v&Vert; = ${vectorNorm(item.vector).toFixed(4)}</code> &bull;
          Ciri aktif: <strong>${activeFeatures}</strong>
        `;
      });
    });
  }

  // Warna sel heatmap yang adaptif untuk mode terang dan mode gelap
  function heatColor(val, theme) {
    const t = Math.max(0, Math.min(1, val));
    let r, g, b;
    if (theme === "dark") {
      // Gelap (#1e2430) -> Terracotta (#8f5642) -> Hijau Mint (#6bc9a2)
      if (t < 0.55) {
        const k = t / 0.55;
        r = Math.round(30 + (143 - 30) * k);
        g = Math.round(36 + (86 - 36) * k);
        b = Math.round(48 + (66 - 48) * k);
      } else {
        const k = (t - 0.55) / 0.45;
        r = Math.round(143 + (107 - 143) * k);
        g = Math.round(86 + (201 - 86) * k);
        b = Math.round(66 + (162 - 66) * k);
      }
      return { bg: `rgb(${r}, ${g}, ${b})`, fg: t >= 0.7 ? "#111619" : "#f0f2f5" };
    } else {
      // Krem (#f1ede6) -> Peach Hangat (#e6b89c) -> Hijau Sage (#257a5b)
      if (t < 0.55) {
        const k = t / 0.55;
        r = Math.round(241 + (230 - 241) * k);
        g = Math.round(237 + (184 - 237) * k);
        b = Math.round(230 + (156 - 230) * k);
      } else {
        const k = (t - 0.55) / 0.45;
        r = Math.round(230 + (37 - 230) * k);
        g = Math.round(184 + (122 - 184) * k);
        b = Math.round(156 + (91 - 156) * k);
      }
      return { bg: `rgb(${r}, ${g}, ${b})`, fg: t >= 0.72 ? "#ffffff" : "#22201d" };
    }
  }

  function renderHeatmap() {
    const theme = getCurrentTheme();
    const header = `
      <thead>
        <tr>
          <th class="row-label">Baju \ Baju</th>
          ${outfits.map((o) => `<th title="${escapeHtml(o.name)}">${escapeHtml(shortLabel(o.name, 7))}</th>`).join("")}
        </tr>
      </thead>
    `;

    const rows = outfits
      .map((rowItem) => {
        const cells = outfits
          .map((colItem) => {
            const sim = cosineSimilarity(rowItem.vector, colItem.vector);
            const { bg, fg } = heatColor(sim, theme);
            return `
              <td
                class="heatmap-cell"
                data-a="${rowItem.id}"
                data-b="${colItem.id}"
                style="background:${bg}; color:${fg};"
                title="${escapeHtml(rowItem.name)} × ${escapeHtml(colItem.name)} = ${sim.toFixed(2)}"
              >${sim.toFixed(2)}</td>
            `;
          })
          .join("");
        return `
          <tr>
            <th class="row-label" title="${escapeHtml(rowItem.name)}">${escapeHtml(shortLabel(rowItem.name, 20))}</th>
            ${cells}
          </tr>
        `;
      })
      .join("");

    heatmapTable.innerHTML = header + `<tbody>${rows}</tbody>`;

    heatmapTable.querySelectorAll(".heatmap-cell").forEach((cell) => {
      const showInfo = () => {
        const a = outfits.find((o) => o.id === Number(cell.dataset.a));
        const b = outfits.find((o) => o.id === Number(cell.dataset.b));
        if (!a || !b) return;
        const dot = dotProduct(a.vector, b.vector);
        const sim = cosineSimilarity(a.vector, b.vector);
        const shared = FEATURES.filter((_, i) => a.vector[i] === 1 && b.vector[i] === 1);
        heatmapDetail.innerHTML = `
          <strong>${escapeHtml(a.name)}</strong> &times; <strong>${escapeHtml(b.name)}</strong> &rarr;
          Dot Product = <code>${dot}</code> &bull;
          Cosine Similarity = <code>${sim.toFixed(4)} (${(sim * 100).toFixed(1)}%)</code> &bull;
          Ciri sama: <strong>${shared.length ? shared.join(", ") : "Tidak ada"}</strong>
        `;
      };
      cell.addEventListener("mouseenter", showInfo);
      cell.addEventListener("click", showInfo);
    });
  }

  function refreshAll() {
    renderStats();
    populateSelectors();
    renderRecommendations();
    renderFeatureMatrix();
    renderHeatmap();
  }

  // Navigasi Tab
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Switch Mode Rekomendasi
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentMode = btn.dataset.mode;
      document.getElementById("modeItemPanel").classList.toggle("hidden", currentMode !== "item");
      document.getElementById("modeProfilePanel").classList.toggle("hidden", currentMode !== "profile");
      mathInspector.classList.add("hidden");
      renderRecommendations();
    });
  });

  // Preset Acara
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.preset;
      if (!PRESETS[key]) return;
      userWeights = [...PRESETS[key]];
      activePreset = key;
      mathInspector.classList.add("hidden");
      renderSliders();
      renderRecommendations();
    });
  });

  outfitSelect.addEventListener("change", () => {
    mathInspector.classList.add("hidden");
    renderRecommendations();
  });
  categoryFilter.addEventListener("change", renderRecommendations);
  topKSelect.addEventListener("change", renderRecommendations);

  document.getElementById("resetSlidersBtn").addEventListener("click", () => {
    userWeights = FEATURES.map(() => 0);
    activePreset = null;
    mathInspector.classList.add("hidden");
    renderSliders();
    renderRecommendations();
  });

  document.getElementById("closeMathBtn").addEventListener("click", () => {
    mathInspector.classList.add("hidden");
  });

  matrixSearch.addEventListener("input", renderFeatureMatrix);
  matrixFeatureFilter.addEventListener("change", renderFeatureMatrix);

  newColorHex.addEventListener("input", () => {
    colorHexLabel.textContent = newColorHex.value;
  });

  addOutfitForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newName").value.trim();
    const category = document.getElementById("newCategory").value;
    const icon = document.getElementById("newIconType").value;
    const price = Number(document.getElementById("newPrice").value) || 150000;
    const material = document.getElementById("newMaterial").value.trim() || "Katun";
    const colorName = document.getElementById("newColorName").value.trim() || "Netral";
    const colorHex = newColorHex.value || "#c8a98a";
    const occasion = document.getElementById("newOccasion").value.trim() || "Harian, Santai";
    const desc =
      document.getElementById("newDesc").value.trim() ||
      "Tambahan koleksi pengguna yang dihitung menggunakan vektor fitur gaya dan cuaca.";

    const checked = Array.from(
      addOutfitForm.querySelectorAll('input[name="featureVec"]:checked')
    ).map((el) => Number(el.value));

    if (!name) {
      formMessage.textContent = "Nama baju wajib diisi.";
      formMessage.className = "form-message err";
      return;
    }

    if (checked.length === 0) {
      formMessage.textContent = "Pilih minimal 1 ciri/fitur agar vektor tidak bernilai nol.";
      formMessage.className = "form-message err";
      return;
    }

    const vector = FEATURES.map((_, idx) => (checked.includes(idx) ? 1 : 0));
    const maxId = outfits.reduce((max, o) => Math.max(max, o.id), 0);

    outfits.push({
      id: maxId + 1,
      name,
      category,
      icon,
      colorHex,
      colorName,
      material,
      price: Math.max(10000, price),
      occasion,
      vector,
      desc,
      isCustom: true
    });

    saveOutfits(outfits);
    addOutfitForm.reset();
    document.getElementById("newPrice").value = "185000";
    newColorHex.value = "#c8a98a";
    colorHexLabel.textContent = "#c8a98a";
    formMessage.textContent = `"${name}" berhasil ditambahkan ke matriks dengan vektor ${formatVec(vector)}.`;
    formMessage.className = "form-message ok";
    refreshAll();
    outfitSelect.value = String(maxId + 1);
    renderRecommendations();
  });

  document.getElementById("resetDataBtn").addEventListener("click", () => {
    outfits = DEFAULT_OUTFITS.map((item) => ({ ...item, vector: [...item.vector], isCustom: false }));
    saveOutfits(outfits);
    selectedRowId = null;
    formMessage.textContent = "Data berhasil dikembalikan ke 16 baju bawaan.";
    formMessage.className = "form-message ok";
    refreshAll();
  });

  // Inisialisasi awal
  syncThemeButton();
  renderNewFeatureCheckboxes();
  renderSliders();
  refreshAll();
})();
