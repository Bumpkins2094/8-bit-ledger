const STORAGE_HERO = 'eightBitLedger_hero_v2';
const STORAGE_JOURNAL = 'eightBitLedger_journal_v2';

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

const $ = id => document.getElementById(id);

function showMessage(text, isError = false) {
  const status = $('saveStatus');
  if (status) {
    status.textContent = text;
    status.style.color = isError ? '#ef476f' : '#06d6a0';
    setTimeout(() => { status.textContent = ''; }, 3000);
  }
}

// Wait until page is fully ready before attaching buttons
document.addEventListener('DOMContentLoaded', () => {
  // Main Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = $(btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  // DM Forge Sub-tab switching
  document.querySelectorAll('.subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.subtab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = $(btn.dataset.subtab);
      if (target) target.classList.add('active');
    });
  });

  // Dropdown descriptions
  if ($('charClass')) $('charClass').addEventListener('change', updateDropdownInfo);
  if ($('charSpecies')) $('charSpecies').addEventListener('change', updateDropdownInfo);
  if ($('charBg')) {
    $('charBg').addEventListener('change', () => {
      const bg = $('charBg').value;
      if (BG_ORIGIN_FEATS[bg] && $('charOriginFeat')) {
        $('charOriginFeat').value = BG_ORIGIN_FEATS[bg];
      }
      saveHero(false);
    });
  }

  // Stats & Exhaustion
  stats.forEach(s => {
    if ($(s)) $(s).addEventListener('input', () => { updateMods(); saveHero(false); });
  });
  document.querySelectorAll('#exhaustionBoxes input').forEach(cb => {
    cb.addEventListener('change', () => { updateExhaustion(); saveHero(false); });
  });

  // Image uploads
  if ($('npcImageInput')) {
    $('npcImageInput').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      compressImage(file, dataUrl => {
        pendingNpcImg = dataUrl;
        if ($('npcPreview')) {
          $('npcPreview').src = dataUrl;
          $('npcPreview').style.display = 'block';
        }
      });
    });
  }
  if ($('locImageInput')) {
    $('locImageInput').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      compressImage(file, dataUrl => {
        pendingLocImg = dataUrl;
        if ($('locPreview')) {
          $('locPreview').src = dataUrl;
          $('locPreview').style.display = 'block';
        }
      });
    });
  }

  // Save / Download / Load
  if ($('saveSheetBtn')) $('saveSheetBtn').addEventListener('click', () => saveHero(true));
  if ($('downloadBackupBtn')) $('downloadBackupBtn').addEventListener('click', downloadBackup);
  if ($('loadBackupInput')) $('loadBackupInput').addEventListener('change', loadBackupFile);

  // Forge: Items
  if ($('addItemSelfBtn')) {
    $('addItemSelfBtn').addEventListener('click', () => {
      inventory.push(getFormItem());
      renderInventory();
      saveHero(false);
      showMessage('Item added to Hero Sheet!');
    });
  }
  if ($('makeItemCodeBtn')) {
    $('makeItemCodeBtn').addEventListener('click', () => showShareCode('item', getFormItem()));
  }

  // Forge: NPCs
  if ($('addNpcSelfBtn')) {
    $('addNpcSelfBtn').addEventListener('click', () => {
      journal.npcs.push(getFormNpc());
      saveJournal();
      renderJournal();
      showMessage('NPC added to Party Journal!');
      alert('NPC added to Party Journal! Check the Party Journal tab.');
    });
  }
  if ($('makeNpcCodeBtn')) {
    $('makeNpcCodeBtn').addEventListener('click', () => showShareCode('npc', getFormNpc()));
  }

  // Forge: Locations
  if ($('addLocSelfBtn')) {
    $('addLocSelfBtn').addEventListener('click', () => {
      journal.locations.push(getFormLoc());
      saveJournal();
      renderJournal();
      showMessage('Location added to Party Journal!');
      alert('Location added to Party Journal!');
    });
  }
  if ($('makeLocCodeBtn')) {
    $('makeLocCodeBtn').addEventListener('click', () => showShareCode('location', getFormLoc()));
  }

  // Forge: Notes
  if ($('addNoteSelfBtn')) {
    $('addNoteSelfBtn').addEventListener('click', () => {
      journal.notes.push(getFormNote());
      saveJournal();
      renderJournal();
      showMessage('Table Note added to Party Journal!');
      alert('Table Note added to Party Journal!');
    });
  }
  if ($('makeNoteCodeBtn')) {
    $('makeNoteCodeBtn').addEventListener('click', () => showShareCode('note', getFormNote()));
  }

  // Copy button (works on file:// and https://)
  if ($('copyForgeCodeBtn')) {
    $('copyForgeCodeBtn').addEventListener('click', () => {
      const ta = $('generatedForgeCode');
      if (!ta) return;
      ta.select();
      ta.setSelectionRange(0, 99999);
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(ta.value).catch(() => document.execCommand('copy'));
      } else {
        document.execCommand('copy');
      }
      alert('Code copied! Send it to your players.');
    });
  }

  // Export / Import
  if ($('exportCharBtn')) {
    $('exportCharBtn').addEventListener('click', () => {
      $('exportCharOutput').value = encodePayload('character', getHeroData());
    });
  }
  if ($('importBtn')) {
    $('importBtn').addEventListener('click', handleImport);
  }

  // Load saved data safely
  try {
    const savedHero = localStorage.getItem(STORAGE_HERO);
    if (savedHero) loadHeroData(JSON.parse(savedHero));
    else { updateMods(); updateExhaustion(); renderInventory(); }
  } catch (e) {
    updateMods(); updateExhaustion(); renderInventory();
  }

  try {
    const savedJournal = localStorage.getItem(STORAGE_JOURNAL);
    if (savedJournal) journal = JSON.parse(savedJournal);
  } catch (e) {
    journal = { npcs: [], locations: [], notes: [] };
  }
  renderJournal();
});

const stats = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

function updateDropdownInfo() {
  const cls = $('charClass') ? $('charClass').value : '';
  const classBox = $('classInfoBox');
  if (classBox) {
    if (CLASS_DESCRIPTIONS[cls]) {
      classBox.innerHTML = `<strong>${cls}:</strong> ${CLASS_DESCRIPTIONS[cls]}`;
      classBox.style.display = 'block';
    } else classBox.style.display = 'none';
  }
  const sp = $('charSpecies') ? $('charSpecies').value : '';
  const spBox = $('speciesInfoBox');
  if (spBox) {
    if (SPECIES_DESCRIPTIONS[sp]) {
      spBox.innerHTML = `<strong>${sp}:</strong> ${SPECIES_DESCRIPTIONS[sp]}`;
      spBox.style.display = 'block';
    } else spBox.style.display = 'none';
  }
}

function updateMods() {
  stats.forEach(s => {
    if (!$(s) || !$(s + 'Mod')) return;
    const val = parseInt($(s).value, 10) || 10;
    const mod = Math.floor((val - 10) / 2);
    $(s + 'Mod').textContent = (mod >= 0 ? '+' : '') + mod;
  });
}

function updateExhaustion() {
  const checked = document.querySelectorAll('#exhaustionBoxes input:checked').length;
  const penEl = $('exhaustionPenalty');
  if (!penEl) return;
  if (checked === 0) penEl.textContent = 'Penalty: None';
  else if (checked >= 6) penEl.textContent = 'Penalty: DEAD (Exhaustion 6)';
  else penEl.textContent = `Penalty: -${checked * 2} d20 Tests | -${checked * 5} ft Speed`;
}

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

function renderInventory() {
  const list = $('inventoryList');
  if (!list) return;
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
      saveHero(false);
    });
    list.appendChild(li);
  });
}

function renderJournal() {
  const npcList = $('npcJournalList');
  if (npcList) {
    npcList.innerHTML = journal.npcs.length ? '' : '<p class="hint">No NPCs met yet.</p>';
    journal.npcs.forEach((npc, idx) => {
      const div = document.createElement('div');
      div.className = 'journal-card';
      div.innerHTML = `
        <div class="card-header"><strong>${npc.name}</strong><button class="rpg-btn danger">X</button></div>
        <div><span class="badge">${npc.species || 'Unknown'}</span> <span class="badge">${npc.attitude}</span></div>
        <div class="item-meta">${npc.role || ''}</div>
        ${npc.image ? `<img src="${npc.image}" alt="${npc.name}" />` : ''}
        <p>${npc.notes || ''}</p>
      `;
      div.querySelector('button').addEventListener('click', () => {
        journal.npcs.splice(idx, 1); saveJournal(); renderJournal();
      });
      npcList.appendChild(div);
    });
  }

  const locList = $('locationJournalList');
  if (locList) {
    locList.innerHTML = journal.locations.length ? '' : '<p class="hint">No locations discovered yet.</p>';
    journal.locations.forEach((loc, idx) => {
      const div = document.createElement('div');
      div.className = 'journal-card';
      div.innerHTML = `
        <div class="card-header"><strong>${loc.name}</strong><button class="rpg-btn danger">X</button></div>
        <div><span class="badge">${loc.region || 'Unknown Area'}</span></div>
        ${loc.image ? `<img src="${loc.image}" alt="${loc.name}" />` : ''}
        <p>${loc.notes || ''}</p>
      `;
      div.querySelector('button').addEventListener('click', () => {
        journal.locations.splice(idx, 1); saveJournal(); renderJournal();
      });
      locList.appendChild(div);
    });
  }

  const noteList = $('noteJournalList');
  if (noteList) {
    noteList.innerHTML = journal.notes.length ? '' : '<p class="hint">No table notes received yet.</p>';
    journal.notes.forEach((note, idx) => {
      const div = document.createElement('div');
      div.className = 'journal-card';
      div.innerHTML = `
        <div class="card-header"><strong>${note.title}</strong><button class="rpg-btn danger">X</button></div>
        <div><span class="badge">${note.category}</span></div>
        <p>${note.body || ''}</p>
      `;
      div.querySelector('button').addEventListener('click', () => {
        journal.notes.splice(idx, 1); saveJournal(); renderJournal();
      });
      noteList.appendChild(div);
    });
  }
}

function getHeroData() {
  const hero = {
    name: $('charName')?.value || '',
    species: $('charSpecies')?.value || '',
    charClass: $('charClass')?.value || '',
    level: $('charLevel')?.value || 1,
    bg: $('charBg')?.value || '',
    originFeat: $('charOriginFeat')?.value || '',
    inspiration: !!$('charInspiration')?.checked,
    hpCurrent: $('hpCurrent')?.value ?? 12,
    hpMax: $('hpMax')?.value ?? 12,
    ac: $('ac')?.value ?? 14,
    speed: $('speed')?.value ?? 30,
    exhaustion: document.querySelectorAll('#exhaustionBoxes input:checked').length,
    attunement: [
      !!$('attune1')?.checked,
      !!$('attune2')?.checked,
      !!$('attune3')?.checked
    ],
    stats: {},
    inventory
  };
  stats.forEach(s => hero.stats[s] = $(s)?.value ?? 10);
  return hero;
}

function loadHeroData(hero) {
  if (!hero) return;
  if ($('charName')) $('charName').value = hero.name || '';
  if ($('charSpecies')) $('charSpecies').value = hero.species || '';
  if ($('charClass')) $('charClass').value = hero.charClass || '';
  if ($('charLevel')) $('charLevel').value = hero.level || 1;
  if ($('charBg')) $('charBg').value = hero.bg || '';
  if ($('charOriginFeat')) $('charOriginFeat').value = hero.originFeat || '';
  if ($('charInspiration')) $('charInspiration').checked = !!hero.inspiration;
  if ($('hpCurrent')) $('hpCurrent').value = hero.hpCurrent ?? 12;
  if ($('hpMax')) $('hpMax').value = hero.hpMax ?? 12;
  if ($('ac')) $('ac').value = hero.ac ?? 14;
  if ($('speed')) $('speed').value = hero.speed ?? 30;
  document.querySelectorAll('#exhaustionBoxes input').forEach((cb, i) => cb.checked = i < (hero.exhaustion || 0));
  if (hero.attunement) {
    if ($('attune1')) $('attune1').checked = !!hero.attunement[0];
    if ($('attune2')) $('attune2').checked = !!hero.attunement[1];
    if ($('attune3')) $('attune3').checked = !!hero.attunement[2];
  }
  if (hero.stats) stats.forEach(s => { if (hero.stats[s] !== undefined && $(s)) $(s).value = hero.stats[s]; });
  inventory = Array.isArray(hero.inventory) ? hero.inventory : [];
  updateDropdownInfo();
  updateMods();
  updateExhaustion();
  renderInventory();
}

function saveHero(notify = true) {
  try {
    localStorage.setItem(STORAGE_HERO, JSON.stringify(getHeroData()));
    if (notify) showMessage('Saved locally on this browser!');
  } catch (e) {
    if (notify) showMessage('Could not save locally. Use Download Save File instead.', true);
  }
}

function saveJournal() {
  try {
    localStorage.setItem(STORAGE_JOURNAL, JSON.stringify(journal));
  } catch (e) {
    showMessage('Browser storage full—try using a smaller image.', true);
  }
}

// Download & Load JSON backup so you can move between webpages/devices
function downloadBackup() {
  const payload = { hero: getHeroData(), journal };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${(getHeroData().name || 'hero').toLowerCase().replace(/\s+/g, '-')}-8bl.json`;
  a.click();
  URL.revokeObjectURL(url);
  showMessage('Save file downloaded!');
}

function loadBackupFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (data.hero) { loadHeroData(data.hero); saveHero(false); }
      if (data.journal) { journal = data.journal; saveJournal(); renderJournal(); }
      showMessage('Save file loaded!');
    } catch (err) {
      showMessage('Invalid save file.', true);
    }
  };
  reader.readAsText(file);
}

// Share code helpers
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
  const box = $('forgeCodeBox');
  const out = $('generatedForgeCode');
  if (!box || !out) {
    alert('Error: Share code box missing from index.html');
    return;
  }
  out.value = encodePayload(kind, data);
  box.style.display = 'block';
  box.scrollIntoView({ behavior: 'smooth' });
}

function getFormItem() {
  return {
    name: $('itemName')?.value.trim() || 'Unnamed Item',
    type: $('itemType')?.value || 'Gear',
    mastery: $('itemMastery')?.value || 'None',
    stat: $('itemStat')?.value.trim() || '',
    desc: $('itemDesc')?.value.trim() || ''
  };
}
function getFormNpc() {
  return {
    name: $('npcName')?.value.trim() || 'Unnamed NPC',
    species: $('npcSpecies')?.value.trim() || '',
    role: $('npcRole')?.value.trim() || '',
    attitude: $('npcAttitude')?.value || 'Neutral',
    notes: $('npcNotes')?.value.trim() || '',
    image: pendingNpcImg
  };
}
function getFormLoc() {
  return {
    name: $('locName')?.value.trim() || 'Unnamed Location',
    region: $('locRegion')?.value.trim() || '',
    notes: $('locNotes')?.value.trim() || '',
    image: pendingLocImg
  };
}
function getFormNote() {
  return {
    title: $('noteTitle')?.value.trim() || 'Untitled Note',
    category: $('noteCategory')?.value || 'Quest Clue',
    body: $('noteBody')?.value.trim() || ''
  };
}

function handleImport() {
  const status = $('importStatus');
  try {
    const payload = decodePayload($('importInput').value);
    if (payload.kind === 'item') {
      inventory.push(payload.data); renderInventory(); saveHero(false);
      status.textContent = `Imported item: ${payload.data.name}!`;
    } else if (payload.kind === 'npc') {
      journal.npcs.push(payload.data); saveJournal(); renderJournal();
      status.textContent = `Imported NPC: ${payload.data.name}!`;
    } else if (payload.kind === 'location') {
      journal.locations.push(payload.data); saveJournal(); renderJournal();
      status.textContent = `Imported Location: ${payload.data.name}!`;
    } else if (payload.kind === 'note') {
      journal.notes.push(payload.data); saveJournal(); renderJournal();
      status.textContent = `Imported Table Note: ${payload.data.title}!`;
    } else if (payload.kind === 'character') {
      loadHeroData(payload.data); saveHero(false);
      status.textContent = `Imported hero: ${payload.data.name || 'Unnamed'}!`;
    } else {
      throw new Error('Unknown code type.');
    }
    $('importInput').value = '';
  } catch (err) {
    status.textContent = 'Invalid code. Make sure you copied the whole 8BL:... text.';
  }
}
