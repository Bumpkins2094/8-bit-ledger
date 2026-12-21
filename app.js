const STORAGE_HERO = 'eightBitLedger_hero_v2';
const STORAGE_JOURNAL = 'eightBitLedger_journal_v2';

// Beginner-friendly D&D 2024 Descriptions
const CLASS_DESCRIPTIONS = {
  Barbarian: 'A fierce warrior powered by Rage. Best for players who want to soak up damage and hit very hard with melee weapons.',
  Bard: 'A musical magician who inspires allies, casts versatile spells, and shines in social situations.',
  Cleric: 'A divine spellcaster who heals allies, protects the party, and channels the power of a deity.',
  Druid: 'A guardian of nature who casts elemental spells and can shapeshift into animals (Wild Shape).',
  Fighter: 'A master of weapons and armor. Simple to learn, super reliable, and great at dealing steady damage.',
  Monk: 'A speedy martial artist who fights unarmed or with simple weapons and dodges attacks effortlessly.',
  Paladin: 'A holy knight combining heavy armor, healing, and explosive divine strikes (Smite).',
  Ranger: 'A wilderness tracker and hunter who mixes archery or dual-wielding with nature magic.',
  Rogue: 'A sneaky specialist who deals huge Sneak Attack damage and excels at lockpicking and traps.',
  Sorcerer: 'A spellcaster born with innate magic. Can bend and customize spells using Metamagic.',
  Warlock: 'A mage who made a pact with a mysterious patron for rechargeable spells and Eldritch Invocations.',
  Wizard: 'A scholarly master of arcane spells with the largest spellbook in the game.'
};

const SPECIES_DESCRIPTIONS = {
  Aasimar: 'Touched by celestial magic; can reveal glowing wings or radiant power.',
  Dragonborn: 'Draconic ancestry granting energy resistance and a fiery/elemental breath weapon.',
  Dwarf: 'Tough and sturdy underground folk with poison resistance and Darkvision.',
  Elf: 'Graceful and perceptive with keen senses, trance-like rest, and innate magic.',
  Gnome: 'Inventive and quick-witted with strong resistance to mental magic.',
  Goliath: 'Tall, powerful giant-kin with supernatural toughness and strength.',
  Halfling: 'Small, cheerful, and famously lucky—can reroll natural 1s!',
  Human: 'Adaptable and resourceful; starts with Heroic Inspiration and an extra Origin Feat.',
  Orc: 'Determined and resilient; can dash toward danger and bounce back from 0 HP.',
  Tiefling: 'Fiendish legacy granting innate spells and resistance to certain elements.'
};

const BG_ORIGIN_FEATS = {
  Acolyte: 'Magic Initiate (Cleric)',
  Artisan: 'Crafter',
  Charlatan: 'Skilled',
  Criminal: 'Alert',
  Entertainer: 'Musician',
  Farmer: 'Tough',
  Guard: 'Alert',
  Guide: 'Magic Initiate (Druid)',
  Hermit: 'Healer',
  Merchant: 'Lucky',
  Noble: 'Skilled',
  Sage: 'Magic Initiate (Wizard)',
  Sailor: 'Tavern Brawler',
  Scribe: 'Skilled',
  Soldier: 'Savage Attacker',
  Wayfarer: 'Lucky'
};

let inventory = [];
let journal = { npcs: [], locations: [], notes: [] };
let pendingNpcImg = '';
let pendingLocImg = '';

// Main Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// DM Forge Sub-tab switching
document.querySelectorAll('.subtab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.subtab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.subtab).classList.add('active');
  });
});

// Dropdown descriptions
function updateDropdownInfo() {
  const cls = document.getElementById('charClass').value;
  const classBox = document.getElementById('classInfoBox');
  if (CLASS_DESCRIPTIONS[cls]) {
    classBox.innerHTML = `<strong>${cls}:</strong> ${CLASS_DESCRIPTIONS[cls]}`;
    classBox.style.display = 'block';
  } else {
    classBox.style.display = 'none';
  }

  const sp = document.getElementById('charSpecies').value;
  const spBox = document.getElementById('speciesInfoBox');
  if (SPECIES_DESCRIPTIONS[sp]) {
    spBox.innerHTML = `<strong>${sp}:</strong> ${SPECIES_DESCRIPTIONS[sp]}`;
    spBox.style.display = 'block';
  } else {
    spBox.style.display = 'none';
  }
}

document.getElementById('charClass').addEventListener('change', updateDropdownInfo);
document.getElementById('charSpecies').addEventListener('change', updateDropdownInfo);
document.getElementById('charBg').addEventListener('change', () => {
  const bg = document.getElementById('charBg').value;
  if (BG_ORIGIN_FEATS[bg]) {
    document.getElementById('charOriginFeat').value = BG_ORIGIN_FEATS[bg];
  }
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

// 2024 Exhaustion calculator
function updateExhaustion() {
  const checked = document.querySelectorAll('#exhaustionBoxes input:checked').length;
  const penEl = document.getElementById('exhaustionPenalty');
  if (checked === 0) penEl.textContent = 'Penalty: None';
  else if (checked >= 6) penEl.textContent = 'Penalty: DEAD (Exhaustion 6)';
  else penEl.textContent = `Penalty: -${checked * 2} d20 Tests | -${checked * 5} ft Speed`;
}
document.querySelectorAll('#exhaustionBoxes input').forEach(cb => cb.addEventListener('change', updateExhaustion));

// Compress uploaded images so they fit nicely inside share codes
function compressImage(file, callback) {
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 180;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      callback(canvas.toDataURL('image/jpeg', 0.65));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

document.getElementById('npcImageInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  compressImage(file, dataUrl => {
    pendingNpcImg = dataUrl;
    const prev = document.getElementById('npcPreview');
    prev.src = dataUrl;
    prev.style.display = 'block';
  });
});

document.getElementById('locImageInput').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  compressImage(file, dataUrl => {
    pendingLocImg = dataUrl;
    const prev = document.getElementById('locPreview');
    prev.src = dataUrl;
    prev.style.display = 'block';
  });
});

// Renderers
function renderInventory() {
  const list = document.getElementById('inventoryList');
  list.innerHTML = '';
  if (inventory.length === 0) {
    list.innerHTML = '<li class="hint">Inventory empty. Add items in DM Forge or import a code!</li>';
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
      <button class="rpg-btn danger">X</button>
    `;
    li.querySelector('button').addEventListener('click', () => {
      inventory.splice(idx, 1);
      renderInventory();
      saveHero();
    });
    list.appendChild(li);
  });
}

function renderJournal() {
  // NPCs
  const npcList = document.getElementById('npcJournalList');
  npcList.innerHTML = journal.npcs.length ? '' : '<p class="hint">No NPCs met yet.</p>';
  journal.npcs.forEach((npc, idx) => {
    const div = document.createElement('div');
    div.className = 'journal-card';
    div.innerHTML = `
      <div class="card-header">
        <strong>${npc.name}</strong>
        <button class="rpg-btn danger">X</button>
      </div>
      <div><span class="badge">${npc.species || 'Unknown'}</span> <span class="badge">${npc.attitude}</span></div>
      <div class="item-meta">${npc.role || ''}</div>
      ${npc.image ? `<img src="${npc.image}" alt="${npc.name}" />` : ''}
      <p>${npc.notes || ''}</p>
    `;
    div.querySelector('button').addEventListener('click', () => {
      journal.npcs.splice(idx, 1);
      saveJournal();
      renderJournal();
    });
    npcList.appendChild(div);
  });

  // Locations
  const locList = document.getElementById('locationJournalList');
  locList.innerHTML = journal.locations.length ? '' : '<p class="hint">No locations discovered yet.</p>';
  journal.locations.forEach((loc, idx) => {
    const div = document.createElement('div');
    div.className = 'journal-card';
    div.innerHTML = `
      <div class="card-header">
        <strong>${loc.name}</strong>
        <button class="rpg-btn danger">X</button>
      </div>
      <div><span class="badge">${loc.region || 'Unknown Area'}</span></div>
      ${loc.image ? `<img src="${loc.image}" alt="${loc.name}" />` : ''}
      <p>${loc.notes || ''}</p>
    `;
    div.querySelector('button').addEventListener('click', () => {
      journal.locations.splice(idx, 1);
      saveJournal();
      renderJournal();
    });
    locList.appendChild(div);
  });

  // Notes
  const noteList = document.getElementById('noteJournalList');
  noteList.innerHTML = journal.notes.length ? '' : '<p class="hint">No table notes received yet.</p>';
  journal.notes.forEach((note, idx) => {
    const div = document.createElement('div');
    div.className = 'journal-card';
    div.innerHTML = `
      <div class="card-header">
        <strong>${note.title}</strong>
        <button class="rpg-btn danger">X</button>
      </div>
      <div><span class="badge">${note.category}</span></div>
      <p>${note.body || ''}</p>
    `;
    div.querySelector('button').addEventListener('click', () => {
      journal.notes.splice(idx, 1);
      saveJournal();
      renderJournal();
    });
    noteList.appendChild(div);
  });
}

// Save / Load helpers
function getHeroData() {
  const hero = {
    name: document.getElementById('charName').value,
    species: document.getElementById('charSpecies').value,
    charClass: document.getElementById('charClass').value,
    level: document.getElementById('charLevel').value,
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
  document.getElementById('charLevel').value = hero.level || 1;
  document.getElementById('charBg').value = hero.bg || '';
  document.getElementById('charOriginFeat').value = hero.originFeat || '';
  document.getElementById('charInspiration').checked = !!hero.inspiration;
  document.getElementById('hpCurrent').value = hero.hpCurrent ?? 12;
  document.getElementById('hpMax').value = hero.hpMax ?? 12;
  document.getElementById('ac').value = hero.ac ?? 14;
  document.getElementById('speed').value = hero.speed ?? 30;

  document.querySelectorAll('#exhaustionBoxes input').forEach((cb, i) => cb.checked = i < (hero.exhaustion || 0));
  if (hero.attunement) {
    document.getElementById('attune1').checked = !!hero.attunement[0];
    document.getElementById('attune2').checked = !!hero.attunement[1];
    document.getElementById('attune3').checked = !!hero.attunement[2];
  }
  if (hero.stats) stats.forEach(s => { if (hero.stats[s] !== undefined) document.getElementById(s).value = hero.stats[s]; });
  inventory = Array.isArray(hero.inventory) ? hero.inventory : [];
  updateDropdownInfo();
  updateMods();
  updateExhaustion();
  renderInventory();
}

function saveHero() {
  localStorage.setItem(STORAGE_HERO, JSON.stringify(getHeroData()));
  const status = document.getElementById('saveStatus');
  status.textContent = 'Saved!';
  setTimeout(() => status.textContent = '', 2000);
}
function saveJournal() {
  localStorage.setItem(STORAGE_JOURNAL, JSON.stringify(journal));
}
document.getElementById('saveSheetBtn').addEventListener('click', saveHero);

// Encode / Decode
function encodePayload(kind, data) {
  const json = JSON.stringify({ kind, data });
  return '8BL:' + btoa(unescape(encodeURIComponent(json)));
}
function decodePayload(code) {
  const clean = code.trim();
  if (!clean.startsWith('8BL:')) throw new Error('Code must start with 8BL:');
  return JSON.parse(decodeURIComponent(escape(atob(clean.slice(4)))));
}
function showShareCode(kind, data) {
  document.getElementById('generatedForgeCode').value = encodePayload(kind, data);
  document.getElementById('forgeCodeBox').style.display = 'block';
  document.getElementById('forgeCodeBox').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('copyForgeCodeBtn').addEventListener('click', () => {
  const ta = document.getElementById('generatedForgeCode');
  ta.select();
  navigator.clipboard.writeText(ta.value);
  alert('Code copied! Send it to your players.');
});

// Forge data builders
function getFormItem() {
  return {
    name: document.getElementById('itemName').value.trim() || 'Unnamed Item',
    type: document.getElementById('itemType').value,
    mastery: document.getElementById('itemMastery').value,
    stat: document.getElementById('itemStat').value.trim(),
    desc: document.getElementById('itemDesc').value.trim()
  };
}
function getFormNpc() {
  return {
    name: document.getElementById('npcName').value.trim() || 'Unnamed NPC',
    species: document.getElementById('npcSpecies').value.trim(),
    role: document.getElementById('npcRole').value.trim(),
    attitude: document.getElementById('npcAttitude').value,
    notes: document.getElementById('npcNotes').value.trim(),
    image: pendingNpcImg
  };
}
function getFormLoc() {
  return {
    name: document.getElementById('locName').value.trim() || 'Unnamed Location',
    region: document.getElementById('locRegion').value.trim(),
    notes: document.getElementById('locNotes').value.trim(),
    image: pendingLocImg
  };
}
function getFormNote() {
  return {
    title: document.getElementById('noteTitle').value.trim() || 'Untitled Note',
    category: document.getElementById('noteCategory').value,
    body: document.getElementById('noteBody').value.trim()
  };
}

// Forge Button Listeners
document.getElementById('addItemSelfBtn').addEventListener('click', () => {
  inventory.push(getFormItem());
  renderInventory();
  saveHero();
  alert('Item added to Hero Sheet!');
});
document.getElementById('makeItemCodeBtn').addEventListener('click', () => showShareCode('item', getFormItem()));

document.getElementById('addNpcSelfBtn').addEventListener('click', () => {
  journal.npcs.push(getFormNpc());
  saveJournal();
  renderJournal();
  alert('NPC added to Party Journal!');
});
document.getElementById('makeNpcCodeBtn').addEventListener('click', () => showShareCode('npc', getFormNpc()));

document.getElementById('addLocSelfBtn').addEventListener('click', () => {
  journal.locations.push(getFormLoc());
  saveJournal();
  renderJournal();
  alert('Location added to Party Journal!');
});
document.getElementById('makeLocCodeBtn').addEventListener('click', () => showShareCode('location', getFormLoc()));

document.getElementById('addNoteSelfBtn').addEventListener('click', () => {
  journal.notes.push(getFormNote());
  saveJournal();
  renderJournal();
  alert('Table Note added to Party Journal!');
});
document.getElementById('makeNoteCodeBtn').addEventListener('click', () => showShareCode('note', getFormNote()));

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
    } else if (payload.kind === 'npc') {
      journal.npcs.push(payload.data);
      saveJournal();
      renderJournal();
      status.textContent = `Imported NPC: ${payload.data.name}!`;
    } else if (payload.kind === 'location') {
      journal.locations.push(payload.data);
      saveJournal();
      renderJournal();
      status.textContent = `Imported Location: ${payload.data.name}!`;
    } else if (payload.kind === 'note') {
      journal.notes.push(payload.data);
      saveJournal();
      renderJournal();
      status.textContent = `Imported Table Note: ${payload.data.title}!`;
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
const savedHero = localStorage.getItem(STORAGE_HERO);
if (savedHero) loadHeroData(JSON.parse(savedHero));
else { updateMods(); updateExhaustion(); renderInventory(); }

const savedJournal = localStorage.getItem(STORAGE_JOURNAL);
if (savedJournal) journal = JSON.parse(savedJournal);
renderJournal();
