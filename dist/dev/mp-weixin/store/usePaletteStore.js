"use strict";
const common_vendor = require("../common/vendor.js");
const utils_defaultPalette = require("../utils/default-palette.js");
const utils_storage = require("../utils/storage.js");
const usePaletteStore = common_vendor.defineStore("palette", () => {
  const builtInColors = common_vendor.ref([...utils_defaultPalette.DEFAULT_PALETTE]);
  const customColors = common_vendor.ref(utils_storage.loadCustomColors());
  const allColors = common_vendor.computed(() => [...builtInColors.value, ...customColors.value]);
  const colorsByCategory = common_vendor.computed(() => {
    const map = /* @__PURE__ */ new Map();
    for (const color of allColors.value) {
      const cat = color.category;
      if (!map.has(cat))
        map.set(cat, []);
      map.get(cat).push(color);
    }
    return map;
  });
  function findColorById(id) {
    return allColors.value.find((c) => c.id === id);
  }
  function addCustomColor(color) {
    color.isCustom = true;
    color.category = "custom";
    customColors.value.push(color);
    persist();
  }
  function removeCustomColor(id) {
    customColors.value = customColors.value.filter((c) => c.id !== id);
    persist();
  }
  function updateCustomColor(id, updates) {
    const idx = customColors.value.findIndex((c) => c.id === id);
    if (idx >= 0) {
      customColors.value[idx] = { ...customColors.value[idx], ...updates };
      persist();
    }
  }
  function persist() {
    utils_storage.saveCustomColors(customColors.value);
  }
  return {
    builtInColors,
    customColors,
    allColors,
    colorsByCategory,
    findColorById,
    addCustomColor,
    removeCustomColor,
    updateCustomColor
  };
});
exports.usePaletteStore = usePaletteStore;
