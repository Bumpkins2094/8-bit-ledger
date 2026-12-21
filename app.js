const STORAGE_HERO = 'eightBitLedger_hero_v6';
const STORAGE_JOURNAL = 'eightBitLedger_journal_v6';

const CLASS_DESCRIPTIONS = {
  Barbarian: 'A fierce warrior powered by Rage. Soaks up damage and hits hard in melee.',
  Bard: 'A musical magician who inspires allies, casts versatile spells, and shines socially.',
  Cleric: 'A divine spellcaster who heals allies, protects the party, and channels deity power.',
  Druid: 'A guardian of nature who casts elemental spells and shapeshifts into animals.',
  Fighter: 'A master of weapons and armor. Simple to learn and great at steady damage.',
  Monk: 'A speedy martial artist who fights unarmed and dodges attacks effortlessly.',
  Paladin: 'A holy knight combining heavy armor, healing, and Divine Smite.',
  Ranger: 'A wilderness hunter mixing archery or dual-wielding with nature magic.',
  Rogue: 'A sneaky specialist dealing huge Sneak Attack damage and picking locks.',
  Sorcerer: 'A spellcaster born with innate magic who bends spells with Metamagic.',
  Warlock: 'A mage with a mysterious pact for rechargeable spells and invocations.',
  Wizard: 'A scholarly master of arcane spells with the largest spellbook.'
};

const HIT_DICE_SIDES = {
  Barbarian: 12, Fighter: 10, Paladin: 10, Ranger: 10,
  Bard: 8, Cleric: 8, Druid: 8, Monk: 8, Rogue: 8, Warlock: 8,
  Sorcerer: 6, Wizard: 6
};

const HIT_DICE_AVG = {
  Barbarian: 7, Fighter: 6, Paladin: 6, Ranger: 6,
  Bard: 5, Cleric: 5, Druid: 5, Monk: 5, Rogue: 5, Warlock: 5,
  Sorcerer: 4, Wizard: 4
};

const FULL_CASTERS = ['Bard', 'Cleric', 'Druid', 'Sorcerer', 'Wizard'];
const HALF_CASTERS = ['Paladin', 'Ranger'];
const PACT_CASTERS = ['Warlock'];

const SPECIES_DESCRIPTIONS = {
  Aasimar: 'Touched by celestial magic; can reveal glowing wings or radiant power.',
  Dragonborn: 'Draconic ancestry granting energy resistance and a breath weapon.',
  Dwarf: 'Tough underground folk with poison resistance and Darkvision.',
  Elf: 'Graceful and perceptive with keen senses, trance rest, and innate magic.',
  Gnome: 'Inventive and quick-witted with resistance to mental magic.',
  Goliath: 'Tall giant-kin with supernatural toughness and strength.',
  Halfling: 'Small and famously lucky—can reroll natural 1s!',
  Human: 'Adaptable; starts with Heroic Inspiration and an extra Origin Feat.',
  Orc: 'Determined and resilient; can dash toward danger and bounce back from 0 HP.',
  Tiefling: 'Fiendish legacy granting innate spells and elemental resistance.'
};

const SPECIES_FEATURES = {
  Aasimar: ['Celestial Resistance (Necrotic & Radiant)', 'Darkvision (60 ft)', 'Healing Hands (d4s = Prof Bonus)', 'Light Bearer Cantrip', 'Celestial Revelation (Lvl 3+)'],
  Dragonborn: ['Draconic Ancestry & Energy Resistance', 'Breath Weapon (Cone/Line)', 'Darkvision (60 ft)', 'Draconic Flight (Lvl 5+)'],
  Dwarf: ['Darkvision (120 ft)', 'Dwarven Resilience (Poison Resist)', 'Dwarven Toughness (+1 Max HP/Lvl)', 'Stonecunning (Tremorsense)'],
  Elf: ['Darkvision (60 ft)', 'Elven Lineage Magic', 'Fey Ancestry (Adv vs Charm)', 'Keen Senses', 'Trance (4-hr Long Rest)'],
  Gnome: ['Darkvision (60 ft)', 'Gnomish Cunning (Adv on INT/WIS/CHA saves)', 'Gnomish Lineage Magic'],
  Goliath: ['Giant Ancestry Boon', 'Large Form (Lvl 5+)', 'Powerful Build (Carry/Grapple)'],
  Halfling: ['Brave (Adv vs Frightened)', 'Halfling Nimbleness', 'Luck (Reroll natural 1s)', 'Naturally Stealthy'],
  Human: ['Resourceful (Heroic Inspiration after Long Rest)', 'Skillful (+1 Skill)', 'Versatile (+1 Origin Feat)'],
  Orc: ['Adrenaline Rush (Bonus Action Dash + Temp HP)', 'Darkvision (120 ft)', 'Relentless Endurance (Drop to 1 HP instead of 0)'],
  Tiefling: ['Darkvision (60 ft)', 'Fiendish Legacy (Resistance & Spells)', 'Otherworldly Presence (Thaumaturgy)']
};

const CLASS_STARTER_FEATURES = {
  Barbarian: ['Rage (Bonus Action damage bonus & physical resistance)', 'Unarmored Defense'],
  Bard: ['Bardic Inspiration (Bonus Action die)', 'Spellcasting'],
  Cleric: ['Spellcasting', 'Divine Order (Protector or Thaumaturge)'],
  Druid: ['Druidic', 'Primal Order', 'Spellcasting'],
  Fighter: ['Fighting Style', 'Second Wind', 'Weapon Mastery'],
  Monk: ['Martial Arts', 'Unarmored Defense'],
  Paladin: ['Lay on Hands', 'Spellcasting'],
  Ranger: ['Favored Enemy', 'Spellcasting', 'Weapon Mastery'],
  Rogue: ['Expertise', 'Sneak Attack', 'Thieves\' Cantrip', 'Weapon Mastery'],
  Sorcerer: ['Innately Sorcerous', 'Spellcasting'],
  Warlock: ['Pact Magic', 'Eldritch Invocations'],
  Wizard: ['Ritual Adept', 'Spellcasting']
};

const FEATURE_DESCRIPTIONS = {
  'Celestial Resistance': 'Resistance to Necrotic and Radiant damage so radiant/undead attacks hurt half as much.',
  'Darkvision (60 ft)': 'See in dim light within 60 ft as if it were bright light, and in darkness as dim light.',
  'Darkvision (120 ft)': 'Extended low-light vision up to 120 ft in dim light and darkness.',
  'Healing Hands': 'Touch a creature to heal dice equal to your Proficiency Bonus (1/Long Rest).',
  'Light Bearer Cantrip': 'Cast the Light cantrip at will to brighten an object or torch.',
  'Celestial Revelation': 'At Level 3+, manifest radiant wings, inner radiance, or necrotic shroud once per Long Rest.',
  'Draconic Ancestry': 'Chooses your dragon damage type and fuels your Breath Weapon and resistance.',
  'Breath Weapon': 'Exhale destructive energy in a cone or line (DEX/CON save for half damage).',
  'Draconic Flight': 'Sprout spectral dragon wings for brief bursts of flight.',
  'Dwarven Resilience': 'Resistance to Poison damage and advantage on saves against being poisoned.',
  'Dwarven Toughness': 'Your HP maximum increases by 1 and rises by 1 every time you gain a level.',
  'Stonecunning': 'Gain Tremorsense out to 60 ft while touching stone surfaces.',
  'Elven Lineage Magic': 'Grants a starting cantrip and unlocks extra spells as you level up.',
  'Fey Ancestry': 'Advantage on saving throws to avoid or end the Charmed condition.',
  'Keen Senses': 'Proficiency in Insight, Perception, or Survival.',
  'Trance': 'Finish a Long Rest in 4 hours of meditative trance instead of sleeping.',
  'Gnomish Cunning': 'Advantage on Intelligence, Wisdom, and Charisma saving throws.',
  'Gnomish Lineage Magic': 'Grants innate arcane cantrips and leveled spells.',
  'Giant Ancestry Boon': 'Pick a giant-themed power (such as knock-prone strikes, frost chill, or fire bursts).',
  'Large Form': 'Grow to Large size for 10 minutes, boosting grappling and reach.',
  'Powerful Build': 'Count as one size larger when determining carrying capacity and grappling.',
  'Brave': 'Advantage on saving throws to avoid or end the Frightened condition.',
  'Halfling Nimbleness': 'Move through the space of any creature at least one size larger than you.',
  'Luck': 'Reroll a d20 test when you roll a 1 on the die.',
  'Naturally Stealthy': 'Hide even when only obscured by a creature at least one size larger.',
  'Resourceful': 'Gain Heroic Inspiration whenever you finish a Long Rest.',
  'Skillful': 'Gain proficiency in one additional skill of your choice.',
  'Versatile': 'Gain one additional Origin Feat at character creation.',
  'Adrenaline Rush': 'Take the Dash action as a Bonus Action and gain Temporary HP equal to your Proficiency Bonus.',
  'Relentless Endurance': 'When reduced to 0 HP without dying outright, drop to 1 HP instead (1/Long Rest).',
  'Fiendish Legacy': 'Grants fiendish resistance and innate spellcasting.',
  'Otherworldly Presence': 'Know Thaumaturgy and channel eerie infernal presence.',
  'Rage': 'Bonus Action: gain bonus melee damage, Advantage on STR checks/saves, and resistance to Bludgeoning, Piercing, and Slashing damage.',
  'Unarmored Defense': 'While wearing no armor, your AC equals 10 + DEX mod + CON mod (or WIS mod for Monk).',
  'Bardic Inspiration': 'Bonus Action: give an ally a bonus die to add to a d20 test.',
  'Spellcasting': 'Prepare and cast spells using your class spell slots and spellcasting ability.',
  'Divine Order': 'Choose Protector (heavy armor & martial weapons) or Thaumaturge (extra cantrip & Arcana/Religion).',
  'Druidic': 'Know the secret language of druids and always have Speak with Animals/nature themes ready.',
  'Primal Order': 'Choose Magician (extra cantrip & Nature/Arcana) or Warden (medium armor & martial weapons).',
  'Fighting Style': 'Pick a specialized combat bonus (like Defense +1 AC or Dueling +2 damage).',
  'Second Wind': 'Bonus Action: regain HP equal to 1d10 + Fighter level.',
  'Weapon Mastery': 'Use special mastery properties (Cleave, Graze, Nick, Push, Sap, Slow, Topple, Vex) on qualifying weapons.',
  'Martial Arts': 'Use DEX for Unarmored Strikes and unarmed/monk weapon bonus action attacks.',
  'Lay on Hands': 'Draw from a healing pool to restore HP or cure conditions.',
  'Favored Enemy': 'Always have Hunter\'s Mark prepared with free casts.',
  'Expertise': 'Double your Proficiency Bonus on two chosen skill or tool proficiencies.',
  'Sneak Attack': 'Deal extra Sneak Attack damage once per turn when you have Advantage or an ally adjacent to the target.',
  'Thieves\' Cantrip': 'Understand secret codes, cant messages, and hidden rogue glyphs.',
  'Innately Sorcerous': 'Cast innate sorcerer cantrips and bend spells with Sorcery Points.',
  'Pact Magic': 'Cast spells that recharge quickly on rests and customize with Invocations.',
  'Eldritch Invocations': 'Modular warlock upgrades for senses, mobility, cantrips, or extra attacks.',
  'Ritual Adept': 'Cast ritual spells from your spellbook without spending a spell slot.',
  'Extra Attack': 'Attack twice—instead of once—whenever you take the Attack action on your turn.',
  'Ability Score Improvement': 'Increase one ability score by 2, two scores by 1 (max 20), or take a General Feat.',
  'Epic Boon Feat': 'High-level 2024 capstone feat granting major survivability, mobility, or spell perks.'
};

const SUBCLASSES_2024 = {
  Barbarian: { 'Path of the Berserker': 'Frenzy (extra damage while Reckless)', 'Path of the Wild Heart': 'Animal Speaker & Rage aspect powers', 'Path of the World Tree': 'Vitality of the Tree temp HP', 'Path of the Zealot': 'Divine Fury radiant/necrotic strikes' },
  Bard: { 'College of Dance': 'Dazzling Footwork unarmored AC & Agile Strikes', 'College of Glamour': 'Beguiling Magic & Mantle of Inspiration', 'College of Lore': 'Bonus Proficiencies & Cutting Words', 'College of Valor': 'Combat Inspiration & Martial training' },
  Cleric: { 'Life Domain': 'Disciple of Life boosted healing', 'Light Domain': 'Warding Flare disadvantage on attackers', 'Trickery Domain': 'Invoke Duplicity illusory double', 'War Domain': 'War Priest bonus action attacks' },
  Druid: { 'Circle of the Land': 'Land\'s Aid & bonus terrain spells', 'Circle of the Moon': 'Circle Forms stronger Wild Shape', 'Circle of the Sea': 'Wrath of the Sea stormy aura', 'Circle of the Stars': 'Star Map & Starry Form' },
  Fighter: { 'Battle Master': 'Combat Superiority maneuvers & d8 dice', 'Champion': 'Improved Critical (19-20) & Remarkable Athlete', 'Eldritch Knight': 'Weapon Bond & Wizard Spellcasting', 'Psi Warrior': 'Psionic Energy dice powers' },
  Monk: { 'Warrior of Mercy': 'Hand of Healing & Hand of Harm', 'Warrior of Shadow': 'Shadow Arts & Darkness', 'Warrior of the Elements': 'Elemental Attunement reach strikes', 'Warrior of the Open Hand': 'Open Hand Technique push/topple' },
  Paladin: { 'Oath of Devotion': 'Sacred Weapon bonus to attack rolls', 'Oath of Glory': 'Peerless Athlete & Inspiring Smite', 'Oath of the Ancients': 'Nature\'s Wrath restraining vines', 'Oath of Vengeance': 'Vow of Enmity advantage on attacks' },
  Ranger: { 'Beast Master': 'Primal Companion animal ally', 'Fey Wanderer': 'Dreadful Strikes psychic damage', 'Gloom Stalker': 'Dread Ambusher initiative & burst', 'Hunter': 'Hunter\'s Prey (Colossus Slayer)' },
  Rogue: { 'Arcane Trickster': 'Mage Hand Legerdemain & Wizard Spells', 'Assassin': 'Assassinate advantage & bonus damage', 'Soulknife': 'Psionic Power & Psychic Blades', 'Thief': 'Fast Hands & Second-Story Work' },
  Sorcerer: { 'Aberrant Sorcery': 'Telepathic Speech & Psionic Spells', 'Clockwork Sorcery': 'Restore Balance negate advantage', 'Draconic Sorcery': 'Draconic Resilience AC & bonus HP', 'Wild Magic Sorcery': 'Wild Magic Surge & Tides of Chaos' },
  Warlock: { 'Archfey Patron': 'Steps of the Fey teleportation', 'Celestial Patron': 'Healing Light bonus action heal', 'Fiend Patron': 'Dark One\'s Blessing temp HP', 'Great Old One Patron': 'Awakened Mind telepathy' },
  Wizard: { 'Abjurer': 'Arcane Ward damage-absorbing shield', 'Diviner': 'Portent pre-rolled d20 dice', 'Evoker': 'Sculpt Spells protect allies', 'Illusionist': 'Improved Illusions' }
};

const BG_ORIGIN_FEATS = {
  Acolyte: 'Magic Initiate (Cleric)', Artisan: 'Crafter', Charlatan: 'Skilled',
  Criminal: 'Alert', Entertainer: 'Musician', Farmer: 'Tough', Guard: 'Alert',
  Guide: 'Magic Initiate (Druid)', Hermit: 'Healer', Merchant: 'Lucky',
  Noble: 'Skilled', Sage: 'Magic Initiate (Wizard)', Sailor: 'Tavern Brawler',
  Scribe: 'Skilled', Soldier: 'Savage Attacker', Wayfarer: 'Lucky'
};

const SPELL_PRESETS = {
  'Fire Bolt': { level: 0, dice: '1d10', desc: 'Hurl a mote of fire at a target within 120 ft.' },
  'Sacred Flame': { level: 0, dice: '1d8', desc: 'Radiance descends on a creature (DEX save).' },
  'Eldritch Blast': { level: 0, dice: '1d10', desc: 'A crackling beam of force streaks toward a target.' },
  'Magic Missile': { level: 1, dice: '3d4+3', desc: '3 glowing darts hit automatically for Force damage.' },
  'Cure Wounds': { level: 1, dice: '2d8', desc: 'Touch a creature to restore HP (+ spell mod).' },
  'Shield': { level: 1, dice: '', desc: 'Reaction: +5 AC until your next turn.' },
  'Healing Word': { level: 1, dice: '2d4', desc: 'Bonus Action: Heal a creature within 60 ft (+ mod).' },
  'Misty Step': { level: 2, dice: '', desc: 'Bonus Action: Teleport up to 30 ft to a spot you see.' },
  'Fireball': { level: 3, dice: '8d6', desc: 'Huge fiery explosion (20 ft sphere, DEX save).' }
};

let inventory = [];
let features = [];
let classLevels = {};
let subclasses = {};
let locks = { name: false, species: false, charClass: false, bg: false };
let creatorOverrideOpen = false;
let spells = [];
let spellSlots = {};
let levelUpPending = false;
let levelUpNote = '';
let journal = { npcs: [], locations: [], notes: [] };
let pendingNpcImg = '';
let pendingLocImg = '';

const $ = id => document.getElementById(id);
const stats = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

function getMod(stat) {
  const val = parseInt($(stat)?.value, 10) || 10;
  return Math.floor((val - 10) / 2);
}

function getProfBonus() {
  const lvl = parseInt($('charLevel')?.value, 10) || 1;
  return Math.ceil(lvl / 4) + 1;
}

function showMessage(text, isError = false) {
  const status = $('saveStatus');
  if (status) {
    status.textContent = text;
    status.style.color = isError ? '#ef476f' : '#06d6a0';
    setTimeout(() => { status.textContent = ''; }, 3500);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.collapse-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.collapsible');
      if (!box) return;
      box.classList.toggle('collapsed');
      btn.textContent = box.classList.contains('collapsed') ? '[+]' : '[-]';
    });
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      $(btn.dataset.tab)?.classList.add('active');
    });
  });

  document.querySelectorAll('.subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.subtab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      $(btn.dataset.subtab)?.classList.add('active');
    });
  });

  // Creator Field Locking + Auto-Features
  $('charName')?.addEventListener('change', () => {
    if ($('charName').value.trim()) locks.name = true;
    syncCreatorState(); saveHero(false);
  });
  $('unlockNameBtn')?.addEventListener('click', () => { locks.name = false; creatorOverrideOpen = true; syncCreatorState(); });

  $('charSpecies')?.addEventListener('change', () => {
    const sp = $('charSpecies').value;
    if (sp) {
      locks.species = true;
      features = features.filter(f => !f.startsWith('[Species:'));
      (SPECIES_FEATURES[sp] || []).forEach(trait => features.push(`[Species: ${sp}] ${trait}`));
      renderFeatures();
    }
    syncCreatorState(); saveHero(false);
  });
  $('unlockSpeciesBtn')?.addEventListener('click', () => { locks.species = false; creatorOverrideOpen = true; syncCreatorState(); });

  $('charClass')?.addEventListener('change', () => {
    const cls = $('charClass').value;
    if (cls) {
      locks.charClass = true;
      features = features.filter(f => !f.startsWith('[Class:'));
      (CLASS_STARTER_FEATURES[cls] || []).forEach(trait => features.push(`[Class: ${cls}] ${trait}`));
      applyLevel1Spellcasting(cls);
      renderFeatures();
      renderSpellSlots();
    }
    syncCreatorState(); saveHero(false);
  });
  $('unlockClassBtn')?.addEventListener('click', () => { locks.charClass = false; creatorOverrideOpen = true; syncCreatorState(); });

  $('charBg')?.addEventListener('change', () => {
    const bg = $('charBg').value;
    if (bg) {
      locks.bg = true;
      if (BG_ORIGIN_FEATS[bg] && $('charOriginFeat')) $('charOriginFeat').value = BG_ORIGIN_FEATS[bg];
      features = features.filter(f => !f.startsWith('[Background:'));
      features.push(`[Background: ${bg}] Origin Feat: ${BG_ORIGIN_FEATS[bg] || 'Custom'}`);
      renderFeatures();
    }
    syncCreatorState(); saveHero(false);
  });
  $('unlockBgBtn')?.addEventListener('click', () => { locks.bg = false; creatorOverrideOpen = true; syncCreatorState(); });

  $('reopenCreatorBtn')?.addEventListener('click', () => {
    creatorOverrideOpen = true;
    syncCreatorState();
  });

  $('charLevel')?.addEventListener('input', () => { updateMods(); updateProfileSummary(); saveHero(false); });
  stats.forEach(s => $(s)?.addEventListener('input', () => { updateMods(); saveHero(false); }));
  document.querySelectorAll('#exhaustionBoxes input').forEach(cb => {
    cb.addEventListener('change', () => { updateExhaustion(); saveHero(false); });
  });

  // Rest Buttons
  $('shortRestBtn')?.addEventListener('click', () => performShortRest($('shortRestBtn')));
  $('sheetLongRestBtn')?.addEventListener('click', () => performLongRest($('sheetLongRestBtn')));
  $('longRestBtn')?.addEventListener('click', () => performLongRest($('longRestBtn')));

  // New Character Reset
  $('newCharacterBtn')?.addEventListener('click', resetNewCharacter);

  // Spell Presets
  $('spellPreset')?.addEventListener('change', () => {
    const name = $('spellPreset').value;
    if (SPELL_PRESETS[name]) {
      $('spellName').value = name;
      $('spellLevel').value = SPELL_PRESETS[name].level;
      $('spellDice').value = SPELL_PRESETS[name].dice;
      $('spellDesc').value = SPELL_PRESETS[name].desc;
    }
  });
  $('addSpellBtn')?.addEventListener('click', () => {
    const name = $('spellName').value.trim();
    if (!name) return;
    spells.push({ name, level: parseInt($('spellLevel').value, 10) || 0, dice: $('spellDice').value.trim(), desc: $('spellDesc').value.trim() });
    $('spellName').value = ''; $('spellDice').value = ''; $('spellDesc').value = '';
    renderSpells(); saveHero(false);
  });

  // Level Up & Modals
  $('openLevelUpBtn')?.addEventListener('click', openLevelUpFlow);
  $('closeLevelUpModal')?.addEventListener('click', () => $('levelUpModal').style.display = 'none');
  $('closeItemModal')?.addEventListener('click', () => $('itemModal').style.display = 'none');

  // Images
  $('npcImageInput')?.addEventListener('change', e => handleImg(e, 'npcPreview', url => pendingNpcImg = url));
  $('locImageInput')?.addEventListener('change', e => handleImg(e, 'locPreview', url => pendingLocImg = url));

  // Save / Backup
  $('saveSheetBtn')?.addEventListener('click', () => saveHero(true));
  $('downloadBackupBtn')?.addEventListener('click', downloadBackup);
  $('loadBackupInput')?.addEventListener('change', loadBackupFile);

  // Forge Buttons
  $('addItemSelfBtn')?.addEventListener('click', () => { inventory.push(getFormItem()); renderInventory(); saveHero(false); showMessage('Item added to Hero Sheet!'); });
  $('makeItemCodeBtn')?.addEventListener('click', () => showShareCode('item', getFormItem()));
  $('grantLevelSelfBtn')?.addEventListener('click', () => { triggerLevelUp($('levelUpNote')?.value.trim() || 'Milestone reached!'); showMessage('Level-Up Notification activated!'); });
  $('makeLevelCodeBtn')?.addEventListener('click', () => showShareCode('levelup', { note: $('levelUpNote')?.value.trim() || 'You gained a level!' }));
  $('addNpcSelfBtn')?.addEventListener('click', () => { journal.npcs.push(getFormNpc()); saveJournal(); renderJournal(); showMessage('NPC added to Party Journal!'); });
  $('makeNpcCodeBtn')?.addEventListener('click', () => showShareCode('npc', getFormNpc()));
  $('addLocSelfBtn')?.addEventListener('click', () => { journal.locations.push(getFormLoc()); saveJournal(); renderJournal(); showMessage('Location added to Party Journal!'); });
  $('makeLocCodeBtn')?.addEventListener('click', () => showShareCode('location', getFormLoc()));
  $('addNoteSelfBtn')?.addEventListener('click', () => { journal.notes.push(getFormNote()); saveJournal(); renderJournal(); showMessage('Note added to Party Journal!'); });
  $('makeNoteCodeBtn')?.addEventListener('click', () => showShareCode('note', getFormNote()));

  $('copyForgeCodeBtn')?.addEventListener('click', () => {
    const ta = $('generatedForgeCode');
    ta.select(); ta.setSelectionRange(0, 99999);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(ta.value).catch(() => document.execCommand('copy'));
    else document.execCommand('copy');
    alert('Code copied! Send it to your players.');
  });

  $('exportCharBtn')?.addEventListener('click', () => { $('exportCharOutput').value = encodePayload('character', getHeroData()); });
  $('importBtn')?.addEventListener('click', handleImport);

  // Initial Load
  try {
    const savedHero = localStorage.getItem(STORAGE_HERO);
    if (savedHero) loadHeroData(JSON.parse(savedHero));
    else { syncCreatorState(); updateMods(); updateExhaustion(); renderInventory(); renderFeatures(); renderSpellSlots(); renderSpells(); }
  } catch (e) { updateMods(); updateExhaustion(); renderInventory(); }

  try {
    const savedJournal = localStorage.getItem(STORAGE_JOURNAL);
    if (savedJournal) journal = JSON.parse(savedJournal);
  } catch (e) { journal = { npcs: [], locations: [], notes: [] }; }
  renderJournal();
});

function applyLevel1Spellcasting(cls) {
  if (FULL_CASTERS.includes(cls)) {
    spellSlots['1'] = { max: Math.max(spellSlots['1']?.max || 0, 2), used: 0 };
  } else if (PACT_CASTERS.includes(cls)) {
    spellSlots['1'] = { max: Math.max(spellSlots['1']?.max || 0, 1), used: 0 };
  } else if (HALF_CASTERS.includes(cls)) {
    // 2024 Paladin & Ranger get Spellcasting at Level 1 (slots unlock/scale as class levels rise)
    if (!spellSlots['1']) spellSlots['1'] = { max: 0, used: 0 };
  }
}

function syncCreatorState() {
  const nameVal = $('charName')?.value.trim() || '';
  const speciesVal = $('charSpecies')?.value || '';
  const classVal = $('charClass')?.value || '';
  const bgVal = $('charBg')?.value || '';

  if ($('charName')) { $('charName').disabled = locks.name && !!nameVal; if ($('unlockNameBtn')) $('unlockNameBtn').style.display = $('charName').disabled ? 'inline-block' : 'none'; }
  if ($('charSpecies')) { $('charSpecies').disabled = locks.species && !!speciesVal; if ($('unlockSpeciesBtn')) $('unlockSpeciesBtn').style.display = $('charSpecies').disabled ? 'inline-block' : 'none'; }
  if ($('charClass')) { $('charClass').disabled = locks.charClass && !!classVal; if ($('unlockClassBtn')) $('unlockClassBtn').style.display = $('charClass').disabled ? 'inline-block' : 'none'; }
  if ($('charBg')) { $('charBg').disabled = locks.bg && !!bgVal; if ($('unlockBgBtn')) $('unlockBgBtn').style.display = $('charBg').disabled ? 'inline-block' : 'none'; }

  const isComplete = !!(nameVal && speciesVal && classVal && bgVal);
  if (isComplete && !creatorOverrideOpen) {
    if ($('creatorBox')) $('creatorBox').style.display = 'none';
    if ($('profileSummaryBox')) $('profileSummaryBox').style.display = 'block';
  } else {
    if ($('creatorBox')) $('creatorBox').style.display = 'block';
    if ($('profileSummaryBox')) $('profileSummaryBox').style.display = isComplete ? 'block' : 'none';
  }

  updateDropdownInfo();
  updateProfileSummary();
}

function updateProfileSummary() {
  const name = $('charName')?.value.trim() || 'Unnamed Hero';
  const sp = $('charSpecies')?.value || 'No Species';
  const cls = $('charClass')?.value || 'No Class';
  const bg = $('charBg')?.value || 'No Background';
  const lvl = $('charLevel')?.value || 1;
  const feat = $('charOriginFeat')?.value.trim();

  if ($('profileTitle')) $('profileTitle').textContent = `[ ${name.toUpperCase()} — LVL ${lvl} ]`;
  if ($('profileSubtitle')) $('profileSubtitle').textContent = `${sp} • ${cls} • ${bg}${feat ? ` • Origin Feat: ${feat}` : ''}`;
  renderClassSummary();
}

function resetNewCharacter() {
  const ok = confirm('Are you sure you want to start a NEW character? This will reset your character creator, features, spells, and party journal to blank.');
  if (!ok) return;

  locks = { name: false, species: false, charClass: false, bg: false };
  creatorOverrideOpen = false;
  inventory = []; features = []; classLevels = {}; subclasses = {};
  spells = []; spellSlots = {}; levelUpPending = false; levelUpNote = '';
  journal = { npcs: [], locations: [], notes: [] };

  if ($('charName')) $('charName').value = '';
  if ($('charSpecies')) $('charSpecies').value = '';
  if ($('charClass')) $('charClass').value = '';
  if ($('charLevel')) $('charLevel').value = 1;
  if ($('charBg')) $('charBg').value = '';
  if ($('charOriginFeat')) $('charOriginFeat').value = '';
  if ($('charInspiration')) $('charInspiration').checked = false;
  if ($('hpCurrent')) $('hpCurrent').value = 12;
  if ($('hpMax')) $('hpMax').value = 12;
  if ($('ac')) $('ac').value = 14;
  if ($('speed')) $('speed').value = 30;
  document.querySelectorAll('#exhaustionBoxes input').forEach(cb => cb.checked = false);
  if ($('attune1')) $('attune1').checked = false;
  if ($('attune2')) $('attune2').checked = false;
  if ($('attune3')) $('attune3').checked = false;
  if ($('str')) $('str').value = 10;
  if ($('dex')) $('dex').value = 10;
  if ($('con')) $('con').value = 10;
  if ($('int')) $('int').value = 10;
  if ($('wis')) $('wis').value = 10;
  if ($('cha')) $('cha').value = 10;
  if ($('levelUpBanner')) $('levelUpBanner').style.display = 'none';

  localStorage.removeItem(STORAGE_HERO);
  localStorage.removeItem(STORAGE_JOURNAL);

  syncCreatorState(); updateMods(); updateExhaustion();
  renderFeatures(); renderInventory(); renderSpellSlots(); renderSpells(); renderJournal();
  showMessage('Started fresh! Character & journal reset.');
}

// ==================== REST LOGIC & VISUALS ====================
function triggerRestVisual(btn, type, toastText) {
  if (btn) { btn.classList.remove('rest-pressed'); void btn.offsetWidth; btn.classList.add('rest-pressed'); setTimeout(() => btn.classList.remove('rest-pressed'), 400); }
  const vitalsBox = $('hpCurrent')?.closest('.rpg-box');
  if (vitalsBox) {
    const flashClass = type === 'long' ? 'vitals-flash-long' : 'vitals-flash-short';
    vitalsBox.classList.remove('vitals-flash-short', 'vitals-flash-long'); void vitalsBox.offsetWidth; vitalsBox.classList.add(flashClass);
    setTimeout(() => vitalsBox.classList.remove(flashClass), 1150);
  }
  let toast = $('restToast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'restToast'; toast.className = 'rest-toast'; document.body.appendChild(toast); }
  toast.textContent = toastText; toast.className = `rest-toast ${type} show`;
  clearTimeout(toast._hideTimer); toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function performShortRest(btn) {
  const cls = $('charClass')?.value || 'Fighter';
  const sides = HIT_DICE_SIDES[cls] || 8;
  const roll = Math.floor(Math.random() * sides) + 1;
  const heal = Math.max(1, roll + getMod('con'));
  const cur = parseInt($('hpCurrent').value, 10) || 0;
  const max = parseInt($('hpMax').value, 10) || 12;
  $('hpCurrent').value = Math.min(max, cur + heal);
  let extra = '';
  if (cls === 'Warlock' || classLevels.Warlock) { Object.keys(spellSlots).forEach(k => spellSlots[k].used = 0); renderSpellSlots(); extra = ' Warlock spell slots restored!'; }
  saveHero(false); triggerRestVisual(btn, 'short', `SHORT REST: +${heal} HP`);
  showMessage(`Short Rest: Rolled 1d${sides} (${roll}) + CON = +${heal} HP!${extra}`);
}

function performLongRest(btn) {
  Object.keys(spellSlots).forEach(k => spellSlots[k].used = 0);
  if ($('hpCurrent') && $('hpMax')) $('hpCurrent').value = $('hpMax').value;
  const checkedBoxes = Array.from(document.querySelectorAll('#exhaustionBoxes input:checked'));
  if (checkedBoxes.length > 0) { checkedBoxes[checkedBoxes.length - 1].checked = false; updateExhaustion(); }
  renderSpellSlots(); saveHero(false); triggerRestVisual(btn, 'long', 'LONG REST: FULL HP & SLOTS');
  showMessage('Long Rest complete! Full HP, all Spell Slots restored, -1 Exhaustion.');
}

// ==================== LEVEL UP FLOWCHART & SUBCLASS ====================
function triggerLevelUp(note) { levelUpPending = true; levelUpNote = note || ''; if ($('levelUpBanner')) $('levelUpBanner').style.display = 'block'; saveHero(false); }
function getLevelPerks(cls, newClassLvl) {
  const perks = [];
  if (newClassLvl === 1) perks.push(`Multiclass Proficiencies & Base ${cls} Features`);
  if (newClassLvl === 2) perks.push(`${cls} Level 2 Core Feature`);
  if (newClassLvl === 3) perks.push(`★ ${cls} Subclass Unlocked! (D&D 2024)`);
  if ([4, 8, 12, 16].includes(newClassLvl)) perks.push(`★ Ability Score Improvement or Feat`);
  if (newClassLvl === 5 && ['Barbarian', 'Fighter', 'Monk', 'Paladin', 'Ranger'].includes(cls)) perks.push(`★ Extra Attack (Attack twice per action!)`);
  if (newClassLvl === 19) perks.push(`★ Epic Boon Feat`);
  if (perks.length === 0) perks.push(`${cls} Level ${newClassLvl} Class Progression`);
  return perks;
}
function updateSlotsForClassLevel(cls, newClassLvl) {
  if (FULL_CASTERS.includes(cls)) {
    const slotLvl = Math.min(9, Math.ceil(newClassLvl / 2)); const key = String(slotLvl);
    if (!spellSlots[key]) spellSlots[key] = { max: 0, used: 0 };
    spellSlots[key].max = Math.min(4, spellSlots[key].max + 1);
    if (slotLvl === 1 && newClassLvl === 1) spellSlots['1'].max = Math.max(2, spellSlots['1'].max);
  } else if (HALF_CASTERS.includes(cls)) {
    const slotLvl = Math.min(5, Math.ceil(newClassLvl / 4)); const key = String(slotLvl);
    if (!spellSlots[key]) spellSlots[key] = { max: 0, used: 0 };
    spellSlots[key].max = Math.min(4, spellSlots[key].max + 1);
  } else if (PACT_CASTERS.includes(cls)) {
    const key = '1';
    if (!spellSlots[key]) spellSlots[key] = { max: 1, used: 0 };
    else spellSlots[key].max = Math.min(4, Math.max(spellSlots[key].max, newClassLvl >= 2 ? 2 : 1));
  }
}
function openLevelUpFlow() {
  const body = $('levelUpFlowBody');
  const currentClass = $('charClass').value || 'Fighter';
  const totalLvl = (parseInt($('charLevel').value, 10) || 1) + 1;
  body.innerHTML = `<p class="hint">${levelUpNote ? `DM Note: "${levelUpNote}"` : 'You earned a new level!'}</p><div class="flow-node"><strong>STEP 1: Choose your path to Total Level ${totalLvl}</strong><div class="btn-row"><button id="flowSameClassBtn" class="rpg-btn primary">STAY ${currentClass.toUpperCase()}</button><button id="flowMultiClassBtn" class="rpg-btn accent">MULTICLASS</button></div></div><div id="flowStep2"></div>`;
  $('levelUpModal').style.display = 'flex';
  $('flowSameClassBtn').addEventListener('click', () => showLevelUpPreview(currentClass, false));
  $('flowMultiClassBtn').addEventListener('click', () => {
    const options = Object.keys(CLASS_DESCRIPTIONS).map(c => `<option value="${c}">${c}</option>`).join('');
    $('flowStep2').innerHTML = `<div class="flow-node"><strong>STEP 2: Pick a class to Multiclass into</strong><select id="multiClassSelect">${options}</select><button id="previewMultiBtn" class="rpg-btn primary">PREVIEW PERKS</button></div><div id="flowStep3"></div>`;
    $('previewMultiBtn').addEventListener('click', () => showLevelUpPreview($('multiClassSelect').value, true));
  });
}
function showLevelUpPreview(targetClass, isMulti) {
  const currentClsCount = classLevels[targetClass] || (targetClass === $('charClass').value ? (parseInt($('charLevel').value, 10) || 1) : 0);
  const newClassLvl = currentClsCount + 1; const newTotalLvl = (parseInt($('charLevel').value, 10) || 1) + 1;
  const hpGain = Math.max(1, (HIT_DICE_AVG[targetClass] || 5) + getMod('con'));
  const perks = getLevelPerks(targetClass, newClassLvl);
  const isCaster = FULL_CASTERS.includes(targetClass) || HALF_CASTERS.includes(targetClass) || PACT_CASTERS.includes(targetClass);
  const needsSubclass = newClassLvl === 3 && !subclasses[targetClass];
  let subclassHtml = '';
  if (needsSubclass && SUBCLASSES_2024[targetClass]) {
    const subOpts = Object.keys(SUBCLASSES_2024[targetClass]).map(sc => `<option value="${sc}">${sc}</option>`).join('');
    subclassHtml = `<div class="flow-node" style="border-color: var(--green);"><strong>★ CHOOSE YOUR ${targetClass.toUpperCase()} SUBCLASS:</strong><select id="subclassSelect" style="width:100%;">${subOpts}</select><p id="subclassDescPreview" class="hint" style="margin-top:6px;"></p></div>`;
  }
  const container = isMulti ? $('flowStep3') : $('flowStep2');
  container.innerHTML = `<div class="flow-node"><strong>STEP ${isMulti ? 3 : 2}: Confirm ${targetClass} ${newClassLvl} (Total Lvl ${newTotalLvl})</strong><ul style="margin: 8px 0 8px 18px;"><li><strong>Max HP:</strong> +${hpGain} HP</li>${perks.map(p => `<li>${p}</li>`).join('')}${isCaster ? `<li><strong>Spellcasting:</strong> +1 Spell Slot unlocked!</li>` : ''}</ul>${subclassHtml}<button id="confirmLevelUpBtn" class="rpg-btn primary">APPLY TO CHARACTER SHEET</button></div>`;
  if (needsSubclass && $('subclassSelect')) {
    const updateSubDesc = () => { $('subclassDescPreview').textContent = SUBCLASSES_2024[targetClass][$('subclassSelect').value] || ''; };
    $('subclassSelect').addEventListener('change', updateSubDesc); updateSubDesc();
  }
  $('confirmLevelUpBtn').addEventListener('click', () => {
    const prevPrimary = $('charClass').value || 'Fighter';
    if (Object.keys(classLevels).length === 0) classLevels[prevPrimary] = parseInt($('charLevel').value, 10) || 1;
    classLevels[targetClass] = newClassLvl; $('charLevel').value = newTotalLvl;
    $('hpMax').value = (parseInt($('hpMax').value, 10) || 0) + hpGain; $('hpCurrent').value = (parseInt($('hpCurrent').value, 10) || 0) + hpGain;
    perks.forEach(p => features.push(`[${targetClass} ${newClassLvl}] ${p}`));
    if (needsSubclass && $('subclassSelect')) { const pickedSub = $('subclassSelect').value; subclasses[targetClass] = pickedSub; features.push(`[Subclass: ${pickedSub}] ${SUBCLASSES_2024[targetClass][pickedSub]}`); }
    updateSlotsForClassLevel(targetClass, newClassLvl);
    levelUpPending = false; levelUpNote = ''; $('levelUpBanner').style.display = 'none'; $('levelUpModal').style.display = 'none';
    updateMods(); updateProfileSummary(); renderFeatures(); renderSpellSlots(); saveHero(false);
    showMessage(`Level Up complete! Welcome to Level ${newTotalLvl}.`);
  });
}

// ==================== FEATURE EXPLANATION POPUP ====================
function getFeatureExplanation(featureText) {
  const subclassMatch = featureText.match(/^\[Subclass:\s*([^\]]+)\]\s*(.+)$/);
  if (subclassMatch) {
    return {
      title: subclassMatch[1].toUpperCase(),
      detail: `Subclass Feature — ${subclassMatch[2]}`
    };
  }

  const clean = featureText.replace(/^\[[^\]]+\]\s*/, '').trim();
  const title = clean.split('(')[0].trim();

  const matchedKey = Object.keys(FEATURE_DESCRIPTIONS).find(key =>
    clean.toLowerCase().includes(key.toLowerCase())
  );

  if (matchedKey) {
    return {
      title: title.toUpperCase(),
      detail: `${clean} — ${FEATURE_DESCRIPTIONS[matchedKey]}`
    };
  }

  if (clean.includes('Origin Feat:')) {
    return {
      title: title.toUpperCase(),
      detail: `${clean} — A D&D 2024 starting feat granted by your Background.`
    };
  }

  return {
    title: title.toUpperCase(),
    detail: `${clean} — Class or milestone progression perk added automatically on level up.`
  };
}

function openFeaturePopup(featureText) {
  const info = getFeatureExplanation(featureText);
  $('itemModalTitle').textContent = `[ ${info.title} ]`;
  $('itemModalDetails').textContent = info.detail;
  $('diceRollArea').style.display = 'none';

  const actions = $('itemModalActions');
  actions.innerHTML = '';

  const checkBtn = document.createElement('button');
  checkBtn.className = 'rpg-btn primary';
  checkBtn.textContent = 'ROLL d20 CHECK';
  checkBtn.addEventListener('click', () => animateDiceRoll(1, 20, getProfBonus(), `${info.title} (+Prof)`));
  actions.appendChild(checkBtn);

  $('itemModal').style.display = 'flex';
}

// ==================== ITEM POPUP & DICE ROLLER ====================
function openItemPopup(item, idx) {
  $('itemModalTitle').textContent = `[ ${item.name.toUpperCase()} ]`;
  const mastery = item.mastery && item.mastery !== 'None' ? ` | Mastery: ${item.mastery}` : '';
  $('itemModalDetails').textContent = `${item.type}${mastery} — ${item.stat || 'No stat'} ${item.desc ? '| ' + item.desc : ''}`;
  $('diceRollArea').style.display = 'none';
  const actions = $('itemModalActions'); actions.innerHTML = '';
  if (item.type === 'Weapon') {
    const atkBtn = document.createElement('button'); atkBtn.className = 'rpg-btn primary'; atkBtn.textContent = 'ATTACK (d20)';
    atkBtn.addEventListener('click', () => animateDiceRoll(1, 20, Math.max(getMod('str'), getMod('dex')) + getProfBonus(), 'Attack Roll'));
    const dmgBtn = document.createElement('button'); dmgBtn.className = 'rpg-btn accent'; dmgBtn.textContent = 'ROLL DAMAGE';
    dmgBtn.addEventListener('click', () => { const p = parseDiceString(item.stat) || { count: 1, sides: 6, bonus: 0 }; animateDiceRoll(p.count, p.sides, p.bonus + Math.max(getMod('str'), getMod('dex')), `Damage (${p.count}d${p.sides})`); });
    actions.append(atkBtn, dmgBtn);
  } else if (item.type === 'Consumable') {
    const useBtn = document.createElement('button'); useBtn.className = 'rpg-btn primary'; useBtn.textContent = 'USE / CONSUME';
    useBtn.addEventListener('click', () => { const p = parseDiceString(item.stat); if (p) animateDiceRoll(p.count, p.sides, p.bonus, `Using ${item.name}`); else { inventory.splice(idx, 1); renderInventory(); saveHero(false); $('itemModal').style.display = 'none'; showMessage(`Used ${item.name}!`); } });
    actions.appendChild(useBtn);
  } else {
    const inspectBtn = document.createElement('button'); inspectBtn.className = 'rpg-btn primary'; inspectBtn.textContent = 'ROLL d20 CHECK';
    inspectBtn.addEventListener('click', () => animateDiceRoll(1, 20, 0, `${item.name} Check`));
    actions.appendChild(inspectBtn);
  }
  $('itemModal').style.display = 'flex';
}
function parseDiceString(str) { if (!str) return null; const m = str.match(/(\d+)d(\d+)(?:\s*\+\s*(\d+))?/i); return m ? { count: +m[1], sides: +m[2], bonus: m[3] ? +m[3] : 0 } : null; }
function animateDiceRoll(count, sides, modifier, label) {
  const area = $('diceRollArea'), anim = $('diceAnimation'), resText = $('diceResultText'), breakdown = $('diceBreakdown');
  area.style.display = 'block'; anim.classList.add('rolling'); resText.textContent = 'ROLLING...'; breakdown.textContent = label;
  let ticks = 0;
  const interval = setInterval(() => {
    anim.textContent = `[ ${Math.floor(Math.random() * sides) + 1} ]`;
    if (++ticks >= 8) {
      clearInterval(interval); anim.classList.remove('rolling');
      const rolls = []; let sum = 0;
      for (let i = 0; i < count; i++) { const r = Math.floor(Math.random() * sides) + 1; rolls.push(r); sum += r; }
      const total = sum + modifier;
      anim.textContent = sides === 20 && rolls[0] === 20 ? '★ 20 ★' : `[ ${sum} ]`;
      resText.textContent = `TOTAL: ${total}`;
      breakdown.textContent = `${label}: Dice (${rolls.join(' + ')}) ${modifier >= 0 ? '+ ' + modifier : '- ' + Math.abs(modifier)}`;
    }
  }, 85);
}

// ==================== RENDERERS ====================
function renderClassSummary() {
  const bar = $('classSummaryBar'); if (!bar) return;
  const keys = Object.keys(classLevels);
  if (keys.length === 0) { bar.style.display = 'none'; return; }
  bar.textContent = 'Classes: ' + keys.map(k => `${k} ${classLevels[k]}${subclasses[k] ? ` (${subclasses[k]})` : ''}`).join(' / ');
  bar.style.display = 'block';
}
function renderFeatures() {
  const list = $('featuresList'); if (!list) return;
  list.innerHTML = features.length ? '' : '<li class="hint">Pick a Species, Class, Background, or Level Up to add features here!</li>';
  features.forEach((f, idx) => {
    const li = document.createElement('li'); li.className = 'item-card';
    li.innerHTML = `<span>${f} <span class="item-meta">[Click for info]</span></span><button class="rpg-btn danger">X</button>`;
    li.addEventListener('click', () => openFeaturePopup(f));
    li.querySelector('button').addEventListener('click', e => { e.stopPropagation(); features.splice(idx, 1); renderFeatures(); saveHero(false); });
    list.appendChild(li);
  });
}
function renderSpellSlots() {
  const container = $('spellSlotsContainer'); if (!container) return;
  const keys = Object.keys(spellSlots).sort((a, b) => Number(a) - Number(b));
  if (!keys.length) { container.innerHTML = '<p class="hint">No spell slots yet. Pick a spellcasting class or level up to unlock slots!</p>'; return; }
  container.innerHTML = '';
  keys.forEach(lvl => {
    const slot = spellSlots[lvl]; const row = document.createElement('div'); row.className = 'slot-row'; row.innerHTML = `<strong>Level ${lvl} Slots</strong>`;
    const pips = document.createElement('div'); pips.className = 'slot-pips';
    for (let i = 0; i < slot.max; i++) {
      const pip = document.createElement('div'); pip.className = 'slot-pip' + (i < slot.used ? ' used' : '');
      pip.addEventListener('click', () => { if (i < slot.used) slot.used--; else slot.used++; renderSpellSlots(); saveHero(false); });
      pips.appendChild(pip);
    }
    row.appendChild(pips); container.appendChild(row);
  });
}
function renderSpells() {
  const list = $('spellList'); if (!list) return;
  list.innerHTML = spells.length ? '' : '<p class="hint">No spells added yet.</p>';
  spells.forEach((sp, idx) => {
    const div = document.createElement('div'); div.className = 'journal-card';
    div.innerHTML = `<div class="card-header"><strong>${sp.name}</strong><button class="rpg-btn danger">X</button></div><div><span class="badge">${sp.level === 0 ? 'Cantrip' : 'Level ' + sp.level}</span> ${sp.dice ? `<span class="badge">${sp.dice}</span>` : ''}</div><p>${sp.desc || ''}</p><button class="rpg-btn primary cast-btn">CAST SPELL</button>`;
    div.querySelector('.danger').addEventListener('click', () => { spells.splice(idx, 1); renderSpells(); saveHero(false); });
    div.querySelector('.cast-btn').addEventListener('click', () => {
      if (sp.level > 0) { const key = String(sp.level); if (!spellSlots[key] || spellSlots[key].used >= spellSlots[key].max) { showMessage(`No Level ${sp.level} spell slots left!`, true); return; } spellSlots[key].used++; renderSpellSlots(); saveHero(false); }
      const p = parseDiceString(sp.dice);
      if (p) { $('itemModalTitle').textContent = `[ CASTING ${sp.name.toUpperCase()} ]`; $('itemModalDetails').textContent = sp.desc || ''; $('itemModalActions').innerHTML = ''; $('itemModal').style.display = 'flex'; animateDiceRoll(p.count, p.sides, p.bonus, sp.name); }
      else showMessage(`Cast ${sp.name}!`);
    });
    list.appendChild(div);
  });
}
function renderInventory() {
  const list = $('inventoryList'); if (!list) return;
  list.innerHTML = '';
  if (!inventory.length) { list.innerHTML = '<li class="hint">Inventory empty. Add items in DM Forge or import a code!</li>'; return; }
  inventory.forEach((item, idx) => {
    const li = document.createElement('li'); li.className = 'item-card';
    const masteryTag = item.mastery && item.mastery !== 'None' ? ` | Mastery: ${item.mastery}` : '';
    li.innerHTML = `<div><strong>${item.name}</strong> <span class="item-meta">[${item.type}${masteryTag}]</span><div>${item.stat || ''} ${item.desc ? '— ' + item.desc : ''}</div></div><button class="rpg-btn danger">X</button>`;
    li.addEventListener('click', () => openItemPopup(item, idx));
    li.querySelector('button').addEventListener('click', e => { e.stopPropagation(); inventory.splice(idx, 1); renderInventory(); saveHero(false); });
    list.appendChild(li);
  });
}
function renderJournal() {
  const mapList = (id, arr, emptyMsg, tmpl) => {
    const el = $(id); if (!el) return;
    el.innerHTML = arr.length ? '' : `<p class="hint">${emptyMsg}</p>`;
    arr.forEach((item, idx) => {
      const div = document.createElement('div'); div.className = 'journal-card'; div.innerHTML = tmpl(item);
      div.querySelector('.danger').addEventListener('click', () => { arr.splice(idx, 1); saveJournal(); renderJournal(); });
      el.appendChild(div);
    });
  };
  mapList('npcJournalList', journal.npcs, 'No NPCs met yet.', n => `<div class="card-header"><strong>${n.name}</strong><button class="rpg-btn danger">X</button></div><div><span class="badge">${n.species || 'Unknown'}</span> <span class="badge">${n.attitude}</span></div><div class="item-meta">${n.role || ''}</div>${n.image ? `<img src="${n.image}" alt="${n.name}" />` : ''}<p>${n.notes || ''}</p>`);
  mapList('locationJournalList', journal.locations, 'No locations discovered yet.', l => `<div class="card-header"><strong>${l.name}</strong><button class="rpg-btn danger">X</button></div><div><span class="badge">${l.region || 'Unknown Area'}</span></div>${l.image ? `<img src="${l.image}" alt="${l.name}" />` : ''}<p>${l.notes || ''}</p>`);
  mapList('noteJournalList', journal.notes, 'No table notes received yet.', nt => `<div class="card-header"><strong>${nt.title}</strong><button class="rpg-btn danger">X</button></div><div><span class="badge">${nt.category}</span></div><p>${nt.body || ''}</p>`);
}

// ==================== HELPERS & STORAGE ====================
function updateDropdownInfo() {
  const cls = $('charClass')?.value || ''; const classBox = $('classInfoBox');
  if (classBox) { if (CLASS_DESCRIPTIONS[cls]) { classBox.innerHTML = `<strong>${cls}:</strong> ${CLASS_DESCRIPTIONS[cls]}`; classBox.style.display = 'block'; } else classBox.style.display = 'none'; }
  const sp = $('charSpecies')?.value || ''; const spBox = $('speciesInfoBox');
  if (spBox) { if (SPECIES_DESCRIPTIONS[sp]) { spBox.innerHTML = `<strong>${sp}:</strong> ${SPECIES_DESCRIPTIONS[sp]}`; spBox.style.display = 'block'; } else spBox.style.display = 'none'; }
}
function updateMods() {
  stats.forEach(s => { if ($(s + 'Mod')) { const m = getMod(s); $(s + 'Mod').textContent = (m >= 0 ? '+' : '') + m; } });
  if ($('profBonusDisplay')) $('profBonusDisplay').textContent = '+' + getProfBonus();
}
function updateExhaustion() {
  const checked = document.querySelectorAll('#exhaustionBoxes input:checked').length; const penEl = $('exhaustionPenalty');
  if (!penEl) return;
  penEl.textContent = checked === 0 ? 'Penalty: None' : checked >= 6 ? 'Penalty: DEAD (Exhaustion 6)' : `Penalty: -${checked * 2} d20 Tests | -${checked * 5} ft Speed`;
}
function handleImg(e, previewId, cb) {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 180; let { width, height } = img;
      if (width > maxDim || height > maxDim) { if (width > height) { height = Math.round((height * maxDim) / width); width = maxDim; } else { width = Math.round((width * maxDim) / height); height = maxDim; } }
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      const url = canvas.toDataURL('image/jpeg', 0.65); cb(url);
      const prev = $(previewId); if (prev) { prev.src = url; prev.style.display = 'block'; }
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}
function getHeroData() {
  const hero = {
    name: $('charName')?.value || '', species: $('charSpecies')?.value || '', charClass: $('charClass')?.value || '',
    level: $('charLevel')?.value || 1, bg: $('charBg')?.value || '', originFeat: $('charOriginFeat')?.value || '',
    inspiration: !!$('charInspiration')?.checked, hpCurrent: $('hpCurrent')?.value ?? 12, hpMax: $('hpMax')?.value ?? 12,
    ac: $('ac')?.value ?? 14, speed: $('speed')?.value ?? 30,
    exhaustion: document.querySelectorAll('#exhaustionBoxes input:checked').length,
    attunement: [!!$('attune1')?.checked, !!$('attune2')?.checked, !!$('attune3')?.checked],
    stats: {}, locks, inventory, features, classLevels, subclasses, spells, spellSlots, levelUpPending, levelUpNote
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
  if (hero.attunement) { if ($('attune1')) $('attune1').checked = !!hero.attunement[0]; if ($('attune2')) $('attune2').checked = !!hero.attunement[1]; if ($('attune3')) $('attune3').checked = !!hero.attunement[2]; }
  if (hero.stats) stats.forEach(s => { if (hero.stats[s] !== undefined && $(s)) $(s).value = hero.stats[s]; });
  locks = hero.locks || { name: !!hero.name, species: !!hero.species, charClass: !!hero.charClass, bg: !!hero.bg };
  inventory = Array.isArray(hero.inventory) ? hero.inventory : [];
  features = Array.isArray(hero.features) ? hero.features : [];
  classLevels = hero.classLevels || {}; subclasses = hero.subclasses || {};
  spells = Array.isArray(hero.spells) ? hero.spells : []; spellSlots = hero.spellSlots || {};
  levelUpPending = !!hero.levelUpPending; levelUpNote = hero.levelUpNote || '';
  if ($('levelUpBanner')) $('levelUpBanner').style.display = levelUpPending ? 'block' : 'none';
  syncCreatorState(); updateMods(); updateExhaustion(); renderFeatures(); renderInventory(); renderSpellSlots(); renderSpells();
}
function saveHero(notify = true) { try { localStorage.setItem(STORAGE_HERO, JSON.stringify(getHeroData())); if (notify) showMessage('Saved locally on this browser!'); } catch (e) { if (notify) showMessage('Could not save locally.', true); } }
function saveJournal() { try { localStorage.setItem(STORAGE_JOURNAL, JSON.stringify(journal)); } catch (e) { showMessage('Browser storage full.', true); } }
function downloadBackup() {
  const blob = new Blob([JSON.stringify({ hero: getHeroData(), journal }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url;
  a.download = `${(getHeroData().name || 'hero').toLowerCase().replace(/\s+/g, '-')}-8bl.json`; a.click(); URL.revokeObjectURL(url); showMessage('Save file downloaded!');
}
function loadBackupFile(e) {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => { try { const data = JSON.parse(ev.target.result); if (data.hero) { loadHeroData(data.hero); saveHero(false); } if (data.journal) { journal = data.journal; saveJournal(); renderJournal(); } showMessage('Save file loaded!'); } catch (err) { showMessage('Invalid save file.', true); } };
  reader.readAsText(file);
}
function encodePayload(kind, data) { return '8BL:' + btoa(unescape(encodeURIComponent(JSON.stringify({ kind, data })))); }
function decodePayload(code) { const clean = code.trim(); if (!clean.startsWith('8BL:')) throw new Error('Code must start with 8BL:'); return JSON.parse(decodeURIComponent(escape(atob(clean.slice(4))))); }
function showShareCode(kind, data) { $('generatedForgeCode').value = encodePayload(kind, data); $('forgeCodeBox').style.display = 'block'; $('forgeCodeBox').scrollIntoView({ behavior: 'smooth' }); }
function getFormItem() { return { name: $('itemName')?.value.trim() || 'Unnamed Item', type: $('itemType')?.value || 'Gear', mastery: $('itemMastery')?.value || 'None', stat: $('itemStat')?.value.trim() || '', desc: $('itemDesc')?.value.trim() || '' }; }
function getFormNpc() { return { name: $('npcName')?.value.trim() || 'Unnamed NPC', species: $('npcSpecies')?.value.trim() || '', role: $('npcRole')?.value.trim() || '', attitude: $('npcAttitude')?.value || 'Neutral', notes: $('npcNotes')?.value.trim() || '', image: pendingNpcImg }; }
function getFormLoc() { return { name: $('locName')?.value.trim() || 'Unnamed Location', region: $('locRegion')?.value.trim() || '', notes: $('locNotes')?.value.trim() || '', image: pendingLocImg }; }
function getFormNote() { return { title: $('noteTitle')?.value.trim() || 'Untitled Note', category: $('noteCategory')?.value || 'Quest Clue', body: $('noteBody')?.value.trim() || '' }; }
function handleImport() {
  const status = $('importStatus');
  try {
    const payload = decodePayload($('importInput').value);
    if (payload.kind === 'item') { inventory.push(payload.data); renderInventory(); saveHero(false); status.textContent = `Imported item: ${payload.data.name}!`; }
    else if (payload.kind === 'levelup') { triggerLevelUp(payload.data.note); status.textContent = '★ Level-Up Permission received! Check the top banner!'; }
    else if (payload.kind === 'npc') { journal.npcs.push(payload.data); saveJournal(); renderJournal(); status.textContent = `Imported NPC: ${payload.data.name}!`; }
    else if (payload.kind === 'location') { journal.locations.push(payload.data); saveJournal(); renderJournal(); status.textContent = `Imported Location: ${payload.data.name}!`; }
    else if (payload.kind === 'note') { journal.notes.push(payload.data); saveJournal(); renderJournal(); status.textContent = `Imported Table Note: ${payload.data.title}!`; }
    else if (payload.kind === 'character') { loadHeroData(payload.data); saveHero(false); status.textContent = `Imported hero: ${payload.data.name || 'Unnamed'}!`; }
    else throw new Error('Unknown code type.');
    $('importInput').value = '';
  } catch (err) { status.textContent = 'Invalid code. Make sure you copied the whole 8BL:... text.'; }
}
