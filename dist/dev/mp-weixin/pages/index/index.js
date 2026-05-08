"use strict";
const common_vendor = require("../../common/vendor.js");
const store_useProjectStore = require("../../store/useProjectStore.js");
const store_usePaletteStore = require("../../store/usePaletteStore.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const projectStore = store_useProjectStore.useProjectStore();
    const paletteStore = store_usePaletteStore.usePaletteStore();
    const patternCount = common_vendor.computed(() => projectStore.savedPatterns.length);
    const colorCount = common_vendor.computed(() => paletteStore.allColors.length);
    const quickPresets = [
      { label: "1块板", width: 29, height: 29 },
      { label: "2块板", width: 58, height: 29 },
      { label: "4块板", width: 58, height: 58 },
      { label: "自定义", width: 0, height: 0 }
    ];
    function goEditor() {
      common_vendor.index.navigateTo({ url: "/pages/editor/index" });
    }
    function goWithPreset(preset) {
      const params = preset.width > 0 ? `?width=${preset.width}&height=${preset.height}` : "";
      common_vendor.index.navigateTo({ url: `/pages/editor/index${params}` });
    }
    function goMyPatterns() {
      common_vendor.index.navigateTo({ url: "/pages/my-patterns/index" });
    }
    function goPalette() {
      common_vendor.index.navigateTo({ url: "/pages/palette/index" });
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(goEditor, "89"),
        b: common_vendor.f(quickPresets, (preset, k0, i0) => {
          return {
            a: common_vendor.t(preset.width),
            b: common_vendor.t(preset.height),
            c: common_vendor.t(preset.label),
            d: preset.label,
            e: common_vendor.o(($event) => goWithPreset(preset), preset.label)
          };
        }),
        c: common_vendor.t(patternCount.value),
        d: common_vendor.o(goMyPatterns, "d6"),
        e: common_vendor.t(colorCount.value),
        f: common_vendor.o(goPalette, "63")
      };
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-83a5a03c"]]);
wx.createPage(MiniProgramPage);
