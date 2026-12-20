(function () {
  "use strict";

  const catalog = window.WOT_CATALOG;
  const nations = [...new Set(catalog.tanks.map((tank) => tank.nation))].sort();
  const requestedNation = new URLSearchParams(window.location.search).get("nation") || "all";

  const state = {
    edition: "single",
    nation: nations.includes(requestedNation) ? requestedNation : "all",
    name: "Untitled platoon",
    pointLimit: 200,
    units: [blankUnit()]
  };

  const elements = Object.fromEntries([
    "roster-name", "point-limit", "roster-list", "roster-count", "total-points", "legality-row",
    "legality-text", "nation-tabs", "clear-button", "share-button", "copy-link-button",
    "export-button", "import-button", "import-file", "toast", "card-dialog", "card-dialog-type",
    "card-dialog-title", "card-dialog-points", "card-dialog-effect", "card-dialog-equippable",
    "card-dialog-availability", "close-card-dialog"
  ].map((id) => [id, document.getElementById(id)]));

  let toastTimer;

  const ABILITY_TEXT = {
    "Arrow Shot": "When attacking you must Modify a [Critical Hit] to a [Hit].",
    "Assault Gun": "This tank has a Restricted Line of Sight and Fixed Field of Fire. (see page 10).",
    "Big Gun": "When Attacking you may Modify a [Critical Hit] to a [Hit].",
    "Fortress": "When this tank is the target of a Side Shot, do not subtract a Defense die.",
    "High Explosive": "Discard all [Critical Hits] before Assessing Damage.",
    "Light Flank": "When this tank is the target of a Side Shot, subtract an additional Defense die."
  };

  const layoutStyle = document.createElement("style");

  layoutStyle.textContent = `
    .upgrade-slot-sections {
      display: block;
      width: 100%;
    }
    .upgrade-pair-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      width: 100%;
      min-width: 0;
    }
    .upgrade-pair-row .upgrade-section { min-width: 0; }

    .tank-picker-group {
      display: flex;
      flex-direction: column;
      align-self: start;
      min-width: 0;
      gap: 2px;
    }
    .tank-picker-group .unit-select {
      align-self: stretch;
    }
    .tank-picker-group .unit-select > span {
      display: block;
      min-height: 1em;
    }
    .tank-type-group,
    .tank-name-group {
      align-self: start;
    }

    .tank-type-description, .tank-abilities-inline {
      min-width: 0;
      font-size: .78rem;
      line-height: 1.15;
      opacity: .78;
    }
    .tank-abilities-inline {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 2px 6px;
    }
    .tank-abilities-inline .ability-name { font-size: inherit; }
    .tank-abilities-inline:empty { display: none; }
    .tank-type-description:empty { display: none; }

    .upgrade-section {
      display: block;
      width: 100%;
      min-width: 0;
      margin-bottom: 6px;
    }
    .upgrade-section h3 {
      margin-top: 4px;
      margin-bottom: 4px;
    }
    .upgrade-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      min-width: 0;
    }
    .upgrade-section[data-section="crew"] .upgrade-grid {
      grid-auto-flow: column;
      grid-auto-columns: minmax(145px, 1fr);
      grid-template-columns: none;
      overflow-x: auto;
      padding-bottom: 2px;
    }
    .upgrade-section[data-section="mods"] .upgrade-grid {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
    .upgrade-section[data-section="ammo"] .upgrade-grid,
    .upgrade-section[data-section="consumables"] .upgrade-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @media (max-width: 700px) {
      .upgrade-pair-row { grid-template-columns: minmax(0, 1fr); }
    }

    .upgrade-slot {
      display: flex;
      align-items: flex-start;
      gap: 2px;
      min-width: 0;
    }
    .upgrade-slot select {
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
    }
    .upgrade-slot .slot-select-wrap {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }
    .upgrade-slot .slot-select-wrap select {
      flex: none;
      width: 100%;
    }
    .upgrade-slot .slot-abilities {
      font-size: .68rem;
      line-height: 1.1;
      opacity: .72;
      overflow-wrap: anywhere;
    }
    .upgrade-slot .slot-abilities:empty {
      display: none;
    }

    .upgrade-slot .slot-info,
    .upgrade-slot .slot-clear {
      align-self: flex-start;
      position: relative;
      top: 0;
      flex: 0 0 22px;
      width: 22px;
      min-width: 22px;
      margin: 0;
      padding: 0;
    }
    .upgrade-slot .slot-clear {
      line-height: 1;
    }
    .upgrade-slot .slot-info-placeholder { display: none; }

    .tank-selected:not(.is-collapsed) .unit-actions,
    .tank-unselected > .remove-button {
      align-self: start;
      margin-top: 0;
    }

    .tank-total {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      align-self: start;
      min-height: 0;
      margin: 0;
    }
    .tank-total span {
      align-self: center;
    }
    .tank-total output,
    .tank-total small {
      position: relative;
    }

    .tank-collapse {
      flex: 0 0 28px;
      width: 28px;
      min-width: 28px;
      padding: 0;
    }
    .tank-selected.is-collapsed .upgrade-slot-sections {
      display: none;
    }
    .tank-collapsed-upgrades {
      display: none;
      grid-column: 1 / -1;
      min-width: 0;
      margin-top: 2px;
      font-size: .78rem;
      line-height: 1.25;
      opacity: .8;
    }
    .tank-selected.is-collapsed .tank-collapsed-upgrades {
      display: block;
    }
    .tank-selected.is-collapsed {
      align-items: center;
    }
    .tank-selected.is-collapsed .tank-collapse {
      transform: rotate(-90deg);
    }
    .tank-selected .tank-collapse {
      transition: transform .15s ease;
    }

    .tank-abilities {
      grid-column: 1 / -1;
      margin: 6px 0 8px;
    }
    .abilities-label {
      display: block;
      margin-bottom: 3px;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: .08em;
      opacity: .7;
    }
    .ability-list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 3px;
    }
    .ability-name {
      border: 0;
      padding: 0;
      background: none;
      color: var(--accent, #8db9ff);
      font: inherit;
      text-decoration: underline;
      cursor: pointer;
    }
    .ability-name:hover { opacity: .75; }

    #ability-dialog {
      max-width: min(520px, calc(100vw - 32px));
      border: 1px solid var(--border, #555);
      border-radius: 12px;
      padding: 20px;
    }
    #ability-dialog::backdrop { background: rgba(0,0,0,.65); }
    #ability-dialog .dialog-header {
      display:flex;
      justify-content:space-between;
      gap:16px;
      align-items:start;
    }
    #ability-dialog #close-ability-dialog {
      border:0;
      background:none;
      font-size:1.5rem;
      cursor:pointer;
    }

    .tank-stat-modified {
      display: inline;
      margin-left: 7px;
      font-family: inherit;
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
      color: inherit;
      opacity: 1;
    }

    .tank-stat-extra {
      display: inline;
      margin-left: 8px;
      font-family: inherit;
      font-size: inherit;
      font-weight: inherit;
      line-height: inherit;
      color: inherit;
      opacity: 1;
      white-space: nowrap;
    }

    @media (max-width: 600px) {
      .upgrade-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  `;

  document.head.appendChild(layoutStyle);

  function blankUnit() {
    return { tankType: "", tankId: "", upgradeSlots: [] };
  }

  const nonCrewSections = [
    {
      id: "mods",
      label: "Modules",
      slots: [
        { id: "Engine", label: "Engine", types: ["Engine"] },
        { id: "Gun", label: "Gun", types: ["Gun"] },
        { id: "Radio", label: "Radio", types: ["Radio"] },
        { id: "Suspension", label: "Suspension", types: ["Suspension"] },
        { id: "Turret", label: "Turret", types: ["Turret"] }
      ]
    },
    {
      id: "equipment",
      label: "Equipment",
      slots: [
        { id: "Equipment-1", label: "Equipment 1", types: ["Equipment"], legacyIds: ["Equipment"] },
        { id: "Equipment-2", label: "Equipment 2", types: ["Equipment"], legacyIds: ["Equipment"] },
        { id: "Equipment-3", label: "Equipment 3", types: ["Equipment"], legacyIds: ["Equipment"] }
      ]
    },
    {
      id: "ammo",
      label: "Ammo",
      slots: [
        { id: "Ammo-1", label: "Ammo 1", types: ["Ammo"], legacyIds: ["ammo", "Ammunition"] },
        { id: "Ammo-2", label: "Ammo 2", types: ["Ammo"], legacyIds: ["ammo", "Ammunition"] },
        { id: "Ammo-3", label: "Ammo 3", types: ["Ammo"], legacyIds: ["ammo", "Ammunition"] }
      ]
    },
    {
      id: "consumables",
      label: "Consumables",
      slots: [
        { id: "Consumable-1", label: "Consumable 1", types: ["Consumable"], legacyIds: ["Consumable"] },
        { id: "Consumable-2", label: "Consumable 2", types: ["Consumable"], legacyIds: ["Consumable"] },
        { id: "Consumable-3", label: "Consumable 3", types: ["Consumable"], legacyIds: ["Consumable"] }
      ]
    }
  ];

  const nonCrewSlotDefinitions = nonCrewSections.flatMap((section) =>
    section.slots.map((slot) => ({ ...slot, section: section.id }))
  );

  function crewSlotsForTank(tank) {
    return tank.crew.map((position, index) => {
      const roles = Array.isArray(position) ? position : [position];
      const label = roles.join("/");
      const types = [
        label,
        `Unique ${label}`,
        ...roles.flatMap((role) => [role, `Unique ${role}`]),
        "Crew - Any"
      ];

      return {
        id: `crew-seat-${index + 1}`,
        label,
        roles,
        types: [...new Set(types)],
        section: "crew"
      };
    });
  }

  function slotDefinitionsForTank(tank) {
    return [...crewSlotsForTank(tank), ...nonCrewSlotDefinitions];
  }

  function slotSectionsForTank(tank) {
    return [
      { id: "crew", label: "Crew", slots: crewSlotsForTank(tank) },
      ...nonCrewSections
    ];
  }

  function defaultSlots(tank) {
    return slotDefinitionsForTank(tank).map((slot) => ({
      category: slot.id,
      cardId: ""
    }));
  }

  function slotForUpgradeType(type, tank) {
    const normalized = type.replace(/^Unique /, "");
    const definitions = tank ? slotDefinitionsForTank(tank) : nonCrewSlotDefinitions;

    if (type === "Crew - Any" && tank) {
      return crewSlotsForTank(tank)[0]?.id || type;
    }

    return definitions.find((slot) =>
      slot.types?.includes(type) || slot.id === normalized
    )?.id || type;
  }

  function completeSlots(tank, slots) {
    const existingSlots = Array.isArray(slots) ? slots : [];
    const definitions = slotDefinitionsForTank(tank);
    const used = new Set();

    return definitions.map((definition) => {
      let existingIndex = existingSlots.findIndex((slot, index) =>
        !used.has(index) && slot.category === definition.id
      );

      if (existingIndex < 0) {
        existingIndex = existingSlots.findIndex((slot, index) =>
          !used.has(index) && (
            definition.types?.includes(slot.category) ||
            definition.legacyIds?.includes(slot.category) ||
            (slot.cardId && definition.types?.includes(upgradeById(slot.cardId)?.type)) ||
            slotForUpgradeType(slot.category, tank) === definition.id
          )
        );
      }

      if (existingIndex >= 0) used.add(existingIndex);

      const existing = existingIndex >= 0 ? existingSlots[existingIndex] : null;

      return existing
        ? { ...existing, category: definition.id }
        : { category: definition.id, cardId: "" };
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function tankById(id) {
    return catalog.tanks.find((tank) => String(tank.id) === String(id));
  }

  function romanTier(tier) {
    let remaining = Number(tier);
    let result = "";

    for (const [value, numeral] of [
      [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
    ]) {
      while (remaining >= value) {
        result += numeral;
        remaining -= value;
      }
    }

    return result || String(tier);
  }

  function upgradeById(id) {
    return catalog.upgrades.find((upgrade) => String(upgrade.id) === String(id));
  }

  function isUniqueUpgrade(upgrade) {
    return Number(upgrade?.unique) === 1 ||
      upgrade?.type?.startsWith("Unique ");
  }

  function crewAbilityNames(upgrade) {
    const effect = String(upgrade?.effect || "").trim();
    if (!effect) return [];

    const parts = [];
    let depth = 0;
    let start = 0;

    for (let i = 0; i < effect.length; i++) {
      if (effect[i] === "(") {
        depth++;
      } else if (effect[i] === ")") {
        depth = Math.max(0, depth - 1);
      } else if (effect[i] === "," && depth === 0) {
        parts.push(effect.slice(start, i).trim());
        start = i + 1;
      }
    }

    parts.push(effect.slice(start).trim());

    return parts.map((part) => {
      const descriptionStart = part.indexOf("(");
      return (descriptionStart >= 0
        ? part.slice(0, descriptionStart)
        : part
      ).trim();
    }).filter(Boolean);
  }
  
  function currentModifiedFirepower(tank, unit, currentSlotIndex) {
    if (!unit) return Number(tank.firepower) || 0;
  
    const modifiers = upgradeModifiers(unit, tank);
  
    return modifiers
      .filter((modifier) => modifier.stat === "firepower")
      .reduce(
        (total, modifier) => total + Number(modifier.value || 0),
        Number(tank.firepower) || 0
      );
  }
  
  function compatibleUpgrade(tank, upgrade, unit, currentSlotIndex) {
    const restrictions = upgrade.restrictions;
  
    const normalize = (value) =>
      String(value ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
  
    const tankName = normalize(tank.name);
    const nation = normalize(tank.nation);
    const tankType = normalize(tank.tankType);
    const firepower = currentModifiedFirepower(tank, unit, currentSlotIndex);
    const abilities = tankAbilities(tank).map(normalize);
  
    const nationAliases = {
      american: ["american", "unitedstates", "us", "usa"],
      british: ["british", "unitedkingdom", "uk"],
      german: ["german", "germany"],
      russian: ["russian", "soviet", "ussr"],
      soviet: ["russian", "soviet", "ussr"]
    };
  
    function isNation(value) {
      const expected = normalize(value);
  
      if (expected === "notrussian") {
        return !nationAliases.russian.includes(nation);
      }
  
      return (nationAliases[expected] || [expected]).includes(nation);
    }
  
    function isTankType(value) {
      const expected = normalize(value);
  
      const aliases = {
        light: ["light", "lighttank"],
        medium: ["medium", "mediumtank"],
        heavy: ["heavy", "heavytank"],
        tankdestroyer: ["tankdestroyer"],
        artillery: ["artillery", "spg"],
        spg: ["artillery", "spg"]
      };
  
      return (aliases[expected] || [expected]).includes(tankType);
    }
  
    function hasEquippedUpgrade(rule) {
      if (!unit) return false;
  
      const expectedName = normalize(rule.value);
      const expectedCategory = rule.category
        ? normalize(rule.category)
        : "";
      
      return (unit.upgradeSlots || []).some((slot, index) => {
        // Ignore the slot currently being evaluated.
        if (index === currentSlotIndex) return false;
  
        if (!slot.cardId && !slot.customName) return false;
  
        const equipped = slot.customName
          ? slot
          : upgradeById(slot.cardId);
  
        if (!equipped) return false;
  
        const nameMatches =
          normalize(equipped.name || equipped.customName) === expectedName ||
          normalize(equipped.id) === expectedName;
  
        if (!nameMatches) return false;
  
        if (!expectedCategory) return true;
  
        const slotCategory = normalize(slot.category);
        const upgradeCategory = normalize(equipped.type);
  
        return (
          slotCategory === expectedCategory ||
          upgradeCategory === expectedCategory
        );
      });
    }
  
    function matchesRule(rule) {
      if (!rule) return true;
  
      if (typeof rule === "string") {
        const value = normalize(rule);
  
        if (
          value === "allvehicles" ||
          value === "anyvehicle" ||
          value === "any"
        ) return true;
  
        if (value === "withoutassaultgun") {
          return !abilities.includes("assaultgun");
        }
  
        if (value === "highexplosive") {
          return abilities.includes("highexplosive");
        }
  
        if (value === "biggun") {
          return abilities.includes("biggun");
        }
  
        if (value === "assaultgun") {
          return abilities.includes("assaultgun");
        }
  
        if (value === "artillery" || value === "spg" || value === "spgonly") {
          return isTankType("spg");
        }
  
        const greater = value.match(/^firepower(\d+)(?:orgreater|andgreater|andabove|ormore)$/);
        if (greater) return firepower >= Number(greater[1]);
  
        const less = value.match(/^firepower(\d+)(?:orless|andless|orlower|andbelow)$/);
        if (less) return firepower <= Number(less[1]);
  
        if (value.startsWith("any")) {
          const nationValue = value
            .replace(/^any/, "")
            .replace(/vehicle$/, "");
  
          if (nationValue === "nonrussian") {
            return !nationAliases.russian.includes(nation);
          }
  
          if (nationValue) return isNation(nationValue);
        }
  
        if (value.startsWith("all")) {
          const typeValue = value
            .replace(/^all/, "")
            .replace(/tanks?$/, "");
  
          if (typeValue) return isTankType(typeValue);
        }
  
        return value === tankName || value === nation;
      }
  
      if (typeof rule !== "object") return false;
  
      const type = normalize(rule.type);
      const value = rule.value;
  
      switch (type) {
        case "vehicle":
          return true;
  
        case "tank":
        case "tankname":
          return normalize(value) === tankName;
  
        case "nation":
          return isNation(value);
  
        case "tanktype":
          return isTankType(value);
  
        case "upgrade":
          return hasEquippedUpgrade(rule);
  
        case "ability": {
          const present = abilities.includes(normalize(value));
  
          if (
            rule.operator === "absent" ||
            rule.present === false
          ) {
            return !present;
          }
  
          return present;
        }
  
        case "stat": {
          const actual = Number(tank[rule.stat]);
          const expected = Number(value);
  
          if (!Number.isFinite(actual) || !Number.isFinite(expected)) {
            return false;
          }
  
          switch (rule.operator) {
            case ">=": return actual >= expected;
            case "<=": return actual <= expected;
            case ">": return actual > expected;
            case "<": return actual < expected;
            case "!=": return actual !== expected;
            case "=":
            case "==":
            case "===": return actual === expected;
            default: return false;
          }
        }
  
        default:
          return false;
      }
    }
  
    function matchesGroup(group) {
      if (Array.isArray(group)) {
        return group.every(matchesRule);
      }
  
      if (!group || typeof group !== "object") {
        return matchesRule(group);
      }
  
      // A single rule object, rather than an allOf/anyOf group.
      if (!group.allOf && !group.anyOf && group.type) {
        return matchesRule(group);
      }
  
      const allMatches = !Array.isArray(group.allOf) ||
        group.allOf.every(matchesRule);
  
      const anyMatches = !Array.isArray(group.anyOf) ||
        group.anyOf.some(matchesRule);
  
      return allMatches && anyMatches;
    }
  
    if (!restrictions) return true;
  
    if (typeof restrictions === "object" && !Array.isArray(restrictions)) {
      return matchesGroup(restrictions);
    }
  
    if (Array.isArray(restrictions)) {
      return restrictions.some(matchesGroup);
    }
  
    return matchesRule(restrictions);
  }
  
  function upgradesForSlot(tank, slot, unitIndex, slotIndex) {
    const definition = slotDefinitionsForTank(tank).find((item) =>
      item.id === slot.category
    );

    const usedUniqueIds = new Set(
      state.units.flatMap((unit, currentUnitIndex) =>
        (unit.upgradeSlots || []).flatMap((other, currentSlotIndex) => {
          if (currentUnitIndex === unitIndex && currentSlotIndex === slotIndex) return [];

          const upgrade = upgradeById(other.cardId);
          return isUniqueUpgrade(upgrade) ? [String(upgrade.id)] : [];
        })
      )
    );

    return catalog.upgrades.filter((upgrade) =>
      definition?.types.includes(upgrade.type) &&
      (upgrade.type === "Crew - Any" || compatibleUpgrade(tank, upgrade, state.units[unitIndex], slotIndex)) &&
      (
        !isUniqueUpgrade(upgrade) ||
        String(upgrade.id) === String(slot.cardId) ||
        !usedUniqueIds.has(String(upgrade.id))
      )
    );
  }

  function selectedUpgrades(unit) {
    return (unit.upgradeSlots || [])
      .map((slot) => slot.customName ? slot : upgradeById(slot.cardId))
      .filter(Boolean);
  }

  // ---------- Upgrade stat and ability effects ----------

  function normalizeStatName(value) {
    const stat = String(value || "")
      .toLowerCase()
      .replace(/[\s_-]/g, "");

    const aliases = {
      firepower: "firepower",
      survivability: "survivability",
      survival: "survivability",
      mobility: "mobility",
      initiative: "initiative",
      hitpoints: "hitPoints",
      hp: "hitPoints",
      redhitpoints: "redHitPoints",
      redhp: "redHitPoints"
    };

    return aliases[stat] || "";
  }

  function normalizeRuleName(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function modifierConditionMet(condition, tank) {
    if (!condition) return true;

    if (typeof condition === "string") {
      const rule = normalizeRuleName(condition);
      const type = normalizeRuleName(tank.tankType);
      const name = normalizeRuleName(tank.name);
      const nation = normalizeRuleName(tank.nation);

      if (rule === "withoutassaultgun" || rule === "notassaultgun") {
        return !tankAbilities(tank).some((ability) =>
          normalizeRuleName(ability) === "assaultgun"
        );
      }

      if (rule === "lighttank") return type === "lighttank";
      if (rule === "mediumtank") return type === "mediumtank";
      if (rule === "heavytank") return type === "heavytank";
      if (rule === "tankdestroyer") return type === "tankdestroyer";
      if (rule === "artillery" || rule === "spg") return type === "spg" || type === "spg";

      if (rule === "american" || rule === "unitedstates") {
        return nation === "american" || nation === "unitedstates";
      }
      if (rule === "british" || rule === "unitedkingdom") {
        return nation === "british" || nation === "unitedkingdom";
      }
      if (rule === "german" || rule === "germany") {
        return nation === "german" || nation === "germany";
      }
      if (rule === "russian" || rule === "soviet" || rule === "ussr") {
        return ["russian", "soviet", "ussr"].includes(nation);
      }

      return rule === name;
    }

    if (Array.isArray(condition)) {
      return condition.every((item) => modifierConditionMet(item, tank));
    }

    if (typeof condition !== "object") return false;

    const supportedKeys = new Set([
      "tankTypes", "tankType", "tankNames", "tankName",
      "nations", "nation", "withoutAssaultGun"
    ]);

    if (Object.keys(condition).some((key) => !supportedKeys.has(key))) {
      return false;
    }

    const type = normalizeRuleName(tank.tankType);
    const name = normalizeRuleName(tank.name);
    const nation = normalizeRuleName(tank.nation);

    const listMatches = (value, actual) => {
      if (value === undefined) return true;
      const values = Array.isArray(value) ? value : [value];
      return values.some((item) => normalizeRuleName(item) === actual);
    };

    if (!listMatches(condition.tankTypes ?? condition.tankType, type)) return false;
    if (!listMatches(condition.tankNames ?? condition.tankName, name)) return false;
    if (!listMatches(condition.nations ?? condition.nation, nation)) return false;

    if (
      condition.withoutAssaultGun !== undefined &&
      condition.withoutAssaultGun !==
        !tankAbilities(tank).some((ability) =>
          normalizeRuleName(ability) === "assaultgun"
        )
    ) {
      return false;
    }

    return true;
  }

  function upgradeModifiers(unit, tank) {
    const crewCardCount = (unit.upgradeSlots || []).reduce((count, slot) => {
      if (!String(slot.category || "").startsWith("crew-seat-")) {
        return count;
      }
  
      const upgrade = slot.customName || upgradeById(slot.cardId);
      return count + (upgrade ? 1 : 0);
    }, 0);
  
    return selectedUpgrades(unit).flatMap((upgrade) => {
      const raw = upgrade.modifiers;
      if (!raw) return [];
  
      const modifiers = Array.isArray(raw) ? raw : [raw];
  
      return modifiers.map((modifier) => {
        if (!modifier || typeof modifier !== "object") return null;
  
        const stat = normalizeStatName(modifier.stat || modifier.attribute);
        const rawValue = modifier.value ?? modifier.amount;
        const phase = normalizeRuleName(modifier.phase || "");
  
        if (
          !stat ||
          (
            !Array.isArray(rawValue) &&
            !Number.isFinite(Number(rawValue))
          ) ||
          !modifierConditionMet(modifier.condition, tank)
        ) {
          return null;
        }
  
        let value = Array.isArray(rawValue)
          ? rawValue.map(Number)
          : Number(rawValue);
  
        if (
          modifier.count === "crew_cards_including_this_card" &&
          Number(modifier.per) > 0 &&
          !Array.isArray(value)
        ) {
          value *= Math.floor(crewCardCount / Number(modifier.per));
        }
  
        return { stat, value, phase };
      }).filter(Boolean);
    });
  }

  function modifiedTankStats(unit, tank) {
    const baseInitiative = Number(tank.initiative) || 0;

    const stats = {
      firepower: Number(tank.firepower) || 0,
      survivability: Number(tank.survivability) || 0,
      mobility: Number(tank.mobility) || 0,
      initiative: baseInitiative,
      movementInitiative: baseInitiative,
      shootingInitiative: baseInitiative,
      hitPoints: (tank.hitPoints || []).map((value) =>
        Math.max(0, Number(value) || 0)
      )
    };

    const modifiers = upgradeModifiers(
      {
        ...unit,
        upgradeSlots: (unit.upgradeSlots || []).filter(
          (_, index) => index !== currentSlotIndex
        )
      },
      tank
    );

    modifiers.forEach(({ stat, value, phase }) => {
      if (stat === "initiative") {
        if (phase === "movement" || phase === "movementphase") {
          stats.movementInitiative += value;
        } else if (phase === "shooting" || phase === "shootingphase") {
          stats.shootingInitiative += value;
        } else {
          stats.initiative += value;
          stats.movementInitiative += value;
          stats.shootingInitiative += value;
        }

        return;
      }

      if (stat === "hitPoints" || stat === "redHitPoints") {
        if (!stats.hitPoints.length) stats.hitPoints = [0];

        if (Array.isArray(value)) {
          value.forEach((amount, index) => {
            if (index >= stats.hitPoints.length) {
              stats.hitPoints.push(0);
            }

            stats.hitPoints[index] += amount;
          });
        } else {
          stats.hitPoints[stats.hitPoints.length - 1] += value;
        }

        return;
      }

      stats[stat] += value;
    });

    stats.hitPoints = stats.hitPoints.map((value) => Math.max(0, value));

    stats.totalHitPoints = stats.hitPoints.reduce(
      (sum, value) => sum + value,
      0
    );

    return stats;
  }

  function formatModifiedStat(base, modified) {
    return modified !== base
      ? `${base}<span class="tank-stat-modified"> (${modified})</span>`
      : String(base);
  }

  function modifiedTankAbilities(unit, tank) {
    const abilities = [...tankAbilities(tank)];
  
    function removeAbility(name) {
      const normalized = normalizeRuleName(name);
  
      for (let i = abilities.length - 1; i >= 0; i--) {
        if (normalizeRuleName(abilities[i]) === normalized) {
          abilities.splice(i, 1);
        }
      }
    }
  
    function addAbility(name) {
      const cleanName = String(name || "").trim();
  
      if (
        cleanName &&
        !abilities.some((ability) =>
          normalizeRuleName(ability) === normalizeRuleName(cleanName)
        )
      ) {
        abilities.push(cleanName);
      }
    }
  
    selectedUpgrades(unit).forEach((upgrade) => {
      // Explicit ability removals from the new catalog format.
      const explicitRemovals = upgrade.removeAbilities || [];
  
      (Array.isArray(explicitRemovals)
        ? explicitRemovals
        : [explicitRemovals]
      ).forEach(removeAbility);
  
      // Ability additions and legacy removal definitions.
      const raw = upgrade.abilities;
      if (!raw) return;
  
      const additions = [];
      const removals = [];
  
      if (Array.isArray(raw)) {
        raw.forEach((entry) => {
          if (typeof entry === "string") {
            additions.push(entry);
          } else if (entry && typeof entry === "object") {
            const name = entry.name || entry.ability || entry.title;
            const action = String(
              entry.action || entry.operation || "add"
            ).toLowerCase();
  
            if (!name) return;
  
            if (["remove", "subtract", "delete"].includes(action)) {
              removals.push(name);
            } else {
              additions.push(name);
            }
          }
        });
      } else if (typeof raw === "object") {
        const add = raw.add || raw.additions || [];
        const remove = raw.remove || raw.removals || [];
  
        additions.push(...(Array.isArray(add) ? add : [add]));
        removals.push(...(Array.isArray(remove) ? remove : [remove]));
      } else if (typeof raw === "string") {
        additions.push(raw);
      }
  
      removals.forEach(removeAbility);
      additions.forEach(addAbility);
    });
  
    return abilities;
  }

  function tankTotal(unit, tank) {
    return tank.points + selectedUpgrades(unit).reduce(
      (sum, upgrade) => sum + (Number.isInteger(upgrade.points) ? upgrade.points : 0),
      0
    );
  }

  function renderNations() {
    const options = [
      { id: "all", label: "Multi-nation" },
      ...nations.map((nation) => ({ id: nation, label: nation }))
    ];

    elements["nation-tabs"].setAttribute("aria-label", "Nations");

    elements["nation-tabs"].innerHTML = options.map(({ id, label }) => {
      const url = new URL(window.location.href);
      url.search = "";
      url.hash = "";

      if (id !== "all") url.searchParams.set("nation", id);

      return `<a class="nation-tab ${state.nation === id ? "active" : ""}" href="${escapeHtml(url.href)}" ${state.nation === id ? 'aria-current="page"' : ""}>${escapeHtml(label)}</a>`;
    }).join("");
  }

  function renderSlot(unit, tank, unitIndex, slot, slotIndex) {
    const cards = upgradesForSlot(tank, slot, unitIndex, slotIndex).sort((a, b) =>
      Number(a.points) - Number(b.points) || a.name.localeCompare(b.name)
    );

    const selected = slot.customName ? null : upgradeById(slot.cardId);
    const uniqueMarker = (card) => isUniqueUpgrade(card) ? " ★" : "";

    const definition = slotDefinitionsForTank(tank).find((item) =>
      item.id === slot.category
    );

    const isCrewSlot = definition?.section === "crew";

    const options = cards.map((card) =>
      `<option value="${escapeHtml(card.id)}" ${String(card.id) === String(slot.cardId) ? "selected" : ""}>${escapeHtml(card.name)}${uniqueMarker(card)} · ${card.points} pts</option>`
    ).join("");

    const customOption = slot.customName
      ? `<option value="custom" selected>${escapeHtml(slot.customName)}</option>`
      : "";

    const isFilled = Boolean(selected || slot.customName);
    const placeholderSelected = !isFilled;

    const abilityNames = isCrewSlot && selected && isUniqueUpgrade(selected)
      ? crewAbilityNames(selected).join(", ")
      : "";

    return `
      <div class="upgrade-slot ${isFilled ? "slot-filled" : "slot-empty"}">
        <div class="slot-select-wrap">
          <select data-slot-card="${unitIndex}:${slotIndex}" aria-label="${escapeHtml(definition?.label || slot.category)} card for ${escapeHtml(tank.name)}">
            <option value="" ${placeholderSelected ? "selected" : ""} disabled hidden>${escapeHtml(definition?.label || slot.category)}</option>
            ${customOption}${options}
          </select>
          ${isCrewSlot ? `<div class="slot-abilities">${escapeHtml(abilityNames)}</div>` : ""}
        </div>
        ${selected ? `<button class="slot-info" type="button" data-card-info="${escapeHtml(selected.id)}" aria-label="View ${escapeHtml(selected.name)} card text">i</button>` : ""}
        ${isFilled ? `<button class="slot-clear" type="button" data-clear-slot="${unitIndex}:${slotIndex}" aria-label="Clear ${escapeHtml(definition?.label || slot.category)}">×</button>` : ""}
      </div>
    `;
  }

  function tankAbilities(tank) {
    const raw = tank.initialAbilities ?? tank.initial_abilities ?? tank.abilities ??
      tank.initialAbility ?? tank.initial_ability ?? tank.ability ??
      tank["Initial abilities"] ?? tank["Initial Abilities"] ?? tank["Initial ability"] ?? "";

    const values = Array.isArray(raw) ? raw : String(raw).split(/[,;|]/);

    return values.map((ability) => {
      if (ability && typeof ability === "object") {
        return ability.name || ability.title || ability.ability || "";
      }
      return String(ability).trim();
    }).filter(Boolean);
  }

  function renderAbilities(unit, tank) {
    const abilities = modifiedTankAbilities(unit, tank);
    if (!abilities.length) return "";

    return `
      <div class="tank-abilities-inline">
        ${abilities.map((ability) =>
          `<button class="ability-name" type="button" data-ability="${escapeHtml(ability)}">${escapeHtml(ability)}</button>`
        ).join("")}
      </div>
    `;
  }

  function tankTypeDescription(type) {
    const source = catalog.tankTypeDescriptions ??
      catalog.tank_type_descriptions ??
      catalog.typeDescriptions ?? {};

    if (Array.isArray(source)) {
      const match = source.find((item) =>
        (item.type || item.name || item.id) === type
      );

      if (match?.description || match?.text) {
        return match.description || match.text;
      }
    }

    if (source && typeof source === "object" && source[type]) {
      const entry = source[type];
      return typeof entry === "string" ? entry : entry.description || entry.text || "";
    }

    const typeEntry = (catalog.tankTypes || []).find((item) =>
      item && typeof item === "object" &&
      (item.type || item.name || item.id) === type
    );

    if (typeEntry?.description || typeEntry?.text) {
      return typeEntry.description || typeEntry.text;
    }

    const descriptions = {
      "Light Tank": "Friendly Tanks shooting at a Tank within Close Range of this Tank gain +1 Firepower.",
      "Medium Tank": "When Shooting, this Tank may Re-roll a Blank Attack dice.",
      "Heavy Tank": "When Defending, this Tank may Re-roll a Blank Defence dice.",
      "Tank Destroyer": "This Tank gains +1 Survivability while in Cover.",
      "SPG": "Other Tanks do not block this Tanks Line of Sight."
    };

    return descriptions[type] || "";
  }

  function showAbilityInfo(name) {
    let dialog = document.getElementById("ability-dialog");

    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "ability-dialog";
      dialog.className = "card-dialog";

      dialog.innerHTML = `
        <div class="dialog-content">
          <div class="dialog-header">
            <div>
              <span class="dialog-kicker">ABILITY</span>
              <h2 id="ability-dialog-title"></h2>
            </div>
            <button type="button" id="close-ability-dialog" aria-label="Close">×</button>
          </div>
          <p id="ability-dialog-text"></p>
        </div>
      `;

      document.body.appendChild(dialog);

      dialog.querySelector("#close-ability-dialog").addEventListener("click", () =>
        dialog.close()
      );

      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
    }

    dialog.querySelector("#ability-dialog-title").textContent = name;
    dialog.querySelector("#ability-dialog-text").textContent =
      ABILITY_TEXT[name] || "Ability description has not been added yet.";

    dialog.showModal();
  }

  function renderRow(unit, index) {
    const selectedTank = tankById(unit.tankId);

    const choices = catalog.tanks.filter((tank) =>
      (state.nation === "all" || tank.nation === state.nation) &&
      (!unit.tankType || tank.tankType === unit.tankType)
    ).sort((left, right) =>
      right.points - left.points || left.name.localeCompare(right.name)
    );

    if (selectedTank && !choices.some((tank) =>
      String(tank.id) === String(selectedTank.id)
    )) {
      choices.unshift(selectedTank);
    }

    const tankOptions = choices.map((tank) => {
      const nationLabel = state.nation === "all"
        ? ` · ${tank.nation}`
        : "";

      return `<option value="${tank.id}" ${String(tank.id) === String(unit.tankId) ? "selected" : ""}>${tank.name} · ${romanTier(tank.tier)} tier${nationLabel} · ${tank.points} pts</option>`;
    }).join("");

    const types = catalog.tankTypes;

    const typePicker = `
      <div class="tank-picker-group tank-type-group">
        <label class="unit-select tank-type-select">
          <span>TANK TYPE</span>
          <select data-tank-type="${index}" aria-label="Tank type for roster entry ${index + 1}">
            <option value="">Any type</option>
            ${types.map((type) =>
              `<option value="${escapeHtml(type)}" ${unit.tankType === type ? "selected" : ""}>${escapeHtml(type)}</option>`
            ).join("")}
          </select>
        </label>
        <div class="tank-type-description">${escapeHtml(tankTypeDescription(unit.tankType))}</div>
      </div>
    `;

    const tankPicker = `
      <div class="tank-picker-group tank-name-group">
        <label class="unit-select tank-name-select">
          <span>TANK</span>
          <select data-tank="${index}" aria-label="Tank for roster entry ${index + 1}" ${choices.length ? "" : "disabled"}>
            <option value="">${choices.length ? "Select tank" : "No tanks in this nation"}</option>
            ${tankOptions}
          </select>
        </label>
        ${selectedTank ? renderAbilities(unit, selectedTank) : ""}
      </div>
    `;

    if (!selectedTank) {
      return `
        <article class="builder-unit tank-unselected">
          ${typePicker}${tankPicker}
          <button class="remove-button" type="button" data-remove="${index}" aria-label="Remove tank entry">×</button>
        </article>
      `;
    }

    const modifiedStats = modifiedTankStats(unit, selectedTank);
    const baseStats = {
      firepower: Number(selectedTank.firepower) || 0,
      survivability: Number(selectedTank.survivability) || 0,
      mobility: Number(selectedTank.mobility) || 0,
      initiative: Number(selectedTank.initiative) || 0
    };

    const hitPoints = modifiedStats.hitPoints;
    const totalHitPoints = modifiedStats.totalHitPoints;

    const hasPhaseInitiative =
      modifiedStats.movementInitiative !== modifiedStats.initiative ||
      modifiedStats.shootingInitiative !== modifiedStats.initiative;

    const initiativeExtra = hasPhaseInitiative
      ? `<span class="tank-stat-extra">M:${modifiedStats.movementInitiative} / S:${modifiedStats.shootingInitiative}</span>`
      : "";

    const slots = completeSlots(selectedTank, unit.upgradeSlots);
    const total = tankTotal(unit, selectedTank);

    const collapsedUpgrades = (unit.upgradeSlots || [])
      .map((slot) => {
        const upgrade = slot.customName ? slot : upgradeById(slot.cardId);
        if (!upgrade) return "";

        const isCrew = String(slot.category).startsWith("crew-seat-");
        const uniqueMarker = isCrew && isUniqueUpgrade(upgrade) ? " ★" : "";
        const abilities = isCrew ? crewAbilityNames(upgrade) : [];

        return `${upgrade.customName || upgrade.name}${uniqueMarker}${abilities.length ? ` (${abilities.join(", ")})` : ""}`;
      })
      .filter(Boolean);

    const collapsedUpgradeText = collapsedUpgrades.length
      ? collapsedUpgrades.map(escapeHtml).join(", ")
      : "No upgrades selected";

    return `
      <article class="builder-unit tank-selected ${unit.collapsed ? "is-collapsed" : ""}">
        ${typePicker}${tankPicker}

        <div class="tank-total">
          <span>TANK TOTAL</span>
          <output>${total}</output>
          <small>pts</small>
        </div>

        <div class="unit-actions">
          <button class="tank-collapse" type="button" data-collapse="${index}" title="${unit.collapsed ? "Expand" : "Collapse"} tank details" aria-label="${unit.collapsed ? "Expand" : "Collapse"} tank details">⌄</button>
          <button class="copy-unit" type="button" data-copy="${index}" title="Copy tank entry" aria-label="Copy ${escapeHtml(selectedTank.name)}">⧉</button>
          <button class="remove-button" type="button" data-remove="${index}" aria-label="Remove ${escapeHtml(selectedTank.name)}">×</button>
        </div>

        <div class="tank-details">
          <div class="tank-health">
            <div class="health-label">
              <span>HULL</span>
              <strong>${formatModifiedStat(
                (selectedTank.hitPoints || []).reduce(
                  (sum, value) => sum + (Number(value) || 0),
                  0
                ),
                totalHitPoints
              )} HP</strong>
            </div>
            <div class="health-track" role="img" aria-label="${totalHitPoints} hit points">
              ${hitPoints.map((count, stage) =>
                Array.from({ length: count }, () =>
                  `<span class="health-segment health-stage-${stage}" aria-hidden="true"></span>`
                ).join("")
              ).join("")}
            </div>
          </div>

          <div class="tank-stats">
            <div>
                          <span>FIREPOWER</span>
              <strong>${formatModifiedStat(baseStats.firepower, modifiedStats.firepower)}</strong>
            </div>
            <div>
              <span>SURVIVABILITY</span>
              <strong>${formatModifiedStat(baseStats.survivability, modifiedStats.survivability)}</strong>
            </div>
            <div>
              <span>MOBILITY</span>
              <strong>${formatModifiedStat(baseStats.mobility, modifiedStats.mobility)}</strong>
            </div>
            <div>
              <span>INITIATIVE</span>
              <strong>${formatModifiedStat(baseStats.initiative, modifiedStats.initiative)}${initiativeExtra}</strong>
            </div>
          </div>

          <div class="upgrade-slot-sections">
            ${slotSectionsForTank(selectedTank)
              .filter((section) => !["ammo", "consumables"].includes(section.id))
              .map((section) => `
                <section class="upgrade-section" data-section="${escapeHtml(section.id)}">
                  <h3>${escapeHtml(section.label)}</h3>
                  <div class="upgrade-grid">
                    ${slots.map((slot, slotIndex) => ({ slot, slotIndex }))
                      .filter(({ slot }) =>
                        slotDefinitionsForTank(selectedTank).find((definition) =>
                          definition.id === slot.category
                        )?.section === section.id
                      )
                      .map(({ slot, slotIndex }) =>
                        renderSlot(unit, selectedTank, index, slot, slotIndex)
                      ).join("")}
                  </div>
                </section>
              `).join("")}

            <div class="upgrade-pair-row">
              ${slotSectionsForTank(selectedTank)
                .filter((section) => ["ammo", "consumables"].includes(section.id))
                .map((section) => `
                  <section class="upgrade-section" data-section="${escapeHtml(section.id)}">
                    <h3>${escapeHtml(section.label)}</h3>
                    <div class="upgrade-grid">
                      ${slots.map((slot, slotIndex) => ({ slot, slotIndex }))
                        .filter(({ slot }) =>
                          slotDefinitionsForTank(selectedTank).find((definition) =>
                            definition.id === slot.category
                          )?.section === section.id
                        )
                        .map(({ slot, slotIndex }) =>
                          renderSlot(unit, selectedTank, index, slot, slotIndex)
                        ).join("")}
                    </div>
                  </section>
                `).join("")}
            </div>
          </div>
        </div>
        <div class="tank-collapsed-preview">
          <div class="tank-collapsed-upgrades">${collapsedUpgradeText}</div>
        </div>
      </article>
    `;
  }

  // Dynamically align buttons and tank total with their dropdowns.
  function alignDropdownButtons() {
    const roster = elements["roster-list"];

    roster.querySelectorAll(".upgrade-slot").forEach((slot) => {
      const select = slot.querySelector(".slot-select-wrap select");
      if (!select) return;

      const buttons = slot.querySelectorAll(".slot-info, .slot-clear");
      const selectRect = select.getBoundingClientRect();

      buttons.forEach((button) => {
        button.style.transform = "none";

        const buttonRect = button.getBoundingClientRect();

        const offset =
          selectRect.top + selectRect.height / 2 -
          (buttonRect.top + buttonRect.height / 2);

        button.style.transform = `translateY(${offset}px)`;
      });
    });

    roster.querySelectorAll(".builder-unit").forEach((unit) => {
      const select = unit.querySelector("[data-tank]");
      if (!select) return;

      const buttons =
        unit.querySelector(".unit-actions") ||
        unit.querySelector(":scope > .remove-button");

      if (!buttons) return;

      buttons.style.transform = "none";

      const selectRect = select.getBoundingClientRect();
      const buttonsRect = buttons.getBoundingClientRect();

      const offset =
        selectRect.top + selectRect.height / 2 -
        (buttonsRect.top + buttonsRect.height / 2);

      buttons.style.transform = `translateY(${offset}px)`;
    });

    roster.querySelectorAll(".builder-unit").forEach((unit) => {
      const select = unit.querySelector("[data-tank]");
      const total = unit.querySelector(".tank-total");
      const output = total?.querySelector("output");
      const small = total?.querySelector("small");

      if (!select || !total || !output) return;

      output.style.transform = "none";
      if (small) small.style.transform = "none";

      const selectRect = select.getBoundingClientRect();
      const outputRect = output.getBoundingClientRect();

      const offset =
        selectRect.top + selectRect.height / 2 -
        (outputRect.top + outputRect.height / 2);

      output.style.transform = `translateY(${offset}px)`;

      if (small) {
        small.style.transform = `translateY(${offset}px)`;
      }
    });
  }
    function render() {
    renderNations();

    elements["roster-name"].value = state.name;
    elements["point-limit"].value = state.pointLimit;
    elements["roster-list"].innerHTML = state.units.map(renderRow).join("");

    const selectedUnits = state.units.filter((unit) => tankById(unit.tankId));

    elements["roster-count"].textContent =
      `${selectedUnits.length} ${selectedUnits.length === 1 ? "tank" : "tanks"}`;

    const total = selectedUnits.reduce(
      (sum, unit) => sum + tankTotal(unit, tankById(unit.tankId)),
      0
    );

    elements["total-points"].textContent = total;

    let message = "Roster rules unverified";
    let status = "unknown";

    if (selectedUnits.length && state.pointLimit) {
      if (total > state.pointLimit) {
        message = `Over limit by ${total - state.pointLimit}`;
        status = "over";
      } else {
        message = "Point limit OK · roster rules unverified";
      }
    }

    elements["legality-row"].dataset.state = status;
    elements["legality-text"].textContent = message;

    updateAddressBar();
    requestAnimationFrame(alignDropdownButtons);
  }

  window.addEventListener("resize", () => {
    requestAnimationFrame(alignDropdownButtons);
  });

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("visible");
    clearTimeout(toastTimer);

    toastTimer = setTimeout(() =>
      elements.toast.classList.remove("visible"), 2400
    );
  }

  function makePayload() {
    return {
      schemaVersion: 2,
      name: state.name,
      pointLimit: state.pointLimit,
      units: state.units.map((unit) => ({
        tankType: unit.tankType || "",
        tankId: unit.tankId || null,
        upgradeSlots: (unit.upgradeSlots || []).map((slot) => ({
          category: slot.category || "all",
          cardId: slot.cardId || "",
          ...(slot.customName
            ? { customName: slot.customName, points: slot.points ?? null }
            : {})
        }))
      }))
    };
  }

  // ---------- Printable roster ----------

  function printRoster() {
    const selectedUnits = state.units
      .map((unit) => {
        const tank = tankById(unit.tankId);
        return tank ? { unit, tank } : null;
      })
      .filter(Boolean);

    if (!selectedUnits.length) {
      showToast("Add at least one tank before printing.");
      return;
    }

    const payload = makePayload();
    payload.units = payload.units.filter((unit) => unit.tankId);

    const rosterTotal = selectedUnits.reduce(
      (sum, { unit, tank }) => sum + tankTotal(unit, tank),
      0
    );

    const categoryOrder = [
      "crew", "mods", "equipment", "ammo", "consumables", "other"
    ];

    function formatNumber(value) {
      return Number.isFinite(Number(value)) ? Number(value) : 0;
    }

    function formatStat(base, modified) {
      return String(base) === String(modified)
        ? escapeHtml(base)
        : `${escapeHtml(base)} <span class="modified-stat">(${escapeHtml(modified)})</span>`;
    }

    function getUpgradeFromSlot(slot) {
      if (slot.customName) {
        return {
          name: slot.customName,
          points: Number.isInteger(slot.points) ? slot.points : 0,
          unique: false
        };
      }

      const upgrade = upgradeById(slot.cardId);
      if (!upgrade) return null;

      return {
        ...upgrade,
        unique: isUniqueUpgrade(upgrade)
      };
    }

    function getSlotDefinition(slot, tank) {
      return slotDefinitionsForTank(tank).find(
        (definition) => definition.id === slot.category
      );
    }

    function renderTank(unit, tank, index) {
      const modified = modifiedTankStats(unit, tank);
      const total = tankTotal(unit, tank);

      const base = {
        firepower: formatNumber(tank.firepower),
        survivability: formatNumber(tank.survivability),
        mobility: formatNumber(tank.mobility),
        initiative: formatNumber(tank.initiative),
        hitPoints: (tank.hitPoints || []).map(formatNumber)
      };

      const baseTotalHP = base.hitPoints.reduce(
        (sum, value) => sum + value,
        0
      );

      const modifiedTotalHP = modified.totalHitPoints;

      const hasPhaseInitiative =
        modified.movementInitiative !== modified.initiative ||
        modified.shootingInitiative !== modified.initiative;

      const stats = [
        `Firepower ${formatStat(base.firepower, modified.firepower)}`,
        `Survivability ${formatStat(base.survivability, modified.survivability)}`,
        `Mobility ${formatStat(base.mobility, modified.mobility)}`,
        `Initiative ${formatStat(base.initiative, modified.initiative)}`
      ];

      const typeAbility = tankTypeDescription(tank.tankType);
      const abilities = modifiedTankAbilities(unit, tank);
      const abilityReport = abilities.length
        ? `
          <div class="tank-abilities-report">
            <strong>Tank abilities:</strong>
            ${abilities.map((ability) => `
              <div class="ability-report-entry">
                <strong>${escapeHtml(ability)}</strong>
                <span>${escapeHtml(ABILITY_TEXT[ability] || "Ability description has not been added yet.")}</span>
              </div>
            `).join("")}
          </div>
        `
        : "";

      if (hasPhaseInitiative) {
        stats.push(
          `Movement ${modified.movementInitiative}`,
          `Shooting ${modified.shootingInitiative}`
        );
      }

      stats.push(
        `Hull HP ${formatStat(base.hitPoints.join("/"), modified.hitPoints.join("/"))}`,
        `Total HP ${formatStat(baseTotalHP, modifiedTotalHP)}`
      );

      const upgradesByCategory = {};

      (unit.upgradeSlots || []).forEach((slot) => {
        const upgrade = getUpgradeFromSlot(slot);
        if (!upgrade) return;

        const definition = getSlotDefinition(slot, tank);
        const category = definition?.section || "other";
        const slotName = definition?.label || slot.category;

        if (!upgradesByCategory[category]) {
          upgradesByCategory[category] = [];
        }

        upgradesByCategory[category].push({
          ...upgrade,
          slotName
        });
      });

      const upgradeSections = categoryOrder
        .filter((category) => upgradesByCategory[category]?.length)
        .map((category) => `
          <div class="upgrade-group">
            <strong>${escapeHtml({
              crew: "Crew",
              mods: "Modules",
              equipment: "Equipment",
              ammo: "Ammo",
              consumables: "Consumables",
              other: "Other"
            }[category] || category)}:</strong>
            ${upgradesByCategory[category].map((upgrade) => `
              <span class="upgrade-entry">
                ${escapeHtml(upgrade.slotName)}:
                ${escapeHtml(upgrade.name)}
                ${upgrade.unique ? '<span class="unique-marker">★</span>' : ""}
                <span class="upgrade-cost">(${formatNumber(upgrade.points)} pts)</span>
              </span>
            `).join("; ")}
          </div>
        `).join("");

      return `
        <article class="tank-report">
          <div class="tank-heading">
            <div>
              <strong class="tank-index">${index + 1}.</strong>
              <strong class="tank-name">${escapeHtml(tank.name)}</strong>
              <span class="tank-identification">
                ${escapeHtml(tank.tankType)} ·
                ${escapeHtml(tank.nation)} ·
                Tier ${escapeHtml(romanTier(tank.tier))}
                              </span>
            </div>
            <strong class="tank-points">${total} pts</strong>
          </div>

          <div class="tank-stats">
            ${stats.map((stat) => `<span>${stat}</span>`).join(" · ")}
          </div>

          ${typeAbility ? `<div class="tank-type-ability"><strong>${escapeHtml(tank.tankType)} ability:</strong> ${escapeHtml(typeAbility)}</div>` : ""}
          ${abilityReport}

          <div class="tank-upgrades">
            ${upgradeSections || '<span class="empty-upgrades">No upgrades selected.</span>'}
          </div>
        </article>
      `;
    }

    const tankReports = selectedUnits.map(({ unit, tank }, index) =>
      renderTank(unit, tank, index)
    ).join("");

    const jsonText = JSON.stringify(payload, null, 2);

    const printWindow = window.open("", "_blank", "width=1000,height=800");

    if (!printWindow) {
      showToast("Allow pop-ups to open the print view.");
      return;
    }

    printWindow.document.open();

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${escapeHtml(state.name)} - Platoon Roster</title>

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            padding: 18px;
            color: #222;
            background: #fff;
            font-family: Arial, Helvetica, sans-serif;
            font-size: 10px;
            line-height: 1.3;
          }

          h1 {
            margin: 0;
            font-size: 19px;
          }

          .report-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 12px;
            padding-bottom: 8px;
            margin-bottom: 9px;
            border-bottom: 2px solid #222;
          }

          .report-subtitle,
          .roster-limit {
            margin: 3px 0 0;
            color: #666;
            font-size: 9px;
          }

          .roster-total {
            flex-shrink: 0;
            text-align: right;
          }

          .roster-total span {
            display: block;
            color: #666;
            font-size: 8px;
            font-weight: bold;
            letter-spacing: .05em;
          }

          .roster-total strong {
            font-size: 17px;
          }

          .tank-report {
            padding: 7px 0;
            border-bottom: 1px solid #bbb;
            break-inside: avoid;
          }

          .tank-heading {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            gap: 10px;
            margin-bottom: 3px;
          }

          .tank-index {
            margin-right: 3px;
            color: #666;
          }

          .tank-name {
            font-size: 12px;
          }

          .tank-identification {
            margin-left: 5px;
            color: #666;
            font-size: 9px;
          }

          .tank-points {
            flex-shrink: 0;
            font-size: 11px;
            white-space: nowrap;
          }

          .tank-stats {
            margin-bottom: 4px;
            line-height: 1.5;
          }

          .tank-stats > span {
            white-space: nowrap;
          }

          .modified-stat {
            font-weight: bold;
            color: #18743a;
          }

          .tank-type-ability,
          .tank-abilities-report {
            margin: 3px 0;
            font-size: 9px;
            line-height: 1.4;
          }

          .tank-abilities-report > strong {
            display: block;
            margin-bottom: 1px;
          }

          .ability-report-entry {
            margin-left: 8px;
          }

          .ability-report-entry > strong::after {
            content: ": ";
          }

          .tank-upgrades {
            font-size: 9px;
            line-height: 1.45;
          }

          .upgrade-group {
            margin-top: 2px;
          }

          .upgrade-group > strong {
            margin-right: 3px;
          }

          .upgrade-entry {
            white-space: normal;
          }

          .upgrade-cost {
            color: #666;
            white-space: nowrap;
          }

          .unique-marker {
            color: #986500;
            font-weight: bold;
          }

          .empty-upgrades {
            color: #777;
            font-style: italic;
          }

          .print-actions {
            display: flex;
            justify-content: flex-end;
            gap: 6px;
            margin-bottom: 10px;
          }

          .print-actions button {
            padding: 6px 12px;
            border: 1px solid #777;
            border-radius: 3px;
            background: #fff;
            color: #222;
            font-size: 11px;
            cursor: pointer;
          }

          @page {
            size: A4;
            margin: 10mm;
          }

          @media print {
            body {
              padding: 0;
              font-size: 9px;
            }

            .print-actions {
              display: none;
            }

            .tank-report {
              break-inside: avoid;
            }

          }

          @media screen and (max-width: 650px) {
            body {
              padding: 12px;
            }

            .tank-identification {
              display: block;
              margin: 2px 0 0;
            }
          }
        </style>
      </head>

      <body>
        <div class="print-actions">
          <button type="button" id="print-document">Print roster</button>
          <button type="button" id="copy-json">Copy JSON</button>
          <button type="button" id="close-document">Close</button>
        </div>

        <header class="report-header">
          <div>
            <h1>${escapeHtml(state.name)}</h1>
            <p class="report-subtitle">World of Tanks Miniatures · Platoon roster</p>
            <p class="roster-limit">
              Limit: ${escapeHtml(state.pointLimit)} pts ·
              ${selectedUnits.length} ${selectedUnits.length === 1 ? "tank" : "tanks"}
            </p>
          </div>

          <div class="roster-total">
            <span>ROSTER TOTAL</span>
            <strong>${rosterTotal} pts</strong>
            <div class="roster-limit">
              ${rosterTotal <= state.pointLimit
                ? `${state.pointLimit - rosterTotal} pts remaining`
                : `${rosterTotal - state.pointLimit} pts over limit`}
            </div>
          </div>
        </header>

        <main>
          ${tankReports}
        </main>

        <script>
          document.getElementById("print-document").addEventListener("click", () => {
            window.print();
          });

          document.getElementById("copy-json").addEventListener("click", async () => {
            const json = ${JSON.stringify(jsonText)};

            try {
              if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(json);
              } else {
                const textarea = document.createElement("textarea");
                textarea.value = json;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                const copied = document.execCommand("copy");
                textarea.remove();
                if (!copied) throw new Error("Clipboard copy failed");
              }

              const button = document.getElementById("copy-json");
              button.textContent = "JSON copied";
              setTimeout(() => { button.textContent = "Copy JSON"; }, 1800);
            } catch (error) {
              window.prompt("Copy roster JSON:", json);
            }
          });

          document.getElementById("close-document").addEventListener("click", () => {
            window.close();
          });
        <\/script>
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    showToast("Print view opened.");
  }


  function removeDuplicateUniqueUpgrades(units) {
    const seen = new Set();

    units.forEach((unit) => (unit.upgradeSlots || []).forEach((slot) => {
      const upgrade = upgradeById(slot.cardId);
      if (!isUniqueUpgrade(upgrade)) return;

      if (seen.has(String(upgrade.id))) {
        slot.cardId = "";
      } else {
        seen.add(String(upgrade.id));
      }
    }));
  }

  function loadPayload(payload) {
    if (
      !payload ||
      ![1, 2].includes(payload.schemaVersion) ||
      !Array.isArray(payload.units) ||
      payload.units.length > 100
    ) {
      throw new Error("Invalid roster file.");
    }

    const units = payload.units.map((unit) => {
      if (
        !unit ||
        typeof unit.tankType !== "string" ||
        (unit.tankType && !catalog.tankTypes.includes(unit.tankType))
      ) {
        throw new Error("Invalid tank type in roster.");
      }

      const tank = unit.tankId ? tankById(unit.tankId) : null;

      if (unit.tankId && (!tank || tank.tankType !== unit.tankType)) {
        throw new Error("Tank does not match its selected type.");
      }

      const slots = (unit.upgradeSlots || []).map((slot) => {
        if (!slot || typeof slot.category !== "string") {
          throw new Error("Invalid upgrade category.");
        }

        if (slot.cardId && !upgradeById(slot.cardId)) {
          throw new Error("Unknown upgrade card.");
        }

        if (
          slot.customName !== undefined &&
          (typeof slot.customName !== "string" || slot.customName.length > 60)
        ) {
          throw new Error("Invalid custom upgrade name.");
        }

        const selectedCard = slot.cardId ? upgradeById(slot.cardId) : null;
        const category = selectedCard
          ? slotForUpgradeType(selectedCard.type, tank)
          : slot.category;

        return {
          category,
          cardId: slot.cardId || "",
          ...(slot.customName
            ? {
                customName: slot.customName,
                points: Number.isInteger(slot.points) ? slot.points : null
              }
            : {})
        };
      });

      if (payload.schemaVersion === 1) {
        for (const oldUpgrade of unit.upgrades || []) {
          const match = catalog.upgrades.find((upgrade) =>
            upgrade.name.toLowerCase() === String(oldUpgrade.name).toLowerCase()
          );

          if (match) {
            slots.push({
              category: slotForUpgradeType(match.type, tank),
              cardId: match.id
            });
          } else if (oldUpgrade.name) {
            slots.push({
              category: slotForUpgradeType("Crew - Any", tank),
              cardId: "",
              customName: String(oldUpgrade.name).slice(0, 60),
              points: Number.isInteger(oldUpgrade.points) ? oldUpgrade.points : null
            });
          }
        }
      }

      if (tank) {
        slots.splice(
          0,
          slots.length,
          ...completeSlots(
            tank,
            payload.schemaVersion === 1 && !slots.length
              ? defaultSlots(tank)
              : slots
          )
        );
      }

      return {
        tankType: unit.tankType,
        tankId: tank?.id || "",
        upgradeSlots: slots
      };
    });

    if (
      payload.pointLimit !== null &&
      payload.pointLimit !== undefined &&
      (
        !Number.isInteger(payload.pointLimit) ||
        payload.pointLimit < 1 ||
        payload.pointLimit > 999
      )
    ) {
      throw new Error("Invalid point target.");
    }

    state.name = typeof payload.name === "string"
      ? payload.name.slice(0, 50)
      : "Untitled platoon";

    state.pointLimit = payload.pointLimit ?? 200;
    state.units = units.length ? units : [blankUnit()];

    removeDuplicateUniqueUpgrades(state.units);
    ensureTrailingRow();
    render();
  }

  function ensureTrailingRow() {
    if (!state.units.length) state.units.push(blankUnit());

    if (state.units[state.units.length - 1].tankId) {
      state.units.push(blankUnit());
    }
  }

  // ---------- Compact share-link encoding ----------
  // Share links contain only the platoon name, selected tank IDs and
  // selected upgrade IDs. All other information is rebuilt from WOT_CATALOG.

  function base64UrlEncode(value) {
    const bytes = new TextEncoder().encode(String(value));
    let binary = "";

    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });

    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  function base64UrlDecode(value) {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0)
    );

    return new TextDecoder().decode(bytes);
  }

  function encodeCompactId(id) {
    if (
      typeof id === "number" &&
      Number.isSafeInteger(id) &&
      id >= 0
    ) {
      return `n${id.toString(36)}`;
    }

    return `s${base64UrlEncode(String(id))}`;
  }

  function decodeCompactId(token) {
    if (typeof token !== "string" || token.length < 2) {
      throw new Error("Invalid ID in share link.");
    }

    if (token[0] === "n") {
      const value = Number.parseInt(token.slice(1), 36);

      if (!Number.isSafeInteger(value) || value < 0) {
        throw new Error("Invalid numeric ID in share link.");
      }

      return value;
    }

    if (token[0] === "s") {
      return base64UrlDecode(token.slice(1));
    }

    throw new Error("Unknown ID format in share link.");
  }

  function encodePayload() {
    const encodedName = encodeURIComponent(state.name).replace(/~/g, "%7E");

    const encodedUnits = state.units
      .map((unit) => {
        const tank = tankById(unit.tankId);
        if (!tank) return "";

        const slots = completeSlots(tank, unit.upgradeSlots);

        const encodedUpgrades = slots
          .map((slot, slotIndex) => {
            if (!slot.cardId) return "";

            const upgrade = upgradeById(slot.cardId);
            if (!upgrade) return "";

            return `${slotIndex.toString(36)}.${encodeCompactId(upgrade.id)}`;
          })
          .filter(Boolean)
          .join(",");

        return `${encodeCompactId(tank.id)}:${encodedUpgrades}`;
      })
      .filter(Boolean)
      .join(";");

    return `v3~${encodedName}~${encodedUnits}`;
  }

  function decodeCompactPayload(encoded) {
    const parts = encoded.split("~");

    if (parts.length !== 3 || parts[0] !== "v3") {
      throw new Error("Invalid compact roster link.");
    }

    let name;

    try {
      name = decodeURIComponent(parts[1]).slice(0, 50);
    } catch {
      throw new Error("Invalid platoon name in share link.");
    }

    const units = [];

    if (parts[2]) {
      for (const encodedUnit of parts[2].split(";")) {
        const separator = encodedUnit.indexOf(":");
        if (separator < 1) {
          throw new Error("Invalid tank entry in share link.");
        }

        const tankId = decodeCompactId(encodedUnit.slice(0, separator));
        const tank = tankById(tankId);

        if (!tank) {
          throw new Error("A tank in this link is not present in the current catalog.");
        }

        const slots = defaultSlots(tank);
        const encodedUpgrades = encodedUnit.slice(separator + 1);

        if (encodedUpgrades) {
          for (const pair of encodedUpgrades.split(",")) {
            const pairSeparator = pair.indexOf(".");
            if (pairSeparator < 1) {
              throw new Error("Invalid upgrade entry in share link.");
            }

            const slotIndex = Number.parseInt(pair.slice(0, pairSeparator), 36);
            const upgradeId = decodeCompactId(pair.slice(pairSeparator + 1));
            const upgrade = upgradeById(upgradeId);

            if (
              !Number.isInteger(slotIndex) ||
              slotIndex < 0 ||
              slotIndex >= slots.length ||
              !upgrade
            ) {
              throw new Error("An upgrade in this link is not valid for the current catalog.");
            }

            slots[slotIndex].cardId = upgrade.id;
          }
        }

        units.push({
          tankType: tank.tankType,
          tankId: tank.id,
          upgradeSlots: slots
        });
      }
    }

    state.name = name;
    state.pointLimit = 200;
    state.units = units.length ? units : [blankUnit()];

    removeDuplicateUniqueUpgrades(state.units);
    ensureTrailingRow();
    render();
  }

  function decodePayload(encoded) {
    // New links use compact ID-only encoding. Older Base64/JSON links
    // remain supported so previously shared rosters continue to work.
    if (encoded.startsWith("v3~")) {
      decodeCompactPayload(encoded);
      return;
    }

    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0)
    );

    loadPayload(JSON.parse(new TextDecoder().decode(bytes)));
  }

  // Keep the address bar synchronized with the current roster without
  // adding a browser-history entry for every edit.
  function updateAddressBar() {
    const url = new URL(window.location.href);
    url.searchParams.delete("roster");
    url.searchParams.delete("nation");

    if (state.nation !== "all") {
      url.searchParams.set("nation", state.nation);
    }

    const encoded = encodePayload();
    const shareUrl = new URL(url.href);
    shareUrl.searchParams.set("roster", encoded);

    // Keep the existing page URL usable if the roster becomes too large
    // for a practical share link. The Share/Copy Link actions stay unchanged.
    if (shareUrl.href.length > 7000) return;

    window.history.replaceState(null, "", shareUrl.href);
  }

  async function shareLink() {
    const link = new URL(window.location.href);
    const nation = state.nation;

    link.search = "";
    link.hash = "";

    if (nation !== "all") link.searchParams.set("nation", nation);

    link.searchParams.set("roster", encodePayload());

    if (link.href.length > 7000) {
      return showToast("Roster too large for a link; export JSON.");
    }

    try {
      await navigator.clipboard.writeText(link.href);
      showToast("Link copied.");
    } catch {
      window.prompt("Copy share link", link.href);
    }
  }

  function addBlankAfter(index) {
    if (!state.units.some((unit, unitIndex) =>
      unitIndex > index && !unit.tankType && !unit.tankId
    )) {
      state.units.splice(index + 1, 0, blankUnit());
    }
  }

  elements["roster-list"].addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove]");
    const copy = event.target.closest("[data-copy]");
    const abilityInfo = event.target.closest("[data-ability]");
    const clearSlot = event.target.closest("[data-clear-slot]");
    const collapse = event.target.closest("[data-collapse]");

    if (clearSlot) {
      const [unitIndex, slotIndex] =
        clearSlot.dataset.clearSlot.split(":").map(Number);

      const slot = state.units[unitIndex]?.upgradeSlots?.[slotIndex];

      if (slot) {
        slot.cardId = "";
        delete slot.customName;
        delete slot.points;
      }
    } else if (collapse) {
      const unit = state.units[Number(collapse.dataset.collapse)];
      if (unit) unit.collapsed = !unit.collapsed;
    } else if (remove) {
      state.units.splice(Number(remove.dataset.remove), 1);
      ensureTrailingRow();
    } else if (copy) {
      const unitIndex = Number(copy.dataset.copy);
      const source = state.units[unitIndex];

      state.units.splice(unitIndex + 1, 0, {
        ...source,
        upgradeSlots: (source.upgradeSlots || []).map((slot) => {
          const upgrade = upgradeById(slot.cardId);

          return isUniqueUpgrade(upgrade)
            ? { ...slot, cardId: "", customName: undefined, points: undefined }
            : { ...slot };
        })
      });

      ensureTrailingRow();
    } else if (abilityInfo) {
      showAbilityInfo(abilityInfo.dataset.ability);
      return;
    } else {
      return;
    }

    render();
  });
  
function getEquippableOnText(card) {
  const restrictions = card.restrictions;

  if (!restrictions) {
    return card.equippableOn || "Not specified";
  }

  if (typeof restrictions === "string") {
    return restrictions || "Not specified";
  }

  function describeRule(rule) {
    if (!rule || !rule.type) return "";

    const value = String(rule.value ?? "");

    switch (rule.type.toLowerCase()) {
      case "vehicle":
        return value === "any" ? "All vehicles" : value;

      case "tank":
      case "tankname":
        return value;

      case "tanktype":
        return value.replace(/_/g, " ");

      case "nation":
        return value === "not_russian"
          ? "Any nation except Russian"
          : value;

      case "ability":
        return rule.operator === "absent"
          ? `Without ${value}`
          : `With ${value}`;

      case "stat": {
        const operators = {
          ">=": "or greater",
          "<=": "or less",
          ">": "more than",
          "<": "less than",
          "=": "exactly",
          "==": "exactly"
        };

        return `${rule.stat} ${value} ${operators[rule.operator] || rule.operator}`;
      }

      case "upgrade":
        return rule.category
          ? `${value} ${rule.category}`
          : value;

      default:
        return value;
    }
  }

  function describeGroup(rules, separator) {
    return rules
      .map(describeRule)
      .filter(Boolean)
      .join(separator);
  }

  if (Array.isArray(restrictions)) {
    return describeGroup(restrictions, "; ") || "Not specified";
  }

  if (typeof restrictions === "object") {
    if (restrictions.type) {
      return describeRule(restrictions) || "Not specified";
    }

    const parts = [];

    if (Array.isArray(restrictions.allOf)) {
      const allOf = describeGroup(restrictions.allOf, " and ");
      if (allOf) parts.push(allOf);
    }

    if (Array.isArray(restrictions.anyOf)) {
      const anyOf = describeGroup(restrictions.anyOf, "; ");
      if (anyOf) parts.push(anyOf);
    }

    return parts.join(" and ") || "Not specified";
  }

  return "Not specified";
}
  
  document.addEventListener("click", (event) => {
    const cardInfo = event.target.closest("[data-card-info]");
    if (!cardInfo) return;

    const card = upgradeById(cardInfo.dataset.cardInfo);
    const dialog = elements["card-dialog"];

    if (!card || !dialog) return;

    if (!dialog.isConnected) {
      document.body.appendChild(dialog);
    }

    elements["card-dialog-type"].textContent = card.type.toUpperCase();
    elements["card-dialog-title"].textContent = card.name;
    elements["card-dialog-points"].textContent = `${card.points} points`;
    elements["card-dialog-effect"].innerHTML =
      escapeHtml(card.effect || "No card text provided.").replace(
        /\bBig Gun\b/gi,
        '<button class="ability-name" type="button" data-ability="Big Gun">$&</button>'
      );
    elements["card-dialog-effect"].addEventListener("click", (event) => {
      const ability = event.target.closest("[data-ability]");
      if (ability) showAbilityInfo(ability.dataset.ability);
    });

    const restrictions = Array.isArray(card.restrictions)
      ? card.restrictions
      : [card.restrictions || "All vehicles"];

    elements["card-dialog-equippable"].textContent = getEquippableOnText(card);

    const availability = Array.isArray(card.availability)
      ? card.availability
      : String(card.availability || "").split(",");

    elements["card-dialog-availability"].textContent =
      availability.map(source => String(source).trim()).filter(Boolean).join(", ") ||
      "Not specified";

    if (!dialog.open) dialog.showModal();
  });

  elements["roster-list"].addEventListener("change", (event) => {
    const typeInput = event.target.closest("[data-tank-type]");
    const tankInput = event.target.closest("[data-tank]");
    const cardInput = event.target.closest("[data-slot-card]");

    if (typeInput) {
      const unit = state.units[Number(typeInput.dataset.tankType)];

      unit.tankType = typeInput.value;
      unit.tankId = "";
      unit.upgradeSlots = [];
    } else if (tankInput) {
      const index = Number(tankInput.dataset.tank);
      const unit = state.units[index];

      unit.tankId = tankInput.value;

      const selectedTank = tankById(unit.tankId);

      if (selectedTank) unit.tankType = selectedTank.tankType;

      unit.upgradeSlots = selectedTank ? defaultSlots(selectedTank) : [];

      if (selectedTank) addBlankAfter(index);
    } else if (cardInput) {
      const [unitIndex, slotIndex] =
        cardInput.dataset.slotCard.split(":").map(Number);

      const slot = state.units[unitIndex].upgradeSlots[slotIndex];

      slot.cardId = cardInput.value;
      delete slot.customName;
      delete slot.points;

      const chosen = slot.cardId ? upgradeById(slot.cardId) : null;

      if (isUniqueUpgrade(chosen)) {
        state.units.forEach((otherUnit, otherUnitIndex) => {
          (otherUnit.upgradeSlots || []).forEach((otherSlot, otherSlotIndex) => {
            if (otherUnitIndex === unitIndex && otherSlotIndex === slotIndex) {
              return;
            }

            const otherUpgrade = upgradeById(otherSlot.cardId);

            if (
              isUniqueUpgrade(otherUpgrade) &&
              String(otherUpgrade.id) === String(chosen.id)
            ) {
              otherSlot.cardId = "";
            }
          });
        });
      }
    } else {
      return;
    }

    render();
  });

  elements["roster-name"].addEventListener("input", (event) => {
    state.name = event.target.value.slice(0, 50);
    updateAddressBar();
  });

  elements["point-limit"].addEventListener("input", (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 3);
    event.target.value = digits;

    const value = digits === "" ? 200 : Number(digits);

    state.pointLimit =
      Number.isInteger(value) && value >= 1 && value <= 999 ? value : 200;

    render();
  });

  elements["clear-button"].addEventListener("click", () => {
    state.units = [blankUnit()];
    render();
  });

  elements["share-button"].addEventListener("click", shareLink);
  elements["copy-link-button"].addEventListener("click", shareLink);

  elements["export-button"].addEventListener("click", () => {
    const blob = new Blob(
      [JSON.stringify(makePayload(), null, 2)],
      { type: "application/json" }
    );

    const download = document.createElement("a");
    download.href = URL.createObjectURL(blob);
    download.download =
      `${state.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "platoon"}.json`;

    download.click();
    URL.revokeObjectURL(download.href);

    showToast("JSON exported.");
  });

  // Create the Print button next to the existing JSON export button.
  const printButton = document.createElement("button");
  printButton.id = "print-button";
  printButton.type = "button";
  printButton.textContent = "Print";
  printButton.title = "Open printable roster summary";

  // Reuse the existing export button's styling.
  printButton.className = elements["export-button"].className;

  elements["export-button"].insertAdjacentElement("afterend", printButton);
  printButton.addEventListener("click", printRoster);

  elements["import-button"].addEventListener("click", () =>
    elements["import-file"].click()
  );

  elements["close-card-dialog"].addEventListener("click", () =>
    elements["card-dialog"].close()
  );

  elements["import-file"].addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      loadPayload(JSON.parse(await file.text()));
      showToast("Roster imported.");
    } catch (error) {
      showToast(error.message || "Invalid roster file.");
    }

    event.target.value = "";
  });

  renderNations();

  const sharedRoster = new URLSearchParams(window.location.search).get("roster");

  if (sharedRoster) {
    try {
      decodePayload(sharedRoster);
    } catch (error) {
      showToast(error.message || "Invalid share link.");
      render();
    }
  } else {
    render();
  }
}());
