(function () {
'use strict';
const PRESETS = [
  { name: "Ar-condicionado Inverter 12.000 BTU", w: 850, h: 8, d: 30 },
  { name: "Ar-condicionado Convencional 12.000 BTU", w: 1350, h: 8, d: 30 },
  { name: "Chuveiro elétrico (5.500 W)", w: 5500, h: 0.5, d: 30 },
  { name: "Chuveiro elétrico turbo (7.500 W)", w: 7500, h: 0.5, d: 30 },
  { name: "Geladeira Frost Free (média ciclo)", w: 75, h: 24, d: 30 },
  { name: "Air Fryer (1.500 W)", w: 1500, h: 0.5, d: 25 },
  { name: "PC Gamer + Monitor (450 W)", w: 450, h: 5, d: 30 },
  { name: "Notebook carregando (65 W)", w: 65, h: 8, d: 22 },
  { name: "TV LED 55 polegadas (120 W)", w: 120, h: 5, d: 30 },
  { name: "Ventilador de mesa (60 W)", w: 60, h: 8, d: 30 },
  { name: "Micro-ondas (1.200 W)", w: 1200, h: 0.3, d: 30 },
  { name: "Máquina de lavar roupas (500 W)", w: 500, h: 1.5, d: 12 },
  { name: "Ferro de passar roupas (1.200 W)", w: 1200, h: 0.5, d: 8 },
  { name: "Secador de cabelo (2.000 W)", w: 2000, h: 0.3, d: 20 },
  { name: "Roteador Wi-Fi (12 W)", w: 12, h: 24, d: 30 },
  { name: "Lâmpada LED 9 W", w: 9, h: 6, d: 30 }
];

let house = [];
const num = id => Math.max(0, Number(String(document.getElementById(id).value).trim().replace(',', '.')) || 0);
const put = (id, v) => { document.getElementById(id).value = String(v).replace('.', ','); };
const sel = document.getElementById("presetSel");
PRESETS.forEach((p, i) => {
  const opt = document.createElement("option");
  opt.value = i; opt.textContent = /W\)$/.test(p.name) ? p.name : `${p.name} (${p.w} W)`;
  sel.appendChild(opt);
});
const own = document.createElement("option");
own.value = "x"; own.textContent = "Outro aparelho (preencha a potência)";
sel.appendChild(own);

function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function brl(v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
const showToast = msg => Kit.toast(msg);

function calcCurrent() {
  const w = num("fWatts");
  const h = num("fHours");
  const d = num("fDays");
  const tariff = num("fTariff");
  const flag = Number(document.getElementById("fFlag").value) || 0;
  const kwh = (w * h * d) / 1000;
  const month = kwh * (tariff + flag);
  document.getElementById("resMonth").textContent = brl(month);
  document.getElementById("resKwh").textContent = `${kwh.toFixed(1).replace(".", ",")} kWh`;
  document.getElementById("resYear").textContent = brl(month * 12);
  Kit.show({ w, h, d, kwh, month });
  return { w, h, d, kwh, month };
}

function renderHouse() {
  const box = document.getElementById("houseList");
  const clearBtn = document.getElementById("btnClearHouse");
  const total = house.reduce((s, it) => s + it.month, 0);
  document.getElementById("houseTotalVal").textContent = brl(total);
  clearBtn.hidden = !house.length;
  if (!house.length) {
    box.innerHTML = `<ct-empty-state icon="bolt" heading="Sua lista está vazia" size="sm">Simule um aparelho e use <strong>Adicionar à lista da casa</strong> para ver qual pesa mais na conta.</ct-empty-state>`;
    return;
  }
  box.innerHTML = house.map((it, idx) => {
    const pct = total > 0 ? Math.round((it.month / total) * 100) : 0;
    return `
      <div class="house-item">
        <div class="house-name"><b>${esc(it.name)}</b><span>${it.kwh.toFixed(1).replace(".", ",")} kWh por mês</span></div>
        <div class="house-bar"><i style="width:${Math.max(pct, 1)}%"></i><em>${pct}%</em></div>
        <strong>${brl(it.month)}</strong>
        <ct-button icon-only icon="x" data-del="${idx}" label="Remover ${esc(it.name)}"></ct-button>
      </div>`;
  }).join("");
}

sel.addEventListener("change", () => {
  const p = PRESETS[Number(sel.value)];
  if (!p) return;
  put("fWatts", p.w); put("fHours", p.h); put("fDays", p.d);
  calcCurrent();
});

["fHours","fDays","fTariff"].forEach(id => document.getElementById(id).addEventListener("input", calcCurrent));
document.getElementById("fFlag").addEventListener("change", calcCurrent);
// Mudou a potência: já não é o aparelho pronto.
document.getElementById("fWatts").addEventListener("input", () => { sel.value = "x"; calcCurrent(); });

document.getElementById("btnAddHouse").addEventListener("click", () => {
  const cur = calcCurrent();
  const p = PRESETS[Number(sel.value)];
  house.push({ name: p ? p.name : `Aparelho (${cur.w} W)`, kwh: cur.kwh, month: cur.month });
  renderHouse();
  showToast("Adicionado à lista da casa.");
});

document.getElementById("houseList").addEventListener("click", e => {
  const i = e.target.dataset.del;
  if (i !== undefined) { house.splice(Number(i), 1); renderHouse(); }
});
document.getElementById("btnClearHouse").addEventListener("click", () => { house = []; renderHouse(); });

document.getElementById("btnShare").addEventListener("click", async () => {
  const u = new URL(location.href);
  u.searchParams.set("w", num("fWatts"));
  u.searchParams.set("h", num("fHours"));
  u.searchParams.set("d", num("fDays"));
  u.searchParams.set("t", num("fTariff"));
  try { await navigator.clipboard.writeText(u.toString()); showToast("Link da simulação copiado!"); }
  catch (e) { Kit.toast("Não foi possível copiar. Use o endereço da barra do navegador.", "danger"); }
});

// Load URL params if shared
const sp = new URLSearchParams(location.search);
[["w", "fWatts"], ["h", "fHours"], ["d", "fDays"], ["t", "fTariff"]].forEach(([k, id]) => { if (sp.get(k)) put(id, sp.get(k)); });
if (sp.get("w")) {
  const i = PRESETS.findIndex(p => p.w === num("fWatts") && p.h === num("fHours") && p.d === num("fDays"));
  sel.value = i < 0 ? "x" : String(i);
} else { sel.value = "0"; sel.dispatchEvent(new Event("change")); }
renderHouse();
calcCurrent();
})();
