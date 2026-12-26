// Mesin utama: matriks rating 5x6 dan modul eksplorasi 7 materi Aljabar Matriks (JavaScript murni tanpa library).
(() => {
const U = ["U1","U2","U3","U4","U5"];
const I = ["Kaos Oversized","Kemeja Linen","Flanel","Batik Slim Fit","Hoodie","Blazer"];
const _ = null; // belum dirating (bukan 0)
const R = [[5,4,_,2,_,_],[4,5,_,_,3,_],[_,2,_,5,_,4],[_,2,5,_,5,_],[2,_,_,4,_,5]];
// Fitur item: [Kasual, Formal, Hangat]
const F = [[1,0,0],[1,1,0],[1,0,1],[0,1,0],[1,0,1],[0,1,1]];
// SPL bobot: kolom = [kemiripan pengguna, kecocokan gaya, rata-rata item]
const A = [[4,3,5],[3,5,2],[5,2,3]], b = [3.9,3.4,3.7];

const T = M => M[0].map((_, j) => M.map(r => r[j]));
const mul = (X, Y) => X.map(r => Y[0].map((_, j) => r.reduce((s, v, k) => s + v * Y[k][j], 0)));
const det = M => M.length === 1 ? M[0][0] : M[0].reduce((s, v, j) =>
  s + (j % 2 ? -v : v) * det(M.slice(1).map(r => r.filter((_, k) => k !== j))), 0);
const dot = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0);
const norm = x => Math.sqrt(dot(x, x));
const f = x => +x.toFixed(3);
const f3 = x => Number(x).toFixed(3);

// Gauss-Jordan dengan pivot parsial; cols = jumlah kolom koefisien
function rref(M, cols, log = []) {
  const m = M.map(r => r.slice());
  const snap = t => log.push(t + "\n" + m.map(r => r.map(f).join("\t")).join("\n"));
  let p = 0;
  for (let c = 0; c < cols && p < m.length; c++) {
    let q = p;
    for (let i = p + 1; i < m.length; i++) if (Math.abs(m[i][c]) > Math.abs(m[q][c])) q = i;
    if (Math.abs(m[q][c]) < 1e-9) continue;
    if (q !== p) { [m[p], m[q]] = [m[q], m[p]]; snap(`B${p+1} <-> B${q+1}`); }
    const d = m[p][c];
    m[p] = m[p].map(v => v / d); snap(`B${p+1} / ${f(d)}`);
    for (let i = 0; i < m.length; i++) {
      const k = m[i][c];
      if (i !== p && Math.abs(k) > 1e-9) {
        m[i] = m[i].map((v, j) => v - k * m[p][j]); snap(`B${i+1} - (${f(k)}) B${p+1}`);
      }
    }
    p++;
  }
  return { m, rank: p, log };
}
function solve(A, b) {
  const n = A[0].length, r = rref(A.map((row, i) => [...row, b[i]]), n);
  if (r.m.some((row, i) => i >= r.rank && Math.abs(row[n]) > 1e-9)) return { jenis: "tidak ada solusi", ...r };
  if (r.rank < n) return { jenis: "tak hingga solusi", ...r };
  return { jenis: "solusi tunggal", x: r.m.slice(0, n).map(row => row[n]), ...r };
}
// Cosine hanya pada item yang sama-sama dirating
function sim(u, v) {
  const k = R[u].map((_, i) => i).filter(i => R[u][i] !== null && R[v][i] !== null);
  if (!k.length) return 0;
  const x = k.map(i => R[u][i]), y = k.map(i => R[v][i]);
  return dot(x, y) / Math.sqrt(dot(x, x) * dot(y, y));
}
function power(M, iter = 200) {
  let v = M.map(() => 1), l = 0;
  for (let n = 0; n < iter; n++) {
    const w = M.map(r => dot(r, v)), len = Math.sqrt(dot(w, w));
    if (len < 1e-12) return { l: 0, v: M.map(() => 0), Sv: M.map(() => 0), lv: M.map(() => 0), residual: 0, zero: true };
    v = w.map(x => x / len);
    l = dot(v, M.map(r => dot(r, v)));
  }
  const Sv = M.map(r => dot(r, v));
  const lv = v.map(x => l * x);
  const residual = norm(Sv.map((x, i) => x - lv[i]));
  return { l, v, Sv, lv, residual, zero: false };
}
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
// Transformasi linier s = T·p, T = F yang barisnya dinormalkan
const Tm = F.map(r => r.map(v => v / r.reduce((a, c) => a + c, 0)));
function profil(u) {
  const own = R[u].filter(x => x !== null);
  if (!own.length) return [0, 0, 0];
  const p = [0,1,2].map(j => {
    const x = R[u].filter((r, i) => r !== null && F[i][j]);
    return x.length ? mean(x) : mean(own);
  });
  return p;
}
function recommend(u, w) {
  const own = R[u].filter(x => x !== null);
  if (!own.length) return [];
  const p = profil(u);
  const gaya = Tm.map(r => dot(r, p));
  return I.map((nama, i) => {
    if (R[u][i] !== null) return null;
    const nb = U.map((_, v) => v)
      .filter(v => v !== u && R[v][i] !== null)
      .map(v => ({ user: U[v], sim: sim(u, v), rating: R[v][i] }));
    const total = nb.reduce((s, n) => s + n.sim, 0);
    const num = nb.reduce((s, n) => s + n.sim * n.rating, 0);
    const all = R.map(r => r[i]).filter(x => x !== null);
    const item = all.length ? mean(all) : mean(own);
    const cf = total ? num / total : item;
    return { idx: i, nama, cf, gaya: gaya[i], item, skor: dot(w, [cf, gaya[i], item]), nb, num, total, all };
  }).filter(Boolean).sort((a, c) => c.skor - a.skor).slice(0, 3);
}
if (typeof module !== "undefined") module.exports = { R, F, Tm, A, b, det, rref, solve, sim, power, profil, recommend, U, I };
if (typeof document === "undefined") return;

const tab = (rows, head, fixed3 = false) => `<div class="table-wrap"><table class="data-table">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c === null ? "–" : typeof c === "number" ? (fixed3 ? f3(c) : f(c)) : c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const box = (t, h, cls = "") => `<div class="card ${cls}"><h2>${t}</h2>${h}</div>`;
const sectionBanner = (badge, title, desc) => `<div class="alj-divider"><span class="alj-badge">${badge}</span><div><h3>${title}</h3><p class="muted">${desc}</p></div></div>`;
const awal = R.map(r => r.slice());
let user = 0;

function render(focusKey = null) {
const spl = solve(A, b);
const S = U.map((_, u) => U.map((_, v) => sim(u, v)));
const e = power(S);
const sub = [0,1].map(u => [0,1].map(i => R[u][i]));
const sing = [[1,2,3],[2,4,6],[1,1,1]];

const eigenHtml = e.zero
  ? `<p class="muted">Nilai &amp; vektor eigen belum dapat dihitung karena seluruh rating pada matriks R kosong (matriks kemiripan S bernilai 0 semua).</p>`
  : `<p>λ dominan = <strong>${f3(e.l)}</strong> &bull; Galat residu <code>‖S·v − λ·v‖ = ${e.residual.toExponential(2)}</code></p>` +
    tab(U.map((nama, i) => [nama, e.v[i], e.Sv[i], e.lv[i]]), ["Pengguna","v","S·v","λ·v"], true);

document.getElementById("alj").innerHTML =
  sectionBanner(
    "MESIN INTI — PROYEK 1",
    "Rekomendasi Baju dari Matriks Rating 5×6",
    "Bagian ini menentukan skor rekomendasi Top 3 dari matriks rating R, cosine similarity irisan item, transformasi linear profil gaya (T·p), dan bobot SPL w = [0.500, 0.300, 0.200]. Enam item di R merupakan himpunan inti dari katalog baju pada tab pendamping."
  ) +
  box("Rekomendasi Top 3",
    `<div class="alj-user-row"><label for="aljUser">Pengguna</label><select id="aljUser">${U.map((x, i) => `<option value="${i}">${x}</option>`).join("")}</select></div>` +
    `<p id="aljP" class="alj-profile"></p>` +
    `<div id="aljRec"></div>` +
    `<div id="aljSteps" class="alj-steps"></div>` +
    `<h3>Transformasi Linear: Profil Gaya p (ℝ³) → Skor Gaya s = T·p (ℝ⁶)</h3>` +
    `<p class="muted">Matriks transformasi T (6×3) menormalkan baris fitur F sehingga memetakan vektor profil 3 gaya menjadi skor gaya untuk keenam baju.</p>` +
    `<div id="aljTrans"></div>` +
    `<h4>Matriks Transformasi T (6×3)</h4>` +
    tab(Tm.map((r, i) => [I[i], ...r]), ["Item", "Kasual", "Formal", "Hangat"], true)
  ) +
  box("Matriks rating R (5×6)",
    `<p class="muted">Ketik bilangan bulat 1–5. Kosongkan bila belum dirating (tidak dianggap 0). Perubahan langsung memperbarui rekomendasi dan modul eksplorasi.</p>` +
    `<div class="alj-actions"><button class="btn secondary" id="aljReset" type="button">Reset data</button></div>` +
    tab(R.map((r, u) => [U[u], ...r.map((v, i) => `<input class="rating-input" type="number" inputmode="numeric" min="1" max="5" step="1" data-u="${u}" data-i="${i}" value="${v ?? ""}" aria-label="Rating ${U[u]} untuk ${I[i]}">`)]), ["", ...I]) +
    `<h3>Transpose Rᵀ (6×5)</h3>` +
    tab(T(R).map((r, i) => [I[i], ...r]), ["", ...U])
  ) +
  sectionBanner(
    "MODUL EKSPLORASI — 7 MATERI KULIAH",
    "Validasi Konsep Aljabar Matriks Pendukung",
    "Bagian berikut menampilkan penerapan operasi matriks, determinan, OBE, SPL, ruang vektor, dan eigen secara terpisah dari penentuan urutan rekomendasi."
  ) +
  box("Operasi matriks pada fitur F (6×3)", "<h3>FᵀF (perkalian matriks)</h3>" + tab(mul(T(F), F)) + "<h3>F + F (penjumlahan matriks)</h3>" + tab(F.map(r => r.map(v => v + v))) + "<h3>0.5F (perkalian skalar)</h3>" + tab(F.map(r => r.map(v => .5 * v)))) +
  box("Determinan", `<p class="muted">Catatan: determinan digunakan untuk menguji sifat singular/non-singular matriks, bukan sebagai skor kualitas rekomendasi.</p><p>Submatriks rating U1,U2 × item 1,2: ${sub.flat().includes(null) ? "belum bisa dihitung, ada rating kosong" : `det = <strong>${f(det(sub))}</strong> (${Math.abs(det(sub)) < 1e-9 ? "singular" : "non-singular"})`}</p>${tab(sub)}<p>Kasus batas matriks singular: det = <strong>${det(sing)}</strong> (singular)</p>${tab(sing)}`) +
  box("SPL A·w = b dengan OBE", tab(A.map((r, i) => [...r, b[i]]), ["w1","w2","w3","b"]) + `<p>det(A) = <strong>${f(det(A))}</strong>. ${spl.jenis}: <code>w = [${spl.x.map(f3).join(", ")}]</code></p><pre class="obe-log">${spl.log.join("\n\n")}</pre><p>Uji matriks singular: <code>b = [6, 12, 3]</code> → <strong>${solve(sing,[6,12,3]).jenis}</strong>; <code>b = [6, 13, 3]</code> → <strong>${solve(sing,[6,13,3]).jenis}</strong>.</p>`) +
  box("Ruang vektor", "<p>Cosine similarity antar pengguna (hanya pada irisan item yang sama-sama dirating):</p>" + tab(S.map((r, i) => [U[i], ...r]), ["", ...U], true) + `<p><code>rank(F) = ${rref(F, 3).rank}</code>: ketiga kolom fitur [Kasual, Formal, Hangat] bebas linear.</p>`) +
  box("Nilai & vektor eigen (power iteration)", eigenHtml);

const sel = document.getElementById("aljUser");
sel.value = user;
const show = () => {
  user = +sel.value;
  const hasRating = R[user].some(x => x !== null);
  const hasil = recommend(user, spl.x);
  const p = profil(user);
  document.getElementById("aljP").innerHTML = hasRating
    ? `Vektor profil <strong>p</strong> [Kasual, Formal, Hangat] = <code>[${p.map(f3).join(", ")}]</code>`
    : `<span class="muted">Pengguna ${U[user]} belum memiliki rating.</span>`;

  document.getElementById("aljRec").innerHTML = hasil.length
    ? tab(hasil.map(x => [x.nama, x.cf, x.gaya, x.item, x.skor]), ["Item","Kemiripan","Gaya (T·p)","Rata-rata","Skor akhir"], true)
    : "<p>Belum ada rekomendasi: pengguna ini belum memberi rating, atau semua item sudah dirating.</p>";

  document.getElementById("aljSteps").innerHTML = hasil.length
    ? `<h3>Ringkasan Langkah Hitung Rekomendasi (${U[user]})</h3><ol class="step-list">` +
      hasil.map(x => {
        const nbTxt = x.nb.length
          ? x.nb.map(n => `${n.user} (cos=${f3(n.sim)}, r=${n.rating})`).join(" + ")
          : "tidak ada tetangga (pakai rata-rata item)";
        const gayaTerms = Tm[x.idx]
          .map((t, j) => t > 0 ? `${f(t)}×${f3(p[j])}` : null)
          .filter(Boolean).join(" + ");
        return `<li><strong>${x.nama}</strong>: Kemiripan dari ${nbTxt} → <code>${f3(x.cf)}</code>; Gaya <code>${gayaTerms} = ${f3(x.gaya)}</code>; Rata-rata item (${x.all.join(", ") || "fallback"}) = <code>${f3(x.item)}</code>; Skor akhir = <code>${f3(spl.x[0])}×${f3(x.cf)} + ${f3(spl.x[1])}×${f3(x.gaya)} + ${f3(spl.x[2])}×${f3(x.item)} = <strong>${f3(x.skor)}</strong></code>.</li>`;
      }).join("") + `</ol>`
    : "";

  document.getElementById("aljTrans").innerHTML = hasRating
    ? tab(
        I.map((nama, i) => [nama, R[user][i] === null ? "Belum dirating" : `Rating ${R[user][i]}`, dot(Tm[i], p)]),
        ["Item (ℝ⁶)", `Status di ${U[user]}`, "Hasil Transformasi s = T·p"],
        true
      )
    : `<p class="muted">Transformasi T·p memerlukan minimal satu rating dari pengguna ${U[user]}.</p>`;
};
sel.onchange = show; show();

document.querySelectorAll("#alj input[data-u]").forEach(el => {
  el.onchange = () => {
    const v = el.value === "" ? null : Number(el.value);
    if (v !== null && !(Number.isInteger(v) && v >= 1 && v <= 5)) {
      alert("Rating harus bilangan bulat 1 sampai 5.");
      el.value = R[el.dataset.u][el.dataset.i] ?? "";
      return;
    }
    R[el.dataset.u][el.dataset.i] = v;
    const y = window.scrollY;
    const key = `${el.dataset.u}-${el.dataset.i}`;
    render(key);
    window.scrollTo(0, y);
  };
});
document.getElementById("aljReset").onclick = () => {
  awal.forEach((r, u) => R[u] = r.slice());
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
};
if (focusKey) {
  const [fu, fi] = focusKey.split("-");
  const nextEl = document.querySelector(`#alj input[data-u="${fu}"][data-i="${fi}"]`);
  if (nextEl) nextEl.focus({ preventScroll: true });
}
}
render();
})();
