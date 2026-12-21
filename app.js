const STORAGE_KEY = 'eightBitLedger_hero_v1';

let inventory = [];

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Ability modifier calculator
const stats = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
function updateMods() {
  stats.forEach(s => {
    const val = parseInt(document.getElementById(s).value, 10) || 10;
    const mod = Math.floor((val - 10) / 2);
    document.getElementById(s + 'Mod').textContent = (mod >= 0 ? '+' : '') + mod;
  });
}
stats.forEach(s => document.getElementById(s).addEventListener('input', updateMods));

// 2024 Exhaustion penalty calculator
function updateExhaustion() {
  const checked = document.querySelectorAll('#exhaustionBoxes input:checked').length;
  const penEl = document.getElementById('exhaustionPenalty');
  if (checked === 0) {
    penEl.textContent = 'Penalty: None';
  } else if (checked >= 6) {
    penEl.textContent = 'Penalty: DEAD (Exhaustion 6)';
  } else {
    penEl.textContent = `Penalty: -${checked * 2} d20 Tests | -${checked * 5} ft Speed`;
  }
}
document.querySelectorAll('#exhaustionBoxes input').forEach(cb => {
  cb.addEventListener('change', updateExhaustion);
});

// Inventory renderer
function renderInventory() {
  const list = document.getElementById('inventoryList');
  list.innerHTML = '';
  if (inventory.length === 0) {
    list.innerHTML = '<li class="hint">Inventory empty. Add items in the DM Forge or import a code!</li>';
    return;
  }
  inventory.forEach((item, idx) => {
    const li = document.createElement('li');
    li.className = 'item-card';
    const masteryTag = item.mastery && item.mastery !== 'None' ? ` | Mastery: ${item.mastery}` : '';
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong> <span class="item-meta">[${item.type}${masteryTag}]</span>
        <div>${item.stat || ''} ${item.desc ? '— ' + item.desc : ''}</div>
      </div>
      <button class="rpg-btn danger" data-idx="${idx}">X</button>
    `;
    li.querySelector('button').addEventListener('click', () => {
      inventory.splice(idx, 1);
      renderInventory();
      saveHero();
    });
    list.appendChild(li);
  });
}

// Collect & Save Hero
function getHeroData() {
  const hero = {
    name: document.getElementById('charName').value,
    species: document.getElementById('charSpecies').value,
    charClass: document.getElementById('charClass').value,
    bg: document.getElementById('charBg').value,
    originFeat: document.getElementById('charOriginFeat').value,
    inspiration: document.getElementById('charInspiration').checked,
    hpCurrent: document.getElementById('hpCurrent').value,
    hpMax: document.getElementById('hpMax').value,
    ac: document.getElementById('ac').value,
    speed: document.getElementById('speed').value,
    exhaustion: document.querySelectorAll('#exhaustionBoxes input:checked').length,
    attunement: [
      document.getElementById('attune1').checked,
      document.getElementById('attune2').checked,
      document.getElementById('attune3').checked
    ],
    stats: {},
    inventory
  };
  stats.forEach(s => hero.stats[s] = document.getElementById(s).value);
  return hero;
}

function loadHeroData(hero) {
  document.getElementById('charName').value = hero.name || '';
  document.getElementById('charSpecies').value = hero.species || '';
  document.getElementById('charClass').value = hero.charClass || '';
  document.getElementById('charBg').value = hero.bg || '';
  document.getElementById('charOriginFeat').value = hero.originFeat || '';
  document.getElementById('charInspiration').checked = !!hero.inspiration;
  document.getElementById('hpCurrent').value = hero.hpCurrent ?? 28;
  document.getElementById('hpMax').value = hero.hpMax ?? 28;
  document.getElementById('ac').value = hero.ac ?? 16;
  document.getElementById('speed').value = hero.speed ?? 30;

  const exBoxes = document.querySelectorAll('#exhaustionBoxes input');
  exBoxes.forEach((cb, i) => cb.checked = i < (hero.exhaustion || 0));

  if (hero.attunement) {
    document.getElementById('attune1').checked = !!hero.attunement[0];
    document.getElementById('attune2').checked = !!hero.attunement[1];
    document.getElementById('attune3').checked = !!hero.attunement[2];
  }
  if (hero.stats) {
    stats.forEach(s => {
      if (hero.stats[s] !== undefined) document.getElementById(s).value = hero.stats[s];
    });
  }
  inventory = Array.isArray(hero.inventory) ? hero.inventory : [];
  updateMods();
  updateExhaustion();
  renderInventory();
}

function saveHero() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(getHeroData()));
  const status = document.getElementById('saveStatus');
  status.textContent = 'Saved!';
  setTimeout(() => status.textContent = '', 2000);
}
document.getElementById('saveSheetBtn').addEventListener('click', saveHero);

// DM Item Forge
function getFormItem() {
  return {
    name: document.getElementById('itemName').value.trim() || 'Unnamed Item',
    type: document.getElementById('itemType').value,
    mastery: document.getElementById('itemMastery').value,
    stat: document.getElementById('itemStat').value.trim(),
    desc: document.getElementById('itemDesc').value.trim()
  };
}

document.getElementById('addItemSelfBtn').addEventListener('click', () => {
  inventory.push(getFormItem());
  renderInventory();
  saveHero();
  alert('Item added to Hero Sheet!');
});

// Simple encode/decode for shareable 8BL codes
function encodePayload(kind, data) {
  const json = JSON.stringify({ kind, data });
  return '8BL:' + btoa(unescape(encodeURIComponent(json)));
}

function decodePayload(code) {
  const clean = code.trim();
  if (!clean.startsWith('8BL:')) throw new Error('Code must start with 8BL:');
  const json = decodeURIComponent(escape(atob(clean.slice(4))));
  return JSON.parse(json);
}

document.getElementById('makeItemCodeBtn').addEventListener('click', () => {
  const code = encodePayload('item', getFormItem());
  document.getElementById('generatedItemCode').value = code;
  document.getElementById('itemCodeBox').style.display = 'block';
});

document.getElementById('copyItemCodeBtn').addEventListener('click', () => {
  const ta = document.getElementById('generatedItemCode');
  ta.select();
  navigator.clipboard.writeText(ta.value);
  alert('Item code copied! Send it to your player.');
});

// Export / Import
document.getElementById('exportCharBtn').addEventListener('click', () => {
  document.getElementById('exportCharOutput').value = encodePayload('character', getHeroData());
});

document.getElementById('importBtn').addEventListener('click', () => {
  const status = document.getElementById('importStatus');
  try {
    const payload = decodePayload(document.getElementById('importInput').value);
    if (payload.kind === 'item') {
      inventory.push(payload.data);
      renderInventory();
      saveHero();
      status.textContent = `Imported item: ${payload.data.name}!`;
    } else if (payload.kind === 'character') {
      loadHeroData(payload.data);
      saveHero();
      status.textContent = `Imported hero: ${payload.data.name || 'Unnamed'}!`;
    } else {
      throw new Error('Unknown code type.');
    }
    document.getElementById('importInput').value = '';
  } catch (err) {
    status.textContent = 'Invalid code. Make sure you copied the whole 8BL:... text.';
  }
});

// Initial Load
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  loadHeroData(JSON.parse(saved));
} else {
  updateMods();
  updateExhaustion();
  renderInventory();
}
