const STORAGE_ROSTER = 'eightBitLedger_roster_v10';
const STORAGE_LEGACY_ROSTER = 'eightBitLedger_roster_v9';
const STORAGE_ACTIVE_ID = 'eightBitLedger_activeId_v10';
const STORAGE_JOURNAL = 'eightBitLedger_journal_v10';
const STORAGE_LEGACY_JOURNAL = 'eightBitLedger_journal_v9';
const DM_PASSCODE = 'DMFORGE';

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

const HIT_DICE_SIDES = { Barbarian: 12, Fighter: 10, Paladin: 10, Ranger: 10, Bard: 8, Cleric: 8, Druid: 8, Monk: 8, Rogue: 8, Warlock: 8, Sorcerer: 6, Wizard: 6 };
const HIT_DICE_AVG = { Barbarian: 7, Fighter: 6, Paladin: 6, Ranger: 6, Bard: 5, Cleric: 5, Druid: 5, Monk: 5, Rogue: 5, Warlock: 5, Sorcerer: 4, Wizard: 4 };

const PHB_2024_FULL_CASTERS = ['Bard', 'Cleric', 'Druid', 'Sorcerer', 'Wizard', 'Paladin', 'Ranger'];
const PHB_2024_PACT_CASTERS = ['Warlock'];
const SUBCLASS_SPELLCASTERS = { Fighter: ['Eldritch Knight'], Rogue: ['Arcane Trickster'] };

const CONDITIONS_2024 = ['Raging', 'Dodging', 'Blinded', 'Prone', 'Grappled', 'Restrained', 'Poisoned'];

const MASTERY_RULES = {
  Cleave: 'Hit a 2nd creature in reach for weapon dice dmg (no ability mod).',
  Graze: 'On a miss, deal ability mod damage.',
  Nick: 'Light off-hand attack is part of the Attack action.',
  Push: 'Push Large or smaller target up to 10 ft.',
  Sap: 'Target has Disadvantage on next attack roll.',
  Slow: 'Reduce target Speed by 10 ft until next turn.',
  Topple: 'Target makes CON save or falls Prone.',
  Vex: 'Advantage on your next attack vs that target.'
};

const CLASS_STARTER_RESOURCES = {
  Barbarian: [{ name: 'Rage', max: 2, current: 2, reset: 'long' }],
  Bard: [{ name: 'Bardic Inspiration', max: 2, current: 2, reset: 'long' }],
  Cleric: [{ name: 'Channel Divinity', max: 1, current: 1, reset: 'short' }],
  Druid: [{ name: 'Wild Shape', max: 2, current: 2, reset: 'long' }],
  Fighter: [{ name: 'Second Wind', max: 2, current: 2, reset: 'short' }],
  Monk: [{ name: 'Focus Points', max: 2, current: 2, reset: 'short' }],
  Paladin: [{ name: 'Channel Divinity', max: 1, current: 1, reset: 'short' }],
  Sorcerer: [{ name: 'Sorcery Points', max: 2, current: 2, reset: 'long' }]
};

const DRAGONBORN_ANCESTRY = {
  Black: { dmgType: 'Acid', save: 'DEX' }, Blue: { dmgType: 'Lightning', save: 'DEX' },
  Brass: { dmgType: 'Fire', save: 'DEX' }, Bronze: { dmgType: 'Lightning', save: 'DEX' },
  Copper: { dmgType: 'Acid', save: 'DEX' }, Gold: { dmgType: 'Fire', save: 'DEX' },
  Green: { dmgType: 'Poison', save: 'CON' }, Red: { dmgType: 'Fire', save: 'DEX' },
  Silver: { dmgType: 'Cold', save: 'CON' }, White: { dmgType: 'Cold', save: 'CON' }
};

const GOLIATH_ANCESTRY = {
  "Fire's Burn": { dice: '1d10', modStat: null, desc: 'Extra Fire damage on a hit.' },
  "Frost's Chill": { dice: '1d6', modStat: null, desc: 'Extra Cold damage & -10 ft speed.' },
  "Stone's Endurance": { dice: '1d12', modStat: 'con', desc: 'Reaction to reduce incoming damage.' },
  "Storm's Thunder": { dice: '1d8', modStat: null, desc: 'Reaction Thunder damage when hit.' }
};

const SKILLS_2024 = [
  ['Acrobatics', 'dex'], ['Animal Handling', 'wis'], ['Arcana', 'int'], ['Athletics', 'str'],
  ['Deception', 'cha'], ['History', 'int'], ['Insight', 'wis'], ['Intimidation', 'cha'],
  ['Investigation', 'int'], ['Medicine', 'wis'], ['Nature', 'int'], ['Perception', 'wis'],
  ['Performance', 'cha'], ['Persuasion', 'cha'], ['Religion', 'int'], ['Sleight of Hand', 'dex'],
  ['Stealth', 'dex'], ['Survival', 'wis']
];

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
  Rogue: ['Expertise', 'Sneak Attack', "Thieves' Cantrip", 'Weapon Mastery'],
  Sorcerer: ['Innately Sorcerous', 'Spellcasting'],
  Warlock: ['Pact Magic', 'Eldritch Invocations'],
  Wizard: ['Ritual Adept', 'Spellcasting']
};

const PHB_FEATURE_EXPLANATIONS = {
  'Celestial Resistance': 'PHB Species Trait: You have Resistance to Necrotic damage and Radiant damage.',
  'Darkvision (60 ft)': 'PHB Species Trait: Within 60 feet, Dim Light counts as Bright Light and Darkness counts as Dim Light.',
  'Darkvision (120 ft)': 'PHB Species Trait: Extended Darkvision out to 120 feet.',
  'Healing Hands': 'PHB Species Trait: As a Magic action, touch a creature and roll d4s equal to your Proficiency Bonus to restore HP (1/Long Rest).',
  'Rage': 'PHB Class Feature: Bonus Action to gain bonus melee damage, Advantage on STR checks/saves, and Resistance to Bludgeoning, Piercing, and Slashing damage.',
  'Unarmored Defense': 'PHB Class Feature: While wearing no armor, AC equals 10 + DEX mod + CON mod (or WIS mod for Monk).',
  'Bardic Inspiration': 'PHB Class Feature: Bonus Action to grant an ally a Bardic Inspiration die to add to a d20 Test.',
  'Spellcasting': 'PHB Class Feature: Prepare and cast spells using spell slots and your class Spellcasting Ability; regain expended slots on a Long Rest.',
  'Second Wind': 'PHB Class Feature: Bonus Action to regain HP equal to 1d10 + Fighter level.',
  'Weapon Mastery': 'PHB Class Feature: Use Mastery properties (Cleave, Graze, Nick, Push, Sap, Slow, Topple, Vex) on chosen weapons.',
  'Martial Arts': 'PHB Class Feature: Use DEX for Unarmored Strikes and Monk weapons, plus Bonus Action unarmed strikes.',
  'Lay on Hands': 'PHB Class Feature: Draw from a healing pool (5 × Paladin level) to restore HP or spend 5 HP to cure Poisoned.',
  'Pact Magic': 'PHB Class Feature: Cast Warlock spells with Pact slots that recharge on a Short or Long Rest.',
  'Extra Attack': 'PHB Class Feature: Attack twice—instead of once—whenever you take the Attack action.'
};

const SUBCLASSES_2024 = {
  Barbarian: { 'Path of the Berserker': 'Frenzy (extra damage while Reckless)', 'Path of the Wild Heart': 'Animal Speaker & Rage aspect powers', 'Path of the World Tree': 'Vitality of the Tree temp HP', 'Path of the Zealot': 'Divine Fury radiant/necrotic strikes' },
  Bard: { 'College of Dance': 'Dazzling Footwork unarmored AC', 'College of Glamour': 'Beguiling Magic & Mantle of Inspiration', 'College of Lore': 'Bonus Proficiencies & Cutting Words', 'College of Valor': 'Combat Inspiration & Martial training' },
  Cleric: { 'Life Domain': 'Disciple of Life boosted healing', 'Light Domain': 'Warding Flare disadvantage on attackers', 'Trickery Domain': 'Invoke Duplicity illusory double', 'War Domain': 'War Priest bonus action attacks' },
  Druid: { 'Circle of the Land': "Land's Aid & bonus terrain spells", 'Circle of the Moon': 'Circle Forms stronger Wild Shape', 'Circle of the Sea': 'Wrath of the Sea stormy aura', 'Circle of the Stars': 'Star Map & Starry Form' },
  Fighter: { 'Battle Master': 'Combat Superiority maneuvers & d8 dice', 'Champion': 'Improved Critical (19-20)', 'Eldritch Knight': 'Weapon Bond & Wizard Spellcasting', 'Psi Warrior': 'Psionic Energy dice powers' },
  Monk: { 'Warrior of Mercy': 'Hand of Healing & Harm', 'Warrior of Shadow': 'Shadow Arts & Darkness', 'Warrior of the Elements': 'Elemental Attunement reach strikes', 'Warrior of the Open Hand': 'Open Hand Technique push/topple' },
  Paladin: { 'Oath of Devotion': 'Sacred Weapon bonus to attack rolls', 'Oath of Glory': 'Peerless Athlete & Inspiring Smite', 'Oath of the Ancients': "Nature's Wrath restraining vines", 'Oath of Vengeance': 'Vow of Enmity advantage on attacks' },
  Ranger: { 'Beast Master': 'Primal Companion animal ally', 'Fey Wanderer': 'Dreadful Strikes psychic damage', 'Gloom Stalker': 'Dread Ambusher initiative & burst', 'Hunter': "Hunter's Prey (Colossus Slayer)" },
  Rogue: { 'Arcane Trickster': 'Mage Hand Legerdemain & Wizard Spells', 'Assassin': 'Assassinate advantage & bonus damage', 'Soulknife': 'Psionic Power & Psychic Blades', 'Thief': 'Fast Hands & Second-Story Work' },
  Sorcerer: { 'Aberrant Sorcery': 'Telepathic Speech', 'Clockwork Sorcery': 'Restore Balance', 'Draconic Sorcery': 'Draconic Resilience AC & bonus HP', 'Wild Magic Sorcery': 'Wild Magic Surge' },
  Warlock: { 'Archfey Patron': 'Steps of the Fey teleportation', 'Celestial Patron': 'Healing Light bonus action heal', 'Fiend Patron': "Dark One's Blessing temp HP", 'Great Old One Patron': 'Awakened Mind telepathy' },
  Wizard: { 'Abjurer': 'Arcane Ward', 'Diviner': 'Portent dice', 'Evoker': 'Sculpt Spells', 'Illusionist': 'Improved Illusions' }
};

const BG_ORIGIN_FEATS = {
  Acolyte: 'Magic Initiate (Cleric)', Artisan: 'Crafter', Charlatan: 'Skilled', Criminal: 'Alert',
  Entertainer: 'Musician', Farmer: 'Tough', Guard: 'Alert', Guide: 'Magic Initiate (Druid)',
  Hermit: 'Healer', Merchant: 'Lucky', Noble: 'Skilled', Sage: 'Magic Initiate (Wizard)',
  Sailor: 'Tavern Brawler', Scribe: 'Skilled', Soldier: 'Savage Attacker', Wayfarer: 'Lucky'
};

const SPELL_PRESETS = {
  'Fire Bolt': { level: 0, dice: '1d10', conc: false, desc: 'Hurl a mote of fire at a target within 120 ft.' },
  'Sacred Flame': { level: 0, dice: '1d8', conc: false, desc: 'Radiance descends on a creature (DEX save).' },
  'Eldritch Blast': { level: 0, dice: '1d10', conc: false, desc: 'A crackling beam of force streaks toward a target.' },
  'Magic Missile': { level: 1, dice: '3d4+3', conc: false, desc: '3 glowing darts hit automatically for Force damage.' },
  'Cure Wounds': { level: 1, dice: '2d8', conc: false, desc: 'Touch a creature to restore HP (+ spell mod).' },
  'Shield': { level: 1, dice: '', conc: false, desc: 'Reaction: +5 AC until your next turn.' },
  'Healing Word': { level: 1, dice: '2d4', conc: false, desc: 'Bonus Action: Heal a creature within 60 ft (+ mod).' },
  'Bless': { level: 1, dice: '1d4', conc: true, desc: 'Up to 3 allies add 1d4 to attack rolls and saving throws.' },
  'Misty Step': { level: 2, dice: '', conc: false, desc: 'Bonus Action: Teleport up to 30 ft to a spot you see.' },
  'Fireball': { level: 3, dice: '8d6', conc: false, desc: 'Huge fiery explosion (20 ft sphere, DEX save).' }
};

let roster = {};
let activeHeroId = 'hero-1';
let inventory = [];
let features = [];
let classLevels = {};
let subclasses = {};
let resources = [];
let speciesAncestry = 'Red';
let goliathAncestry = "Fire's Burn";
let speciesUses = {};
let combatRound = 1;
let activeConditions = [];
let sessionLog = [];
let saveProfs = { str: false, dex: false, con: false, int: false, wis: false, cha: false };
let skillModes = {};
let openAbilities = { str: false, dex: false, con: false, int: false, wis: false, cha: false };
let openFeatureGroups = { species: true, background: true, class: true, subclass: true };
let hitDiceRemaining = 1;
let activeConcentration = '';
let dmUnlocked = false;
let locks = { name: false, species: false, charClass: false, bg: false };
let creatorOverrideOpen = false;
let spells = [];
let spellSlots = {};
let levelUpPending = false;
let levelUpNote = '';
let journal = { npcs: [], locations: [], notes: [] };
let pendingNpcImg = '';
let pendingLocImg = '';
let confirmTimers = {};

const $ = id => document.getElementById(id);
const stats = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

function getMod(stat) { return Math.floor(((parseInt($(stat)?.value, 10) || 10) - 10) / 2); }
function getProfBonus() { return Math.ceil((parseInt($('charLevel')?.value, 10) || 1) / 4) + 1; }
function getExhaustionPenalty() { return document.querySelectorAll('#exhaustionBoxes input:checked').length * 2; }
function getInitMod() { return getMod('dex') - getExhaustionPenalty(); }
function getBreathDiceCount(level) { return level >= 17 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1; }

function appendLog(entry) {
  const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  sessionLog.unshift(`[${stamp}] ${entry}`);
  sessionLog = sessionLog.slice(0, 20);
  renderSessionLog();
}

function renderSessionLog() {
  const ul = $('sessionLogList'); if (!ul) return;
  ul.innerHTML = sessionLog.length ? sessionLog.map(l => `<li class="log-entry">${l}</li>`).join('') : '<li class="hint">No session events recorded yet.</li>';
}

function showToast(text, type = 'short') {
  let toast = $('restToast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'restToast'; toast.className = 'rest-toast'; document.body.appendChild(toast); }
  toast.textContent = text; toast.className = `rest-toast ${type} show`;
  clearTimeout(toast._hideTimer); toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function showMessage(text, isError = false) {
  const status = $('saveStatus');
  if (status) { status.textContent = text; status.style.color = isError ? '#ef476f' : '#06d6a0'; setTimeout(() => { status.textContent = ''; }, 3500); }
  showToast(text.toUpperCase(), isError ? 'short' : 'long');
}

function armInlineConfirm(key, btn, label, onConfirm) {
  if (!btn) return;
  if (confirmTimers[key]) { clearTimeout(confirmTimers[key]); delete confirmTimers[key]; btn.textContent = label; btn.classList.remove('armed'); onConfirm(); return; }
  const orig = btn.textContent; btn.textContent = 'CONFIRM?'; btn.classList.add('armed');
  showToast(`CLICK ${label} AGAIN TO CONFIRM`);
  confirmTimers[key] = setTimeout(() => { delete confirmTimers[key]; btn.textContent = orig; btn.classList.remove('armed'); }, 3500);
}

function isCreatorComplete() { return !!($('charName')?.value.trim() && $('charSpecies')?.value && $('charClass')?.value && $('charBg')?.value); }

function hasMagicAccess() {
  const classesToCheck = new Set([...Object.keys(classLevels), ...($('charClass')?.value ? [$('charClass').value] : [])]);
  for (const cls of classesToCheck) {
    if (PHB_2024_FULL_CASTERS.includes(cls) || PHB_2024_PACT_CASTERS.includes(cls)) return true;
    if (subclasses[cls] && (SUBCLASS_SPELLCASTERS[cls] || []).includes(subclasses[cls])) return true;
  }
  return features.some(f => /spellcasting|pact magic/i.test(f));
}

function syncCombatStrip() {
  const strip = $('combatStrip'); const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
  const show = isCreatorComplete() && activeTab !== 'combat' && activeTab !== 'sheet';
  if (strip) strip.style.display = show ? 'flex' : 'none';
  if ($('stripHp')) $('stripHp').textContent = `${$('hpCurrent')?.value ?? 12}/${$('hpMax')?.value ?? 12}`;
  if ($('stripAc')) $('stripAc').textContent = $('ac')?.value ?? 14;
  const im = getInitMod();
  if ($('stripInit')) $('stripInit').textContent = (im >= 0 ? '+' : '') + im;
  if ($('initModDisplay')) $('initModDisplay').textContent = (im >= 0 ? '+' : '') + im;
  if ($('stripConc')) $('stripConc').textContent = activeConcentration || 'None';
  if ($('stripInsp')) $('stripInsp').style.display = $('charInspiration')?.checked ? 'inline-block' : 'none';
}

function syncTabVisibility() {
  const complete = isCreatorComplete(); const magic = hasMagicAccess();
  if ($('heroSheetContent')) $('heroSheetContent').style.display = complete ? 'block' : 'none';
  document.querySelectorAll('.gated-tab').forEach(btn => {
    const tab = btn.dataset.tab;
    if (!complete) btn.style.display = 'none';
    else if (tab === 'spellbook') btn.style.display = magic ? 'inline-block' : 'none';
    else btn.style.display = 'inline-block';
  });
  if ($('creatorGateHint')) $('creatorGateHint').style.display = complete ? 'none' : 'block';
  const activeBtn = document.querySelector('.tab-btn.active');
  if (activeBtn && activeBtn.style.display === 'none') document.querySelector('.tab-btn[data-tab="sheet"]')?.click();
  syncCombatStrip();
}

function syncActiveHeroUI() {
  renderAbilityAccordions(); renderCombatWeapons(); renderSpeciesActions(); renderResources();
  renderConditions(); renderConcentration(); renderSpellSlots(); updateHitDiceUI(); renderSessionLog(); syncCombatStrip();
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.collapse-btn').forEach(btn => {
    btn.addEventListener('click', () => { const box = btn.closest('.collapsible'); if (!box) return; box.classList.toggle('collapsed'); btn.textContent = box.classList.contains('collapsed') ? '[+]' : '[-]'; });
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active'); $(btn.dataset.tab)?.classList.add('active');
      document.body.dataset.activeTheme = btn.dataset.theme || 'sheet';
      if (btn.dataset.tab === 'dm') syncDmLockGate();
      syncCombatStrip();
    });
  });
  document.querySelectorAll('.subtab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.subtab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active'); $(btn.dataset.subtab)?.classList.add('active');
    });
  });

  // Subtle delegated press feedback across interactive buttons
  document.addEventListener('pointerdown', e => {
    const target = e.target.closest('.rpg-btn, .mini-toggle, .cond-chip, .collapse-btn');
    if (!target || target.disabled) return;
    target.classList.remove('tap-pulse');
    void target.offsetWidth;
    target.classList.add('tap-pulse');
    clearTimeout(target._tapTimer);
    target._tapTimer = setTimeout(() => target.classList.remove('tap-pulse'), 260);
  }, { passive: true });

  // DM Forge Gate
  $('unlockDmForgeBtn')?.addEventListener('click', () => {
    if ((($('dmPasscodeInput')?.value || '').trim()) === DM_PASSCODE) { dmUnlocked = true; $('dmLockError').style.display = 'none'; $('dmPasscodeInput').value = ''; syncDmLockGate(); }
    else $('dmLockError').style.display = 'block';
  });
  $('lockDmForgeBtn')?.addEventListener('click', () => { dmUnlocked = false; syncDmLockGate(); });

  // Roster & Print
  $('rosterSelect')?.addEventListener('change', () => { saveRosterCurrent(); activeHeroId = $('rosterSelect').value; localStorage.setItem(STORAGE_ACTIVE_ID, activeHeroId); loadHeroData(roster[activeHeroId]); });
  $('rosterNewSlotBtn')?.addEventListener('click', () => { saveRosterCurrent(); const id = 'hero-' + Date.now(); roster[id] = makeBlankHero(id); activeHeroId = id; localStorage.setItem(STORAGE_ACTIVE_ID, activeHeroId); loadHeroData(roster[id]); renderRosterSelect(); saveRosterStorage(); showMessage('Created new roster slot!'); });
  $('rosterDuplicateBtn')?.addEventListener('click', () => { saveRosterCurrent(); const id = 'hero-' + Date.now(); const copy = JSON.parse(JSON.stringify(getHeroData())); copy.id = id; copy.name = (copy.name || 'Hero') + ' (Copy)'; roster[id] = copy; activeHeroId = id; localStorage.setItem(STORAGE_ACTIVE_ID, activeHeroId); loadHeroData(copy); renderRosterSelect(); saveRosterStorage(); showMessage('Duplicated hero into new slot!'); });
  $('rosterDeleteBtn')?.addEventListener('click', () => armInlineConfirm('deleteSlot', $('rosterDeleteBtn'), 'DELETE SLOT', deleteActiveSlot));
  $('printSheetBtn')?.addEventListener('click', () => window.print());

  // Initiative, Round & Temp-HP Damage/Heal
  $('rollInitBtn')?.addEventListener('click', () => {
    const mod = getInitMod(); const roll = Math.floor(Math.random() * 20) + 1; const total = roll + mod;
    if ($('initScore')) $('initScore').value = total;
    appendLog(`Initiative: ${total} (d20:${roll} ${mod >= 0 ? '+' : ''}${mod})`);
    showToast(`INITIATIVE: ${total}`, 'short'); saveHero(false);
  });
  $('roundDecBtn')?.addEventListener('click', () => { combatRound = Math.max(1, combatRound - 1); if ($('roundDisplay')) $('roundDisplay').textContent = combatRound; saveHero(false); });
  $('roundIncBtn')?.addEventListener('click', () => { combatRound++; if ($('roundDisplay')) $('roundDisplay').textContent = combatRound; appendLog(`Combat Round ${combatRound}`); saveHero(false); });
  $('clearConditionsBtn')?.addEventListener('click', () => { activeConditions = []; renderConditions(); saveHero(false); });

  $('applyDamageBtn')?.addEventListener('click', () => {
    const dmg = Math.max(0, parseInt($('hpDeltaInput')?.value, 10) || 0); if (!dmg) return;
    let temp = Math.max(0, parseInt($('hpTemp')?.value, 10) || 0);
    let cur = parseInt($('hpCurrent')?.value, 10) || 0;
    const absorbed = Math.min(temp, dmg); temp -= absorbed; cur -= (dmg - absorbed);
    if ($('hpTemp')) $('hpTemp').value = temp; if ($('hpCurrent')) $('hpCurrent').value = cur;
    appendLog(`Took ${dmg} DMG (${absorbed} absorbed by Temp HP) -> ${cur} HP`);
    syncCombatStrip(); saveHero(false); showToast(`-${dmg} HP`, 'short');
  });
  $('applyHealBtn')?.addEventListener('click', () => {
    const heal = Math.max(0, parseInt($('hpDeltaInput')?.value, 10) || 0); if (!heal) return;
    const max = parseInt($('hpMax')?.value, 10) || 12;
    const cur = Math.min(max, (parseInt($('hpCurrent')?.value, 10) || 0) + heal);
    if ($('hpCurrent')) $('hpCurrent').value = cur; if (cur > 0) clearDeathSaves();
    appendLog(`Healed +${heal} HP -> ${cur}/${max}`);
    syncCombatStrip(); saveHero(false); showToast(`+${heal} HP`, 'long');
  });

  // Ability Accordions
  $('toggleAllAbilitiesBtn')?.addEventListener('click', () => {
    const anyClosed = stats.some(s => !openAbilities[s]); stats.forEach(s => { openAbilities[s] = anyClosed; });
    $('toggleAllAbilitiesBtn').textContent = anyClosed ? 'COLLAPSE ALL' : 'EXPAND ALL'; renderAbilityAccordions(); saveHero(false);
  });

  // Creator Locks & Auto-Features
  $('charName')?.addEventListener('change', () => { if ($('charName').value.trim()) locks.name = true; syncCreatorState(); saveHero(false); });
  $('unlockNameBtn')?.addEventListener('click', () => { locks.name = false; creatorOverrideOpen = true; syncCreatorState(); });
  $('charSpecies')?.addEventListener('change', () => {
    const sp = $('charSpecies').value; speciesUses = {};
    if (sp) { locks.species = true; features = features.filter(f => !f.startsWith('[Species:')); (SPECIES_FEATURES[sp] || []).forEach(t => features.push(`[Species: ${sp}] ${t}`)); renderFeatures(); }
    syncCreatorState(); renderSpeciesActions(); saveHero(false);
  });
  $('unlockSpeciesBtn')?.addEventListener('click', () => { locks.species = false; creatorOverrideOpen = true; syncCreatorState(); });
  $('charClass')?.addEventListener('change', () => {
    const cls = $('charClass').value;
    if (cls) {
      locks.charClass = true; features = features.filter(f => !f.startsWith('[Class:'));
      (CLASS_STARTER_FEATURES[cls] || []).forEach(t => features.push(`[Class: ${cls}] ${t}`));
      applyLevel1Spellcasting(cls);
      if (resources.length === 0 && CLASS_STARTER_RESOURCES[cls]) resources = JSON.parse(JSON.stringify(CLASS_STARTER_RESOURCES[cls]));
      renderFeatures(); syncActiveHeroUI();
    }
    syncCreatorState(); saveHero(false);
  });
  $('unlockClassBtn')?.addEventListener('click', () => { locks.charClass = false; creatorOverrideOpen = true; syncCreatorState(); });
  $('charBg')?.addEventListener('change', () => {
    const bg = $('charBg').value;
    if (bg) { locks.bg = true; if (BG_ORIGIN_FEATS[bg] && $('charOriginFeat')) $('charOriginFeat').value = BG_ORIGIN_FEATS[bg]; features = features.filter(f => !f.startsWith('[Background:')); features.push(`[Background: ${bg}] Origin Feat: ${BG_ORIGIN_FEATS[bg] || 'Custom'}`); renderFeatures(); }
    syncCreatorState(); saveHero(false);
  });
  $('unlockBgBtn')?.addEventListener('click', () => { locks.bg = false; creatorOverrideOpen = true; syncCreatorState(); });
  $('reopenCreatorBtn')?.addEventListener('click', () => { creatorOverrideOpen = true; syncCreatorState(); });
  $('charInspiration')?.addEventListener('change', () => { syncCombatStrip(); saveHero(false); });

  $('charLevel')?.addEventListener('input', () => {
    const lvl = Math.max(1, Math.min(20, parseInt($('charLevel').value, 10) || 1));
    hitDiceRemaining = Math.min(lvl, Math.max(hitDiceRemaining, lvl));
    updateMods(); renderSpeciesActions(); updateHitDiceUI(); updateProfileSummary(); saveHero(false);
  });
  document.querySelectorAll('#exhaustionBoxes input').forEach(cb => cb.addEventListener('change', () => { updateExhaustion(); saveHero(false); }));

  $('hitDiceDecBtn')?.addEventListener('click', () => { hitDiceRemaining = Math.max(0, hitDiceRemaining - 1); updateHitDiceUI(); saveHero(false); });
  $('hitDiceIncBtn')?.addEventListener('click', () => { const max = parseInt($('charLevel').value, 10) || 1; hitDiceRemaining = Math.min(max, hitDiceRemaining + 1); updateHitDiceUI(); saveHero(false); });
  $('clearDeathSavesBtn')?.addEventListener('click', () => { clearDeathSaves(); saveHero(false); });
  $('hpCurrent')?.addEventListener('input', () => { if ((parseInt($('hpCurrent').value, 10) || 0) > 0) clearDeathSaves(); syncCombatStrip(); saveHero(false); });

  $('addResourceBtn')?.addEventListener('click', () => {
    const name = $('resName').value.trim(); if (!name) return;
    const max = Math.max(1, parseInt($('resMax').value, 10) || 1);
    resources.push({ name, max, current: max, reset: $('resReset').value });
    $('resName').value = ''; renderResources(); saveHero(false);
  });

  ['hpTemp', 'coinCp', 'coinSp', 'coinEp', 'coinGp', 'coinPp', 'ac', 'speed', 'hpMax', 'charOriginFeat', 'initScore'].forEach(id => {
    $(id)?.addEventListener('input', () => { updateProfileSummary(); syncCombatStrip(); saveHero(false); });
  });

  $('clearConcentrationBtn')?.addEventListener('click', () => { activeConcentration = ''; renderConcentration(); syncCombatStrip(); saveHero(false); });
  $('shortRestBtn')?.addEventListener('click', () => applyRestState('short', $('shortRestBtn')));
  $('sheetLongRestBtn')?.addEventListener('click', () => applyRestState('long', $('sheetLongRestBtn')));
  $('longRestBtn')?.addEventListener('click', () => applyRestState('long', $('longRestBtn')));
  $('newCharacterBtn')?.addEventListener('click', () => armInlineConfirm('resetHero', $('newCharacterBtn'), 'NEW CHARACTER', resetNewCharacter));
  $('clearSessionLogBtn')?.addEventListener('click', () => { sessionLog = []; renderSessionLog(); saveHero(false); });

  // Player Journal Note
  $('addPlayerNoteBtn')?.addEventListener('click', () => {
    const title = $('playerNoteTitle')?.value.trim(); const body = $('playerNoteBody')?.value.trim();
    if (!title && !body) return;
    journal.notes.unshift({ title: title || 'Party Note', category: $('playerNoteCategory')?.value || 'Party Clue', body: body || '' });
    $('playerNoteTitle').value = ''; $('playerNoteBody').value = '';
    saveJournal(); renderJournal(); showMessage('Party note saved!');
  });

  // Spells
  $('spellPreset')?.addEventListener('change', () => {
    const name = $('spellPreset').value;
    if (SPELL_PRESETS[name]) { $('spellName').value = name; $('spellLevel').value = SPELL_PRESETS[name].level; $('spellDice').value = SPELL_PRESETS[name].dice; $('spellDesc').value = SPELL_PRESETS[name].desc; if ($('spellConcentration')) $('spellConcentration').checked = !!SPELL_PRESETS[name].conc; }
  });
  $('addSpellBtn')?.addEventListener('click', () => {
    const name = $('spellName').value.trim(); if (!name) return;
    spells.push({ name, level: parseInt($('spellLevel').value, 10) || 0, dice: $('spellDice').value.trim(), desc: $('spellDesc').value.trim(), conc: !!$('spellConcentration')?.checked });
    $('spellName').value = ''; $('spellDice').value = ''; $('spellDesc').value = ''; if ($('spellConcentration')) $('spellConcentration').checked = false;
    renderSpells(); saveHero(false);
  });

  $('openLevelUpBtn')?.addEventListener('click', openLevelUpFlow);
  $('closeLevelUpModal')?.addEventListener('click', () => $('levelUpModal').style.display = 'none');
  $('closeItemModal')?.addEventListener('click', () => $('itemModal').style.display = 'none');
  $('npcImageInput')?.addEventListener('change', e => handleImg(e, 'npcPreview', url => pendingNpcImg = url));
  $('locImageInput')?.addEventListener('change', e => handleImg(e, 'locPreview', url => pendingLocImg = url));
  $('saveSheetBtn')?.addEventListener('click', () => saveHero(true));
  $('downloadBackupBtn')?.addEventListener('click', downloadBackup);
  $('loadBackupInput')?.addEventListener('change', loadBackupFile);

  $('addItemSelfBtn')?.addEventListener('click', () => { inventory.push(getFormItem()); renderInventory(); renderCombatWeapons(); saveHero(false); showMessage('Item added to Hero Sheet!'); });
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
    const ta = $('generatedForgeCode'); ta.select(); ta.setSelectionRange(0, 99999);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(ta.value).catch(() => document.execCommand('copy')); else document.execCommand('copy');
    showToast('CODE COPIED TO CLIPBOARD', 'long');
  });

  $('exportCharBtn')?.addEventListener('click', () => { $('exportCharOutput').value = encodePayload('character', getHeroData()); });
  $('importInput')?.addEventListener('input', updateImportPreview);
  $('importBtn')?.addEventListener('click', handleImport);

  try { roster = JSON.parse(localStorage.getItem(STORAGE_ROSTER) || 'null') || JSON.parse(localStorage.getItem(STORAGE_LEGACY_ROSTER) || '{}'); } catch (e) { roster = {}; }
  activeHeroId = localStorage.getItem(STORAGE_ACTIVE_ID) || Object.keys(roster)[0] || 'hero-1';
  if (!roster[activeHeroId]) roster[activeHeroId] = makeBlankHero(activeHeroId);
  saveRosterStorage(); renderRosterSelect(); loadHeroData(roster[activeHeroId]); syncDmLockGate();

  try { const savedJournal = localStorage.getItem(STORAGE_JOURNAL) || localStorage.getItem(STORAGE_LEGACY_JOURNAL); if (savedJournal) journal = JSON.parse(savedJournal); } catch (e) { journal = { npcs: [], locations: [], notes: [] }; }
  renderJournal();
});

function syncDmLockGate() { if ($('dmLockGate')) $('dmLockGate').style.display = dmUnlocked ? 'none' : 'block'; if ($('dmForgeContent')) $('dmForgeContent').style.display = dmUnlocked ? 'block' : 'none'; }

function makeBlankHero(id) {
  return {
    id, name: '', species: '', charClass: '', level: 1, bg: '', originFeat: '', inspiration: false,
    hpCurrent: 12, hpMax: 12, hpTemp: 0, ac: 14, speed: 30, hitDiceRemaining: 1, initScore: 0, combatRound: 1, activeConditions: [],
    coins: { cp: 0, sp: 0, ep: 0, gp: 10, pp: 0 }, deathSaves: { succ: [false, false, false], fail: [false, false, false] },
    activeConcentration: '', exhaustion: 0, attunement: [false, false, false],
    stats: { str: 15, dex: 12, con: 14, int: 10, wis: 11, cha: 8 },
    saveProfs: { str: false, dex: false, con: false, int: false, wis: false, cha: false },
    skillModes: {}, openAbilities: { str: false, dex: false, con: false, int: false, wis: false, cha: false },
    openFeatureGroups: { species: true, background: true, class: true, subclass: true },
    resources: [], speciesAncestry: 'Red', goliathAncestry: "Fire's Burn", speciesUses: {}, sessionLog: [],
    locks: { name: false, species: false, charClass: false, bg: false },
    inventory: [], features: [], classLevels: {}, subclasses: {}, spells: [], spellSlots: {},
    levelUpPending: false, levelUpNote: ''
  };
}

function renderRosterSelect() {
  const sel = $('rosterSelect'); if (!sel) return; sel.innerHTML = '';
  Object.keys(roster).forEach(id => {
    const h = roster[id]; const opt = document.createElement('option'); opt.value = id;
    opt.textContent = `${h.name || 'Unnamed Hero'} (Lvl ${h.level || 1}${h.charClass ? ' ' + h.charClass : ''})`;
    if (id === activeHeroId) opt.selected = true; sel.appendChild(opt);
  });
}

function deleteActiveSlot() {
  delete roster[activeHeroId]; const remainingIds = Object.keys(roster);
  activeHeroId = remainingIds.length === 0 ? 'hero-' + Date.now() : remainingIds[0];
  if (!roster[activeHeroId]) roster[activeHeroId] = makeBlankHero(activeHeroId);
  localStorage.setItem(STORAGE_ACTIVE_ID, activeHeroId); saveRosterStorage(); renderRosterSelect(); loadHeroData(roster[activeHeroId]); showMessage('Character slot deleted.');
}

function saveRosterCurrent() { roster[activeHeroId] = getHeroData(); saveRosterStorage(); }
function saveRosterStorage() { try { localStorage.setItem(STORAGE_ROSTER, JSON.stringify(roster)); } catch (e) {} }
function clearDeathSaves() { document.querySelectorAll('.ds-succ, .ds-fail').forEach(cb => cb.checked = false); }

function renderConditions() {
  const bar = $('conditionsBar'); if (!bar) return; bar.innerHTML = '';
  CONDITIONS_2024.forEach(cond => {
    const btn = document.createElement('button'); btn.type = 'button';
    btn.className = 'cond-chip' + (activeConditions.includes(cond) ? ' active' : '');
    btn.textContent = cond;
    btn.addEventListener('click', () => {
      if (activeConditions.includes(cond)) activeConditions = activeConditions.filter(c => c !== cond);
      else { activeConditions.push(cond); appendLog(`Condition active: ${cond}`); }
      renderConditions(); saveHero(false);
    });
    bar.appendChild(btn);
  });
}

function updateHitDiceUI() {
  const cls = $('charClass')?.value || 'Fighter'; const max = Math.max(1, parseInt($('charLevel')?.value, 10) || 1);
  hitDiceRemaining = Math.min(max, Math.max(0, hitDiceRemaining));
  if ($('hitDieType')) $('hitDieType').textContent = 'd' + (HIT_DICE_SIDES[cls] || 8);
  if ($('hitDiceDisplay')) $('hitDiceDisplay').textContent = `${hitDiceRemaining} / ${max}`;
}

function renderAbilityAccordions() {
  const grid = $('abilityAccordionGrid'); if (!grid) return;
  const prof = getProfBonus(); const pen = getExhaustionPenalty();
  if (!grid.children.length) {
    stats.forEach(s => {
      const card = document.createElement('div'); card.className = 'ability-card'; card.dataset.stat = s;
      const skillsForStat = SKILLS_2024.filter(([, st]) => st === s);
      card.innerHTML = `<div class="ability-card-top"><div class="ability-score-wrap"><label style="margin-bottom:0;">${s.toUpperCase()}<input type="number" id="${s}" value="10" /></label><span class="mod" id="${s}Mod">+0</span></div><button class="collapse-btn ability-toggle" type="button">[+]</button></div><div class="ability-drawer"><div class="skill-row save-row"><span class="skill-roll"></span><button class="mini-toggle save-toggle" type="button">P</button></div>${skillsForStat.map(([name]) => `<div class="skill-row" data-skill="${name}"><span class="skill-roll"></span><div class="skill-toggles"><button class="mini-toggle" data-m="prof" type="button">P</button><button class="mini-toggle exp" data-m="exp" type="button">E</button></div></div>`).join('')}</div>`;
      card.querySelector(`#${s}`)?.addEventListener('input', () => { renderAbilityAccordions(); renderSpeciesActions(); syncCombatStrip(); saveHero(false); });
      card.querySelector('.ability-toggle')?.addEventListener('click', () => { openAbilities[s] = !openAbilities[s]; renderAbilityAccordions(); saveHero(false); });
      card.querySelector('.save-row .mini-toggle')?.addEventListener('click', () => { saveProfs[s] = !saveProfs[s]; renderAbilityAccordions(); saveHero(false); });
      card.querySelectorAll('.skill-row[data-skill]').forEach(row => {
        const skillName = row.dataset.skill;
        row.querySelectorAll('.mini-toggle').forEach(btn => btn.addEventListener('click', () => { const target = btn.dataset.m; skillModes[skillName] = skillModes[skillName] === target ? 'none' : target; renderAbilityAccordions(); saveHero(false); }));
      });
      grid.appendChild(card);
    });
  }
  stats.forEach(s => {
    const card = grid.querySelector(`.ability-card[data-stat="${s}"]`); if (!card) return;
    card.classList.toggle('open', !!openAbilities[s]);
    const toggle = card.querySelector('.ability-toggle'); if (toggle) toggle.textContent = openAbilities[s] ? '[-]' : '[+]';
    const mod = getMod(s) - pen; const modEl = card.querySelector(`#${s}Mod`); if (modEl) modEl.textContent = (mod >= 0 ? '+' : '') + mod;
    const saveBonus = getMod(s) + (saveProfs[s] ? prof : 0) - pen;
    const saveRoll = card.querySelector('.save-row .skill-roll');
    if (saveRoll) { saveRoll.innerHTML = `${s.toUpperCase()} Save: <strong>${saveBonus >= 0 ? '+' : ''}${saveBonus}</strong>`; saveRoll.onclick = () => openQuickRoll(`${s.toUpperCase()} Saving Throw`, saveBonus); }
    card.querySelector('.save-toggle')?.classList.toggle('active', !!saveProfs[s]);
    card.querySelectorAll('.skill-row[data-skill]').forEach(row => {
      const skillName = row.dataset.skill; const mode = skillModes[skillName] || 'none';
      const bonus = getMod(s) + (mode === 'prof' ? prof : mode === 'exp' ? prof * 2 : 0) - pen;
      const rollEl = row.querySelector('.skill-roll');
      if (rollEl) { rollEl.innerHTML = `${skillName}: <strong>${bonus >= 0 ? '+' : ''}${bonus}</strong>`; rollEl.onclick = () => openQuickRoll(`${skillName} Check`, bonus); }
      row.querySelector('[data-m="prof"]')?.classList.toggle('active', mode === 'prof' || mode === 'exp');
      row.querySelector('[data-m="exp"]')?.classList.toggle('active', mode === 'exp');
    });
  });
}

function renderCombatWeapons() {
  const el = $('combatWeaponsList'); if (!el) return;
  const weapons = inventory.map((item, idx) => ({ item, idx })).filter(({ item }) => item.type === 'Weapon');
  if (!weapons.length) { el.innerHTML = '<p class="hint">No weapons in inventory yet. Add a Weapon in DM Forge to see quick-attack cards here.</p>'; return; }
  el.innerHTML = '';
  weapons.forEach(({ item, idx }) => {
    const masteryNote = item.mastery && item.mastery !== 'None' ? MASTERY_RULES[item.mastery] || item.mastery : '';
    const card = document.createElement('div'); card.className = 'journal-card';
    card.innerHTML = `<div class="card-header"><strong>${item.name}</strong>${item.equipped ? '<span class="badge equipped">EQUIPPED</span>' : ''}</div><div class="item-meta">${item.stat || 'No dice'}${item.mastery && item.mastery !== 'None' ? ` • ${item.mastery}` : ''}</div>${masteryNote ? `<div class="hint">${masteryNote}</div>` : ''}<button class="rpg-btn primary" type="button">OPEN ATTACK DECK</button>`;
    card.querySelector('button').addEventListener('click', () => openItemPopup(item, idx));
    el.appendChild(card);
  });
}

// ==================== SPECIES ACTION DECK ====================
function getSpeciesActionDefs() {
  const sp = $('charSpecies')?.value || ''; const lvl = Math.max(1, parseInt($('charLevel')?.value, 10) || 1);
  const prof = getProfBonus(); const dc = 8 + getMod('con') + prof; const defs = [];
  if (sp === 'Dragonborn') {
    const anc = DRAGONBORN_ANCESTRY[speciesAncestry] || DRAGONBORN_ANCESTRY.Red; const diceCount = getBreathDiceCount(lvl);
    defs.push({ key: 'breath', name: `Breath Weapon (${anc.dmgType})`, max: prof, reset: 'long', meta: `${diceCount}d10 ${anc.dmgType} • DC ${dc} ${anc.save} • 15-ft Cone / 30-ft Line`, actionLabel: 'ROLL BREATH', onUse: () => animateDiceRoll(diceCount, 10, 0, `${speciesAncestry} Breath (${anc.dmgType})`) });
    if (lvl >= 5) defs.push({ key: 'flight', name: 'Draconic Flight', max: 1, reset: 'long', meta: 'Bonus Action • Fly Speed = Speed for 10 min', actionLabel: 'ACTIVATE FLIGHT', onUse: () => { appendLog('Activated Draconic Flight'); showMessage('Draconic Flight active for 10 minutes!'); } });
  } else if (sp === 'Aasimar') {
    defs.push({ key: 'healingHands', name: 'Healing Hands', max: 1, reset: 'long', meta: `Magic Action • Heal ${prof}d4 HP`, actionLabel: 'ROLL HEAL', onUse: () => { const heal = Array.from({ length: prof }, () => Math.floor(Math.random() * 4) + 1).reduce((a, b) => a + b, 0); const maxHp = parseInt($('hpMax')?.value, 10) || 12; const curHp = parseInt($('hpCurrent')?.value, 10) || 0; if ($('hpCurrent')) $('hpCurrent').value = Math.min(maxHp, curHp + heal); if (curHp + heal > 0) clearDeathSaves(); appendLog(`Healing Hands +${heal} HP`); syncCombatStrip(); animateDiceRoll(prof, 4, 0, 'Healing Hands'); } });
    if (lvl >= 3) defs.push({ key: 'revelation', name: 'Celestial Revelation', max: 1, reset: 'long', meta: `Bonus Action • +${prof} dmg/turn (1 min)`, actionLabel: 'ROLL BONUS DMG', onUse: () => animateDiceRoll(1, prof === 2 ? 4 : prof, 0, 'Celestial Revelation') });
  } else if (sp === 'Orc') {
    defs.push({ key: 'adrenaline', name: 'Adrenaline Rush', max: prof, reset: 'short', meta: `Bonus Action • Dash + ${prof} Temp HP`, actionLabel: 'GAIN TEMP HP', onUse: () => { const curTemp = parseInt($('hpTemp')?.value, 10) || 0; if ($('hpTemp')) $('hpTemp').value = Math.max(curTemp, prof); appendLog(`Adrenaline Rush +${prof} Temp HP`); syncCombatStrip(); showMessage(`Adrenaline Rush: Dashed & set Temp HP to at least ${prof}!`); } });
    defs.push({ key: 'relentless', name: 'Relentless Endurance', max: 1, reset: 'long', meta: 'Drop to 1 HP instead of 0 HP', actionLabel: 'SET 1 HP', onUse: () => { if ($('hpCurrent') && (parseInt($('hpCurrent').value, 10) || 0) <= 0) $('hpCurrent').value = 1; clearDeathSaves(); appendLog('Relentless Endurance -> 1 HP'); syncCombatStrip(); showMessage('Relentless Endurance triggered: standing at 1 HP!'); } });
  } else if (sp === 'Goliath') {
    const g = GOLIATH_ANCESTRY[goliathAncestry] || GOLIATH_ANCESTRY["Fire's Burn"];
    defs.push({ key: 'giantAncestry', name: `Giant Ancestry: ${goliathAncestry}`, max: prof, reset: 'long', meta: `${g.dice} • ${g.desc}`, actionLabel: 'ROLL BOON', onUse: () => animateDiceRoll(1, parseInt(g.dice.slice(1), 10) || 10, g.modStat ? getMod(g.modStat) : 0, goliathAncestry) });
    if (lvl >= 5) defs.push({ key: 'largeForm', name: 'Large Form', max: 1, reset: 'long', meta: 'Bonus Action • Large size, Adv on STR checks (10 min)', actionLabel: 'ROLL STR CHECK', onUse: () => animateDiceRoll(1, 20, getMod('str') - getExhaustionPenalty(), 'Large Form STR Check') });
  } else if (sp === 'Gnome') {
    defs.push({ key: 'speakAnimals', name: 'Speak With Animals', max: prof, reset: 'long', meta: 'Free casts/Long Rest', actionLabel: 'CAST UTILITY', onUse: () => showMessage('Speak With Animals cast without a slot!') });
  } else if (sp === 'Halfling') {
    defs.push({ key: 'luckReroll', name: 'Luck Reroll', max: 1, reset: 'manual', meta: 'Reroll a d20 Test after rolling a 1', actionLabel: 'ROLL d20', onUse: () => animateDiceRoll(1, 20, -getExhaustionPenalty(), 'Halfling Luck Reroll') });
  } else if (sp === 'Dwarf') {
    defs.push({ key: 'stonecunning', name: 'Stonecunning Check', max: 1, reset: 'manual', meta: 'Bonus Action • Tremorsense 60 ft on stone', actionLabel: 'ROLL CHECK', onUse: () => animateDiceRoll(1, 20, prof - getExhaustionPenalty(), 'Stonecunning') });
  } else if (sp === 'Human') {
    defs.push({ key: 'resourceful', name: 'Resourceful Inspiration', max: 1, reset: 'long', meta: 'Auto-grants Heroic Inspiration on Long Rest', actionLabel: 'GRANT INSP', onUse: () => { if ($('charInspiration')) $('charInspiration').checked = true; syncCombatStrip(); showMessage('Heroic Inspiration granted!'); } });
  }
  return defs;
}

function renderSpeciesActions() {
  const box = $('speciesActionsBox'); const bar = $('speciesAncestryBar'); const list = $('speciesActionsList'); if (!box || !list) return;
  const sp = $('charSpecies')?.value || ''; const defs = getSpeciesActionDefs(); box.style.display = sp && defs.length ? 'block' : 'none';
  if (bar) {
    if (sp === 'Dragonborn') {
      bar.style.display = 'grid'; bar.innerHTML = `<label>Dragonborn Ancestry<select id="dragonAncestrySel">${Object.keys(DRAGONBORN_ANCESTRY).map(k => `<option value="${k}" ${k === speciesAncestry ? 'selected' : ''}>${k} (${DRAGONBORN_ANCESTRY[k].dmgType})</option>`).join('')}</select></label>`;
      $('dragonAncestrySel')?.addEventListener('change', e => { speciesAncestry = e.target.value; renderSpeciesActions(); saveHero(false); });
    } else if (sp === 'Goliath') {
      bar.style.display = 'grid'; bar.innerHTML = `<label>Giant Ancestry Boon<select id="goliathAncestrySel">${Object.keys(GOLIATH_ANCESTRY).map(k => `<option value="${k}" ${k === goliathAncestry ? 'selected' : ''}>${k}</option>`).join('')}</select></label>`;
      $('goliathAncestrySel')?.addEventListener('change', e => { goliathAncestry = e.target.value; renderSpeciesActions(); saveHero(false); });
    } else { bar.style.display = 'none'; bar.innerHTML = ''; }
  }
  list.innerHTML = '';
  defs.forEach(def => {
    if (speciesUses[def.key] === undefined) speciesUses[def.key] = def.max;
    const rem = Math.min(def.max, speciesUses[def.key]); const card = document.createElement('div'); card.className = 'journal-card';
    card.innerHTML = `<div class="card-header"><strong>${def.name}</strong><span class="badge">${rem}/${def.max}</span></div><div class="hint">${def.meta}</div><div class="btn-row"><button class="rpg-btn primary use-sp-btn" type="button" ${rem <= 0 && def.reset !== 'manual' ? 'disabled' : ''}>${def.actionLabel}</button><button class="rpg-btn mini ref-sp-btn" type="button">RESET</button></div>`;
    card.querySelector('.use-sp-btn')?.addEventListener('click', () => {
      if (def.reset !== 'manual') { if (rem <= 0) return; speciesUses[def.key] = rem - 1; }
      $('itemModalTitle').textContent = `[ ${def.name.toUpperCase()} ]`; $('itemModalDetails').textContent = def.meta; $('itemModalActions').innerHTML = ''; $('diceRollArea').style.display = 'none'; $('itemModal').style.display = 'flex';
      def.onUse(); renderSpeciesActions(); saveHero(false);
    });
    card.querySelector('.ref-sp-btn')?.addEventListener('click', () => { speciesUses[def.key] = def.max; renderSpeciesActions(); saveHero(false); });
    list.appendChild(card);
  });
}

function openQuickRoll(label, mod) {
  $('itemModalTitle').textContent = `[ ${label.toUpperCase()} ]`; $('itemModalDetails').textContent = `d20 ${mod >= 0 ? '+' : ''}${mod} (includes Exhaustion penalty if active)`; $('itemModalActions').innerHTML = ''; $('itemModal').style.display = 'flex'; animateDiceRoll(1, 20, mod, label);
}

function renderResources() {
  const el = $('resourcesList'); if (!el) return; el.innerHTML = resources.length ? '' : '<p class="hint">No custom class resources yet.</p>';
  resources.forEach((r, idx) => {
    const div = document.createElement('div'); div.className = 'journal-card';
    div.innerHTML = `<div class="card-header"><strong>${r.name}</strong><button class="rpg-btn danger">X</button></div><div><span class="badge">Reset: ${r.reset}</span></div><div class="counter-controls"><button class="rpg-btn mini dec" type="button">-</button><strong>${r.current} / ${r.max}</strong><button class="rpg-btn mini inc" type="button">+</button></div>`;
    div.querySelector('.danger').addEventListener('click', () => { resources.splice(idx, 1); renderResources(); saveHero(false); });
    div.querySelector('.dec').addEventListener('click', () => { r.current = Math.max(0, r.current - 1); renderResources(); saveHero(false); });
    div.querySelector('.inc').addEventListener('click', () => { r.current = Math.min(r.max, r.current + 1); renderResources(); saveHero(false); });
    el.appendChild(div);
  });
}

function renderConcentration() {
  const bar = $('concentrationBanner'); const txt = $('activeConcentrationText'); if (!bar || !txt) return;
  txt.textContent = activeConcentration || 'None'; bar.classList.toggle('active', !!activeConcentration);
}

function applyLevel1Spellcasting(cls) {
  if (PHB_2024_FULL_CASTERS.includes(cls)) spellSlots['1'] = { max: Math.max(spellSlots['1']?.max || 0, 2), used: 0 };
  else if (PHB_2024_PACT_CASTERS.includes(cls)) spellSlots['1'] = { max: Math.max(spellSlots['1']?.max || 0, 1), used: 0 };
}

function syncCreatorState() {
  const nameVal = $('charName')?.value.trim() || '', speciesVal = $('charSpecies')?.value || '', classVal = $('charClass')?.value || '', bgVal = $('charBg')?.value || '';
  if ($('charName')) { $('charName').disabled = locks.name && !!nameVal; if ($('unlockNameBtn')) $('unlockNameBtn').style.display = $('charName').disabled ? 'inline-block' : 'none'; }
  if ($('charSpecies')) { $('charSpecies').disabled = locks.species && !!speciesVal; if ($('unlockSpeciesBtn')) $('unlockSpeciesBtn').style.display = $('charSpecies').disabled ? 'inline-block' : 'none'; }
  if ($('charClass')) { $('charClass').disabled = locks.charClass && !!classVal; if ($('unlockClassBtn')) $('unlockClassBtn').style.display = $('charClass').disabled ? 'inline-block' : 'none'; }
  if ($('charBg')) { $('charBg').disabled = locks.bg && !!bgVal; if ($('unlockBgBtn')) $('unlockBgBtn').style.display = $('charBg').disabled ? 'inline-block' : 'none'; }
  const isComplete = !!(nameVal && speciesVal && classVal && bgVal);
  if ($('creatorBox')) $('creatorBox').style.display = isComplete && !creatorOverrideOpen ? 'none' : 'block';
  if ($('profileSummaryBox')) $('profileSummaryBox').style.display = isComplete ? 'block' : 'none';
  updateDropdownInfo(); updateProfileSummary(); syncTabVisibility();
}

function updateProfileSummary() {
  const name = $('charName')?.value.trim() || 'Unnamed Hero', sp = $('charSpecies')?.value || 'No Species', cls = $('charClass')?.value || 'No Class', bg = $('charBg')?.value || 'No Background', lvl = parseInt($('charLevel')?.value, 10) || 1, feat = $('charOriginFeat')?.value.trim();
  if ($('profileTitle')) $('profileTitle').textContent = `[ ${name.toUpperCase()} — LVL ${lvl} ]`;
  if ($('profileSubtitle')) $('profileSubtitle').textContent = `${sp} • ${cls} • ${bg}${feat ? ` • Origin Feat: ${feat}` : ''}`;
  renderClassSummary(); renderSubclassAssignRow(cls, lvl);
}

function renderSubclassAssignRow(cls, lvl) {
  const row = $('subclassAssignRow'); const sel = $('profileSubclassSelect'); const hint = $('profileSubclassHint');
  if (!row || !sel) return;
  const subs = SUBCLASSES_2024[cls];
  if (!subs || lvl < 3) { row.style.display = 'none'; return; }
  row.style.display = 'grid'; const current = subclasses[cls] || '';
  sel.innerHTML = `<option value="">-- Choose Subclass --</option>` + Object.keys(subs).map(k => `<option value="${k}" ${k === current ? 'selected' : ''}>${k}</option>`).join('');
  if (hint) hint.textContent = current ? subs[current] : 'Select a 2024 subclass.';
  sel.onchange = () => {
    const picked = sel.value; subclasses[cls] = picked;
    features = features.filter(f => !f.startsWith('[Subclass:'));
    if (picked) features.push(`[Subclass: ${picked}] ${subs[picked]}`);
    renderFeatures(); updateProfileSummary(); syncTabVisibility(); saveHero(false);
  };
}

function resetNewCharacter() {
  const fresh = makeBlankHero(activeHeroId); roster[activeHeroId] = fresh; journal = { npcs: [], locations: [], notes: [] };
  localStorage.removeItem(STORAGE_JOURNAL); loadHeroData(fresh); renderRosterSelect(); renderJournal(); saveRosterStorage(); showMessage('Started fresh! Character & journal reset.');
}

// ==================== CENTRALIZED REST STATE ====================
function resetSpeciesUsesForRest(type) {
  getSpeciesActionDefs().forEach(def => {
    if (type === 'short' && def.reset === 'short') speciesUses[def.key] = def.max;
    if (type === 'long' && (def.reset === 'short' || def.reset === 'long')) speciesUses[def.key] = def.max;
  });
}

function applyRestState(type, btn) {
  if (btn) { btn.classList.remove('rest-pressed'); void btn.offsetWidth; btn.classList.add('rest-pressed'); setTimeout(() => btn.classList.remove('rest-pressed'), 400); }
  const vitalsBox = $('combatVitalsBox');
  if (vitalsBox) { const cls = type === 'long' ? 'vitals-flash-long' : 'vitals-flash-short'; vitalsBox.classList.remove('vitals-flash-short', 'vitals-flash-long'); void vitalsBox.offsetWidth; vitalsBox.classList.add(cls); setTimeout(() => vitalsBox.classList.remove(cls), 1150); }
  if (type === 'short') {
    const cls = $('charClass')?.value || 'Fighter'; const sides = HIT_DICE_SIDES[cls] || 8; const avg = HIT_DICE_AVG[cls] || 5;
    const diceToSpend = Math.min(hitDiceRemaining, parseInt($('shortRestDiceCount')?.value, 10) || 1);
    const mode = $('shortRestMode')?.value || 'roll';
    let extra = '';
    if (diceToSpend > 0) {
      hitDiceRemaining -= diceToSpend; let totalHeal = 0; const rolls = [];
      for (let i = 0; i < diceToSpend; i++) { const r = mode === 'avg' ? avg : Math.floor(Math.random() * sides) + 1; rolls.push(r); totalHeal += Math.max(1, r + getMod('con')); }
      const cur = parseInt($('hpCurrent').value, 10) || 0; const max = parseInt($('hpMax').value, 10) || 12;
      $('hpCurrent').value = Math.min(max, cur + totalHeal); if (cur + totalHeal > 0) clearDeathSaves();
      extra = ` Spent ${diceToSpend}d${sides} (${rolls.join('+')}) + CON = +${totalHeal} HP.`;
    } else extra = ' No Hit Dice left.';
    resources.forEach(r => { if (r.reset === 'short') r.current = r.max; });
    resetSpeciesUsesForRest('short');
    if (cls === 'Warlock' || classLevels.Warlock) { Object.keys(spellSlots).forEach(k => spellSlots[k].used = 0); extra += ' Pact slots restored!'; }
    appendLog(`Short Rest.${extra}`); syncActiveHeroUI(); saveHero(false); showToast('SHORT REST COMPLETE', 'short'); showMessage(`Short Rest:${extra}`);
  } else {
    Object.keys(spellSlots).forEach(k => spellSlots[k].used = 0);
    if ($('hpCurrent') && $('hpMax')) $('hpCurrent').value = $('hpMax').value;
    if ($('hpTemp')) $('hpTemp').value = 0; clearDeathSaves();
    const lvl = Math.max(1, parseInt($('charLevel').value, 10) || 1);
    hitDiceRemaining = Math.min(lvl, hitDiceRemaining + Math.max(1, Math.floor(lvl / 2)));
    resources.forEach(r => { if (r.reset === 'long' || r.reset === 'short') r.current = r.max; });
    resetSpeciesUsesForRest('long'); combatRound = 1; activeConditions = [];
    if ($('roundDisplay')) $('roundDisplay').textContent = combatRound;
    if ($('charSpecies')?.value === 'Human' && $('charInspiration')) $('charInspiration').checked = true;
    const checkedBoxes = Array.from(document.querySelectorAll('#exhaustionBoxes input:checked'));
    if (checkedBoxes.length > 0) { checkedBoxes[checkedBoxes.length - 1].checked = false; updateExhaustion(); }
    appendLog('Long Rest: Full HP, slots, Hit Dice, species charges, -1 Exhaustion.');
    syncActiveHeroUI(); saveHero(false); showToast('LONG REST: FULL HP & SLOTS', 'long'); showMessage('Long Rest complete!');
  }
}

// ==================== LEVEL UP & RESOURCE SCALING ====================
function scaleResourcesForLevel(cls, newClassLvl) {
  const prof = Math.ceil(newClassLvl / 4) + 1;
  resources.forEach(r => {
    if (cls === 'Barbarian' && r.name === 'Rage') { r.max = newClassLvl >= 17 ? 6 : newClassLvl >= 12 ? 5 : newClassLvl >= 6 ? 4 : 3; r.current = r.max; }
    if (cls === 'Monk' && r.name === 'Focus Points') { r.max = Math.max(r.max, newClassLvl); r.current = r.max; }
    if (cls === 'Sorcerer' && r.name === 'Sorcery Points') { r.max = Math.max(r.max, newClassLvl); r.current = r.max; }
    if (cls === 'Bard' && r.name === 'Bardic Inspiration') { r.max = Math.max(r.max, getMod('cha') || prof); r.current = r.max; }
  });
}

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
  if (PHB_2024_FULL_CASTERS.includes(cls)) {
    const slotLvl = Math.min(9, Math.ceil(newClassLvl / 2)); const key = String(slotLvl);
    if (!spellSlots[key]) spellSlots[key] = { max: 0, used: 0 };
    spellSlots[key].max = Math.min(4, spellSlots[key].max + 1);
    if (slotLvl === 1 && newClassLvl === 1) spellSlots['1'].max = Math.max(2, spellSlots['1'].max);
  } else if (PHB_2024_PACT_CASTERS.includes(cls)) {
    if (!spellSlots['1']) spellSlots['1'] = { max: 1, used: 0 };
    else spellSlots['1'].max = Math.min(4, Math.max(spellSlots['1'].max, newClassLvl >= 2 ? 2 : 1));
  }
}
function openLevelUpFlow() {
  const body = $('levelUpFlowBody'); const currentClass = $('charClass').value || 'Fighter'; const totalLvl = (parseInt($('charLevel').value, 10) || 1) + 1;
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
  const hpGain = Math.max(1, (HIT_DICE_AVG[targetClass] || 5) + getMod('con')); const perks = getLevelPerks(targetClass, newClassLvl);
  const needsSubclass = newClassLvl === 3 && !subclasses[targetClass];
  let subclassHtml = '';
  if (needsSubclass && SUBCLASSES_2024[targetClass]) {
    const subOpts = Object.keys(SUBCLASSES_2024[targetClass]).map(sc => `<option value="${sc}">${sc}</option>`).join('');
    subclassHtml = `<div class="flow-node" style="border-color: var(--green);"><strong>★ CHOOSE YOUR ${targetClass.toUpperCase()} SUBCLASS:</strong><select id="subclassSelect" style="width:100%;">${subOpts}</select><p id="subclassDescPreview" class="hint" style="margin-top:6px;"></p></div>`;
  }
  const container = isMulti ? $('flowStep3') : $('flowStep2');
  container.innerHTML = `<div class="flow-node"><strong>STEP ${isMulti ? 3 : 2}: Confirm ${targetClass} ${newClassLvl} (Total Lvl ${newTotalLvl})</strong><ul style="margin: 8px 0 8px 18px;"><li><strong>Max HP:</strong> +${hpGain} HP</li>${perks.map(p => `<li>${p}</li>`).join('')}</ul>${subclassHtml}<button id="confirmLevelUpBtn" class="rpg-btn primary">APPLY TO CHARACTER SHEET</button></div>`;
  if (needsSubclass && $('subclassSelect')) {
    const updateSubDesc = () => { $('subclassDescPreview').textContent = SUBCLASSES_2024[targetClass][$('subclassSelect').value] || ''; };
    $('subclassSelect').addEventListener('change', updateSubDesc); updateSubDesc();
  }
  $('confirmLevelUpBtn').addEventListener('click', () => {
    const prevPrimary = $('charClass').value || 'Fighter';
    if (Object.keys(classLevels).length === 0) classLevels[prevPrimary] = parseInt($('charLevel').value, 10) || 1;
    classLevels[targetClass] = newClassLvl; $('charLevel').value = newTotalLvl; hitDiceRemaining = newTotalLvl;
    $('hpMax').value = (parseInt($('hpMax').value, 10) || 0) + hpGain; $('hpCurrent').value = (parseInt($('hpCurrent').value, 10) || 0) + hpGain;
    perks.forEach(p => features.push(`[${targetClass} ${newClassLvl}] ${p}`));
    if (needsSubclass && $('subclassSelect')) {
      const pickedSub = $('subclassSelect').value; subclasses[targetClass] = pickedSub;
      features.push(`[Subclass: ${pickedSub}] ${SUBCLASSES_2024[targetClass][pickedSub]}`);
      if ((SUBCLASS_SPELLCASTERS[targetClass] || []).includes(pickedSub) && !spellSlots['1']) spellSlots['1'] = { max: 2, used: 0 };
    }
    updateSlotsForClassLevel(targetClass, newClassLvl); scaleResourcesForLevel(targetClass, newClassLvl);
    levelUpPending = false; levelUpNote = ''; $('levelUpBanner').style.display = 'none'; $('levelUpModal').style.display = 'none';
    appendLog(`Leveled up to ${newTotalLvl} (${targetClass} ${newClassLvl})`);
    updateMods(); updateProfileSummary(); renderFeatures(); renderSpeciesActions(); renderResources(); syncTabVisibility(); saveHero(false);
    showMessage(`Level Up complete! Welcome to Level ${newTotalLvl}.`);
  });
}

// ==================== FEATURES, ITEMS & DICE ====================
function classifyFeature(t) { return /^\[Subclass:/i.test(t) ? 'subclass' : /^\[Species:/i.test(t) ? 'species' : /^\[Background:/i.test(t) ? 'background' : 'class'; }
function getFeatureExplanation(t) {
  const sm = t.match(/^\[Subclass:\s*([^\]]+)\]\s*(.+)$/); if (sm) return { title: sm[1].toUpperCase(), detail: `2024 PHB Subclass Perk: ${sm[2]}` };
  const clean = t.replace(/^\[[^\]]+\]\s*/, '').trim(); const title = clean.split('(')[0].trim();
  const mk = Object.keys(PHB_FEATURE_EXPLANATIONS).find(k => clean.toLowerCase().includes(k.toLowerCase()));
  if (mk) return { title: title.toUpperCase(), detail: `${clean} — ${PHB_FEATURE_EXPLANATIONS[mk]}` };
  if (clean.includes('Origin Feat:')) return { title: title.toUpperCase(), detail: `${clean} — 2024 PHB Background Origin Feat.` };
  return { title: title.toUpperCase(), detail: `${clean} — 2024 PHB progression feature.` };
}
function openFeaturePopup(t) {
  const info = getFeatureExplanation(t); $('itemModalTitle').textContent = `[ ${info.title} ]`; $('itemModalDetails').textContent = info.detail; $('diceRollArea').style.display = 'none';
  const actions = $('itemModalActions'); actions.innerHTML = '';
  const btn = document.createElement('button'); btn.className = 'rpg-btn primary'; btn.textContent = 'ROLL d20 CHECK';
  btn.addEventListener('click', () => animateDiceRoll(1, 20, getProfBonus() - getExhaustionPenalty(), `${info.title} (+Prof)`));
  actions.appendChild(btn); $('itemModal').style.display = 'flex';
}
function renderFeatures() {
  const container = $('featuresGroupedContainer'); if (!container) return;
  const groups = { species: [], background: [], class: [], subclass: [] };
  features.forEach((f, idx) => groups[classifyFeature(f)].push({ text: f, idx }));
  const labels = { species: 'SPECIES TRAITS', background: 'BACKGROUND & ORIGIN FEAT', class: 'CLASS FEATURES', subclass: 'SUBCLASS PERKS' };
  container.innerHTML = '';
  Object.keys(labels).forEach(key => {
    const grp = document.createElement('div'); const isCollapsed = !openFeatureGroups[key]; grp.className = 'feature-group' + (isCollapsed ? ' collapsed' : '');
    grp.innerHTML = `<div class="feature-group-header"><h3>[ ${labels[key]} (${groups[key].length}) ]</h3><button class="collapse-btn" type="button">${isCollapsed ? '[+]' : '[-]'}</button></div><div class="feature-group-body"><ul class="item-list"></ul></div>`;
    grp.querySelector('.feature-group-header').addEventListener('click', () => { openFeatureGroups[key] = !openFeatureGroups[key]; renderFeatures(); saveHero(false); });
    const ul = grp.querySelector('ul');
    if (!groups[key].length) ul.innerHTML = '<li class="hint">None yet.</li>';
    else groups[key].forEach(entry => {
      const li = document.createElement('li'); li.className = 'item-card';
      li.innerHTML = `<span>${entry.text} <span class="item-meta no-print">[Click for PHB info]</span></span><button class="rpg-btn danger no-print">X</button>`;
      li.addEventListener('click', () => openFeaturePopup(entry.text));
      li.querySelector('button').addEventListener('click', e => { e.stopPropagation(); features.splice(entry.idx, 1); renderFeatures(); syncTabVisibility(); saveHero(false); });
      ul.appendChild(li);
    });
    container.appendChild(grp);
  });
}

function openItemPopup(item, idx) {
  $('itemModalTitle').textContent = `[ ${item.name.toUpperCase()} ]`;
  const mastery = item.mastery && item.mastery !== 'None' ? ` | Mastery: ${item.mastery} (${MASTERY_RULES[item.mastery] || ''})` : '';
  $('itemModalDetails').textContent = `${item.type}${mastery} — ${item.stat || 'No stat'} ${item.desc ? '| ' + item.desc : ''}`;
  $('diceRollArea').style.display = 'none';
  const actions = $('itemModalActions'); actions.innerHTML = '';
  if (item.type === 'Weapon') {
    const eqBtn = document.createElement('button'); eqBtn.className = 'rpg-btn'; eqBtn.textContent = item.equipped ? 'UNEQUIP' : 'EQUIP';
    eqBtn.addEventListener('click', () => { item.equipped = !item.equipped; renderInventory(); renderCombatWeapons(); saveHero(false); $('itemModal').style.display = 'none'; });
    const atkBtn = document.createElement('button'); atkBtn.className = 'rpg-btn primary'; atkBtn.textContent = 'ATTACK (d20)';
    atkBtn.addEventListener('click', () => animateDiceRoll(1, 20, Math.max(getMod('str'), getMod('dex')) + getProfBonus() - getExhaustionPenalty(), `${item.name} Attack`));
    const dmgBtn = document.createElement('button'); dmgBtn.className = 'rpg-btn accent'; dmgBtn.textContent = 'ROLL DAMAGE';
    dmgBtn.addEventListener('click', () => { const p = parseDiceString(item.stat) || { count: 1, sides: 6, bonus: 0 }; animateDiceRoll(p.count, p.sides, p.bonus + Math.max(getMod('str'), getMod('dex')), `${item.name} Damage`); });
    actions.append(eqBtn, atkBtn, dmgBtn);
  } else if (item.type === 'Consumable') {
    const useBtn = document.createElement('button'); useBtn.className = 'rpg-btn primary'; useBtn.textContent = 'USE / CONSUME';
    useBtn.addEventListener('click', () => { const p = parseDiceString(item.stat); if (p) animateDiceRoll(p.count, p.sides, p.bonus, `Using ${item.name}`); else { inventory.splice(idx, 1); renderInventory(); renderCombatWeapons(); saveHero(false); $('itemModal').style.display = 'none'; showMessage(`Used ${item.name}!`); } });
    actions.appendChild(useBtn);
  } else {
    const inspectBtn = document.createElement('button'); inspectBtn.className = 'rpg-btn primary'; inspectBtn.textContent = 'ROLL d20 CHECK';
    inspectBtn.addEventListener('click', () => animateDiceRoll(1, 20, -getExhaustionPenalty(), `${item.name} Check`));
    actions.appendChild(inspectBtn);
  }
  $('itemModal').style.display = 'flex';
}
function parseDiceString(str) { if (!str) return null; const m = str.match(/(\d+)d(\d+)(?:\s*\+\s*(\d+))?/i); return m ? { count: +m[1], sides: +m[2], bonus: m[3] ? +m[3] : 0 } : null; }
function animateDiceRoll(count, sides, modifier, label) {
  const area = $('diceRollArea'); const anim = $('diceAnimation'); const resText = $('diceResultText'); const breakdown = $('diceBreakdown');
  area.style.display = 'block'; anim.classList.add('rolling'); resText.textContent = 'ROLLING...'; breakdown.textContent = label;
  let ticks = 0;
  const interval = setInterval(() => {
    anim.textContent = `[ ${Math.floor(Math.random() * sides) + 1} ]`;
    if (++ticks >= 8) {
      clearInterval(interval); anim.classList.remove('rolling');
      const rolls = []; let sum = 0; for (let i = 0; i < count; i++) { const r = Math.floor(Math.random() * sides) + 1; rolls.push(r); sum += r; }
      const total = sum + modifier;
      anim.textContent = sides === 20 && rolls[0] === 20 ? '★ 20 ★' : `[ ${sum} ]`;
      resText.textContent = `TOTAL: ${total}`;
      breakdown.textContent = `${label}: Dice (${rolls.join(' + ')}) ${modifier >= 0 ? '+ ' + modifier : '- ' + Math.abs(modifier)}`;
      appendLog(`${label} -> ${total}`); saveHero(false);
    }
  }, 85);
}

// ==================== RENDERERS & STORAGE ====================
function renderClassSummary() { const bar = $('classSummaryBar'); if (!bar) return; const keys = Object.keys(classLevels); if (!keys.length) { bar.style.display = 'none'; return; } bar.textContent = 'Classes: ' + keys.map(k => `${k} ${classLevels[k]}${subclasses[k] ? ` (${subclasses[k]})` : ''}`).join(' / '); bar.style.display = 'block'; }
function renderSpellSlots() {
  const container = $('spellSlotsContainer'); if (!container) return; const keys = Object.keys(spellSlots).sort((a, b) => Number(a) - Number(b));
  if (!keys.length) { container.innerHTML = '<p class="hint">No spell slots yet.</p>'; return; } container.innerHTML = '';
  keys.forEach(lvl => {
    const slot = spellSlots[lvl]; const row = document.createElement('div'); row.className = 'slot-row'; row.innerHTML = `<strong>Level ${lvl} Slots</strong>`;
    const pips = document.createElement('div'); pips.className = 'slot-pips';
    for (let i = 0; i < slot.max; i++) { const pip = document.createElement('div'); pip.className = 'slot-pip' + (i < slot.used ? ' used' : ''); pip.addEventListener('click', () => { if (i < slot.used) slot.used--; else slot.used++; renderSpellSlots(); saveHero(false); }); pips.appendChild(pip); }
    row.appendChild(pips); container.appendChild(row);
  });
}
function renderSpells() {
  const list = $('spellList'); if (!list) return; list.innerHTML = spells.length ? '' : '<p class="hint">No spells added yet.</p>';
  spells.forEach((sp, idx) => {
    const div = document.createElement('div'); div.className = 'journal-card';
    div.innerHTML = `<div class="card-header"><strong>${sp.name}</strong><button class="rpg-btn danger no-print">X</button></div><div><span class="badge">${sp.level === 0 ? 'Cantrip' : 'Level ' + sp.level}</span> ${sp.conc ? '<span class="badge">Conc.</span>' : ''} ${sp.dice ? `<span class="badge">${sp.dice}</span>` : ''}</div><p>${sp.desc || ''}</p><button class="rpg-btn primary cast-btn no-print">CAST SPELL</button>`;
    div.querySelector('.danger').addEventListener('click', () => { spells.splice(idx, 1); renderSpells(); saveHero(false); });
    div.querySelector('.cast-btn').addEventListener('click', () => {
      if (sp.level > 0) { const key = String(sp.level); if (!spellSlots[key] || spellSlots[key].used >= spellSlots[key].max) { showMessage(`No Level ${sp.level} spell slots left!`, true); return; } spellSlots[key].used++; renderSpellSlots(); }
      if (sp.conc) { if (activeConcentration && activeConcentration !== sp.name) showMessage(`Dropped Concentration on ${activeConcentration} for ${sp.name}.`); activeConcentration = sp.name; renderConcentration(); syncCombatStrip(); }
      appendLog(`Cast ${sp.name}`); saveHero(false);
      const p = parseDiceString(sp.dice);
      if (p) { $('itemModalTitle').textContent = `[ CASTING ${sp.name.toUpperCase()} ]`; $('itemModalDetails').textContent = sp.desc || ''; $('itemModalActions').innerHTML = ''; $('itemModal').style.display = 'flex'; animateDiceRoll(p.count, p.sides, p.bonus, sp.name); }
      else showMessage(`Cast ${sp.name}!`);
    });
    list.appendChild(div);
  });
}
function renderInventory() {
  const list = $('inventoryList'); if (!list) return; list.innerHTML = '';
  if (!inventory.length) { list.innerHTML = '<li class="hint">Inventory empty. Add items in DM Forge or import a code!</li>'; return; }
  inventory.forEach((item, idx) => {
    const li = document.createElement('li'); li.className = 'item-card' + (item.equipped ? ' equipped' : '');
    const masteryTag = item.mastery && item.mastery !== 'None' ? ` | Mastery: ${item.mastery}` : '';
    const eqTag = item.equipped ? ' <span class="badge equipped">EQUIPPED</span>' : '';
    li.innerHTML = `<div><strong>${item.name}</strong>${eqTag} <span class="item-meta">[${item.type}${masteryTag}]</span><div>${item.stat || ''} ${item.desc ? '— ' + item.desc : ''}</div></div><button class="rpg-btn danger no-print">X</button>`;
    li.addEventListener('click', () => openItemPopup(item, idx));
    li.querySelector('button').addEventListener('click', e => { e.stopPropagation(); inventory.splice(idx, 1); renderInventory(); renderCombatWeapons(); saveHero(false); });
    list.appendChild(li);
  });
}
function renderJournal() {
  const mapList = (id, arr, emptyMsg, tmpl) => {
    const el = $(id); if (!el) return; el.innerHTML = arr.length ? '' : `<p class="hint">${emptyMsg}</p>`;
    arr.forEach((item, idx) => { const div = document.createElement('div'); div.className = 'journal-card'; div.innerHTML = tmpl(item); div.querySelector('.danger').addEventListener('click', () => { arr.splice(idx, 1); saveJournal(); renderJournal(); }); el.appendChild(div); });
  };
  mapList('npcJournalList', journal.npcs, 'No NPCs met yet.', n => `<div class="card-header"><strong>${n.name}</strong><button class="rpg-btn danger no-print">X</button></div><div><span class="badge">${n.species || 'Unknown'}</span> <span class="badge">${n.attitude}</span></div><div class="item-meta">${n.role || ''}</div>${n.image ? `<img src="${n.image}" alt="${n.name}" />` : ''}<p>${n.notes || ''}</p>`);
  mapList('locationJournalList', journal.locations, 'No locations discovered yet.', l => `<div class="card-header"><strong>${l.name}</strong><button class="rpg-btn danger no-print">X</button></div><div><span class="badge">${l.region || 'Unknown Area'}</span></div>${l.image ? `<img src="${l.image}" alt="${l.name}" />` : ''}<p>${l.notes || ''}</p>`);
  mapList('noteJournalList', journal.notes, 'No table notes received yet.', nt => `<div class="card-header"><strong>${nt.title}</strong><button class="rpg-btn danger no-print">X</button></div><div><span class="badge">${nt.category}</span></div><p>${nt.body || ''}</p>`);
}

function updateDropdownInfo() {
  const cls = $('charClass')?.value || ''; const classBox = $('classInfoBox');
  if (classBox) { if (CLASS_DESCRIPTIONS[cls]) { classBox.innerHTML = `<strong>${cls}:</strong> ${CLASS_DESCRIPTIONS[cls]}`; classBox.style.display = 'block'; } else classBox.style.display = 'none'; }
  const sp = $('charSpecies')?.value || ''; const spBox = $('speciesInfoBox');
  if (spBox) { if (SPECIES_DESCRIPTIONS[sp]) { spBox.innerHTML = `<strong>${sp}:</strong> ${SPECIES_DESCRIPTIONS[sp]}`; spBox.style.display = 'block'; } else spBox.style.display = 'none'; }
}
function updateMods() { if ($('profBonusDisplay')) $('profBonusDisplay').textContent = '+' + getProfBonus(); renderAbilityAccordions(); syncCombatStrip(); }
function updateExhaustion() { const checked = document.querySelectorAll('#exhaustionBoxes input:checked').length; const penEl = $('exhaustionPenalty'); if (penEl) penEl.textContent = checked === 0 ? 'Penalty: None' : checked >= 6 ? 'Penalty: DEAD (Exhaustion 6)' : `Penalty: -${checked * 2} d20 Tests | -${checked * 5} ft Speed`; updateMods(); }
function handleImg(e, previewId, cb) {
  const file = e.target.files[0]; if (!file) return; const reader = new FileReader();
  reader.onload = ev => { const img = new Image(); img.onload = () => { const maxDim = 180; let { width, height } = img; if (width > maxDim || height > maxDim) { if (width > height) { height = Math.round((height * maxDim) / width); width = maxDim; } else { width = Math.round((width * maxDim) / height); height = maxDim; } } const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height; canvas.getContext('2d').drawImage(img, 0, 0, width, height); const url = canvas.toDataURL('image/jpeg', 0.65); cb(url); const prev = $(previewId); if (prev) { prev.src = url; prev.style.display = 'block'; } }; img.src = ev.target.result; };
  reader.readAsDataURL(file);
}
function getHeroData() {
  const hero = {
    id: activeHeroId, name: $('charName')?.value || '', species: $('charSpecies')?.value || '', charClass: $('charClass')?.value || '',
    level: $('charLevel')?.value || 1, bg: $('charBg')?.value || '', originFeat: $('charOriginFeat')?.value || '',
    inspiration: !!$('charInspiration')?.checked, hpCurrent: $('hpCurrent')?.value ?? 12, hpMax: $('hpMax')?.value ?? 12,
    hpTemp: $('hpTemp')?.value ?? 0, ac: $('ac')?.value ?? 14, speed: $('speed')?.value ?? 30, hitDiceRemaining,
    initScore: parseInt($('initScore')?.value, 10) || 0, combatRound, activeConditions, sessionLog,
    coins: { cp: +($('coinCp')?.value || 0), sp: +($('coinSp')?.value || 0), ep: +($('coinEp')?.value || 0), gp: +($('coinGp')?.value || 0), pp: +($('coinPp')?.value || 0) },
    deathSaves: { succ: Array.from(document.querySelectorAll('.ds-succ')).map(c => c.checked), fail: Array.from(document.querySelectorAll('.ds-fail')).map(c => c.checked) },
    activeConcentration, exhaustion: document.querySelectorAll('#exhaustionBoxes input:checked').length,
    attunement: [!!$('attune1')?.checked, !!$('attune2')?.checked, !!$('attune3')?.checked],
    stats: {}, saveProfs, skillModes, openAbilities, openFeatureGroups, resources, speciesAncestry, goliathAncestry, speciesUses,
    locks, inventory, features, classLevels, subclasses, spells, spellSlots, levelUpPending, levelUpNote
  };
  stats.forEach(s => hero.stats[s] = $(s)?.value ?? 10); return hero;
}
function loadHeroData(hero) {
  const h = { ...makeBlankHero(activeHeroId), ...(hero || {}) };
  if ($('charName')) $('charName').value = h.name || ''; if ($('charSpecies')) $('charSpecies').value = h.species || '';
  if ($('charClass')) $('charClass').value = h.charClass || ''; if ($('charLevel')) $('charLevel').value = h.level || 1;
  if ($('charBg')) $('charBg').value = h.bg || ''; if ($('charOriginFeat')) $('charOriginFeat').value = h.originFeat || '';
  if ($('charInspiration')) $('charInspiration').checked = !!h.inspiration;
  if ($('hpCurrent')) $('hpCurrent').value = h.hpCurrent ?? 12; if ($('hpMax')) $('hpMax').value = h.hpMax ?? 12;
  if ($('hpTemp')) $('hpTemp').value = h.hpTemp ?? 0; if ($('ac')) $('ac').value = h.ac ?? 14; if ($('speed')) $('speed').value = h.speed ?? 30;
  if ($('initScore')) $('initScore').value = h.initScore ?? 0;
  combatRound = h.combatRound || 1; if ($('roundDisplay')) $('roundDisplay').textContent = combatRound;
  activeConditions = Array.isArray(h.activeConditions) ? h.activeConditions : [];
  sessionLog = Array.isArray(h.sessionLog) ? h.sessionLog : [];
  hitDiceRemaining = h.hitDiceRemaining ?? (parseInt(h.level, 10) || 1);
  if ($('coinCp')) $('coinCp').value = h.coins?.cp ?? 0; if ($('coinSp')) $('coinSp').value = h.coins?.sp ?? 0; if ($('coinEp')) $('coinEp').value = h.coins?.ep ?? 0; if ($('coinGp')) $('coinGp').value = h.coins?.gp ?? 10; if ($('coinPp')) $('coinPp').value = h.coins?.pp ?? 0;
  document.querySelectorAll('.ds-succ').forEach((cb, i) => cb.checked = !!(h.deathSaves?.succ?.[i]));
  document.querySelectorAll('.ds-fail').forEach((cb, i) => cb.checked = !!(h.deathSaves?.fail?.[i]));
  activeConcentration = h.activeConcentration || '';
  document.querySelectorAll('#exhaustionBoxes input').forEach((cb, i) => cb.checked = i < (h.exhaustion || 0));
  if (h.attunement) { if ($('attune1')) $('attune1').checked = !!h.attunement[0]; if ($('attune2')) $('attune2').checked = !!h.attunement[1]; if ($('attune3')) $('attune3').checked = !!h.attunement[2]; }
  stats.forEach(s => { if (h.stats?.[s] !== undefined && $(s)) $(s).value = h.stats[s]; });
  saveProfs = { str: false, dex: false, con: false, int: false, wis: false, cha: false, ...(h.saveProfs || {}) };
  skillModes = h.skillModes || {}; openAbilities = { str: false, dex: false, con: false, int: false, wis: false, cha: false, ...(h.openAbilities || {}) };
  openFeatureGroups = { species: true, background: true, class: true, subclass: true, ...(h.openFeatureGroups || {}) };
  resources = Array.isArray(h.resources) ? h.resources : []; speciesAncestry = h.speciesAncestry || 'Red'; goliathAncestry = h.goliathAncestry || "Fire's Burn"; speciesUses = h.speciesUses || {};
  locks = h.locks || { name: !!h.name, species: !!h.species, charClass: !!h.charClass, bg: !!h.bg };
  inventory = Array.isArray(h.inventory) ? h.inventory : []; features = Array.isArray(h.features) ? h.features : [];
  classLevels = h.classLevels || {}; subclasses = h.subclasses || {}; spells = Array.isArray(h.spells) ? h.spells : []; spellSlots = h.spellSlots || {};
  levelUpPending = !!h.levelUpPending; levelUpNote = h.levelUpNote || '';
  if ($('levelUpBanner')) $('levelUpBanner').style.display = levelUpPending ? 'block' : 'none';
  syncCreatorState(); updateExhaustion(); renderFeatures(); renderInventory(); renderSpells(); syncActiveHeroUI();
}
function saveHero(notify = true) { try { saveRosterCurrent(); renderRosterSelect(); if (notify) showMessage('Saved locally on this browser!'); } catch (e) { if (notify) showMessage('Could not save locally.', true); } }
function saveJournal() { try { localStorage.setItem(STORAGE_JOURNAL, JSON.stringify(journal)); } catch (e) { showMessage('Browser storage full.', true); } }
function downloadBackup() { const blob = new Blob([JSON.stringify({ version: 10, hero: getHeroData(), roster, journal }, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `${(getHeroData().name || 'hero').toLowerCase().replace(/\s+/g, '-')}-8bl.json`; a.click(); URL.revokeObjectURL(url); showMessage('Save file downloaded!'); }
function loadBackupFile(e) {
  const file = e.target.files[0]; if (!file) return; const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (data.roster && typeof data.roster === 'object') { roster = data.roster; activeHeroId = Object.keys(roster)[0] || activeHeroId; saveRosterStorage(); renderRosterSelect(); loadHeroData(roster[activeHeroId]); }
      else if (data.hero) { roster[activeHeroId] = data.hero; saveRosterStorage(); renderRosterSelect(); loadHeroData(data.hero); }
      if (data.journal) { journal = data.journal; saveJournal(); renderJournal(); }
      showMessage(data.version && data.version < 10 ? 'Loaded older save file (auto-migrated)!' : 'Save file loaded!');
    } catch (err) { showMessage('Invalid save file.', true); }
  };
  reader.readAsText(file);
}
function encodePayload(kind, data) { return '8BL:' + btoa(unescape(encodeURIComponent(JSON.stringify({ kind, data })))); }
function decodePayload(code) { const clean = code.trim(); if (!clean.startsWith('8BL:')) throw new Error('Code must start with 8BL:'); return JSON.parse(decodeURIComponent(escape(atob(clean.slice(4))))); }
function showShareCode(kind, data) { $('generatedForgeCode').value = encodePayload(kind, data); $('forgeCodeBox').style.display = 'block'; $('forgeCodeBox').scrollIntoView({ behavior: 'smooth' }); }
function getFormItem() { return { name: $('itemName')?.value.trim() || 'Unnamed Item', type: $('itemType')?.value || 'Gear', mastery: $('itemMastery')?.value || 'None', stat: $('itemStat')?.value.trim() || '', desc: $('itemDesc')?.value.trim() || '', equipped: false }; }
function getFormNpc() { return { name: $('npcName')?.value.trim() || 'Unnamed NPC', species: $('npcSpecies')?.value.trim() || '', role: $('npcRole')?.value.trim() || '', attitude: $('npcAttitude')?.value || 'Neutral', notes: $('npcNotes')?.value.trim() || '', image: pendingNpcImg }; }
function getFormLoc() { return { name: $('locName')?.value.trim() || 'Unnamed Location', region: $('locRegion')?.value.trim() || '', notes: $('locNotes')?.value.trim() || '', image: pendingLocImg }; }
function getFormNote() { return { title: $('noteTitle')?.value.trim() || 'Untitled Note', category: $('noteCategory')?.value || 'Quest Clue', body: $('noteBody')?.value.trim() || '' }; }

function updateImportPreview() {
  const box = $('importPreviewBox'); const raw = $('importInput')?.value.trim() || ''; if (!box) return;
  if (!raw) { box.style.display = 'none'; return; }
  try {
    const p = decodePayload(raw);
    const label = p.kind === 'character' ? `${p.data.name || 'Unnamed'} — Lvl ${p.data.level || 1} ${p.data.charClass || ''}` : `${p.kind.toUpperCase()}: ${p.data.name || p.data.title || p.data.note || ''}`;
    box.innerHTML = `<strong>Preview:</strong> ${label}`; box.style.display = 'block';
  } catch (e) { box.innerHTML = '<strong>Preview:</strong> Waiting for valid 8BL:... code'; box.style.display = 'block'; }
}

function handleImport() {
  const status = $('importStatus');
  try {
    const payload = decodePayload($('importInput').value);
    if (payload.kind === 'item') { inventory.push(payload.data); renderInventory(); renderCombatWeapons(); saveHero(false); status.textContent = `Imported item: ${payload.data.name}!`; }
    else if (payload.kind === 'levelup') { triggerLevelUp(payload.data.note); status.textContent = '★ Level-Up Permission received! Check the top banner!'; }
    else if (payload.kind === 'npc') { journal.npcs.push(payload.data); saveJournal(); renderJournal(); status.textContent = `Imported NPC: ${payload.data.name}!`; }
    else if (payload.kind === 'location') { journal.locations.push(payload.data); saveJournal(); renderJournal(); status.textContent = `Imported Location: ${payload.data.name}!`; }
    else if (payload.kind === 'note') { journal.notes.push(payload.data); saveJournal(); renderJournal(); status.textContent = `Imported Table Note: ${payload.data.title}!`; }
    else if (payload.kind === 'character') { const id = 'hero-' + Date.now(); payload.data.id = id; roster[id] = payload.data; activeHeroId = id; saveRosterStorage(); renderRosterSelect(); loadHeroData(payload.data); status.textContent = `Imported hero: ${payload.data.name || 'Unnamed'}!`; }
    else throw new Error('Unknown code type.');
    $('importInput').value = ''; updateImportPreview();
  } catch (err) { status.textContent = 'Invalid code. Make sure you copied the whole 8BL:... text.'; }
}
