"use strict";
const common_vendor = require("../common/vendor.js");
const utils_storage = require("../utils/storage.js");
const useProjectStore = common_vendor.defineStore("project", () => {
  const currentPattern = common_vendor.ref(null);
  const savedPatterns = common_vendor.ref(utils_storage.loadPatterns());
  function setCurrentPattern(pattern) {
    currentPattern.value = pattern;
  }
  function persist(pattern) {
    pattern.updatedAt = Date.now();
    utils_storage.savePattern(pattern);
    savedPatterns.value = utils_storage.loadPatterns();
  }
  function saveCurrent() {
    if (currentPattern.value) {
      persist(currentPattern.value);
    }
  }
  function loadById(id) {
    const p = utils_storage.loadPatternById(id);
    if (p)
      currentPattern.value = p;
    return p;
  }
  function deleteById(id) {
    var _a;
    utils_storage.deletePattern(id);
    savedPatterns.value = utils_storage.loadPatterns();
    if (((_a = currentPattern.value) == null ? void 0 : _a.id) === id) {
      currentPattern.value = null;
    }
  }
  function refreshList() {
    savedPatterns.value = utils_storage.loadPatterns();
  }
  return {
    currentPattern,
    savedPatterns,
    setCurrentPattern,
    persist,
    saveCurrent,
    loadById,
    deleteById,
    refreshList
  };
});
exports.useProjectStore = useProjectStore;
