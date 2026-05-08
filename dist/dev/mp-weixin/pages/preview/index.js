"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_storage = require("../../utils/storage.js");
const store_usePaletteStore = require("../../store/usePaletteStore.js");
if (!Math) {
  (MaterialList + StepGuide)();
}
const MaterialList = () => "../../components/MaterialList.js";
const StepGuide = () => "../../components/StepGuide.js";
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const paletteStore = store_usePaletteStore.usePaletteStore();
    const activeTab = common_vendor.ref(0);
    const pattern = common_vendor.ref(null);
    const colorIds = common_vendor.ref([]);
    const cellSize = common_vendor.ref(14);
    const gridImagePath = common_vendor.ref("");
    const zoomPercent = common_vendor.computed(() => Math.round(cellSize.value / 14 * 100));
    const displayWidth = common_vendor.computed(() => pattern.value ? pattern.value.gridWidth * cellSize.value : 0);
    const legendItems = common_vendor.computed(() => {
      const seen = /* @__PURE__ */ new Set();
      const items = [];
      for (const id of colorIds.value) {
        if (!seen.has(id)) {
          seen.add(id);
          const c = paletteStore.findColorById(id);
          items.push({ id, hex: (c == null ? void 0 : c.hex) || "#CCC", name: (c == null ? void 0 : c.nameZh) || id });
        }
      }
      return items;
    });
    function showGrid() {
      activeTab.value = 0;
    }
    function showMaterials() {
      activeTab.value = 1;
    }
    function showSteps() {
      activeTab.value = 2;
    }
    common_vendor.onLoad((query) => {
      if (query == null ? void 0 : query.id) {
        const p = utils_storage.loadPatternById(query.id);
        if (p) {
          pattern.value = p;
          const ids = [];
          for (const cell of p.cells) {
            ids[cell.row * p.gridWidth + cell.col] = cell.colorId;
          }
          colorIds.value = ids;
          common_vendor.nextTick$1(() => setTimeout(() => renderGrid(), 500));
        }
      }
    });
    function renderGrid() {
      var _a;
      if (!pattern.value)
        return;
      const p = pattern.value;
      const cs = cellSize.value;
      const gw = p.gridWidth;
      const gh = p.gridHeight;
      const totalW = gw * cs;
      const totalH = gh * cs;
      const ctx = common_vendor.index.createCanvasContext("gridCanvas");
      ctx.setFillStyle("#FFFFFF");
      ctx.fillRect(0, 0, totalW, totalH);
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          const idx = r * gw + c;
          const colorId = colorIds.value[idx];
          const hex = colorId ? ((_a = paletteStore.findColorById(colorId)) == null ? void 0 : _a.hex) || "#CCC" : "#FFF";
          ctx.setFillStyle(hex);
          ctx.fillRect(c * cs, r * cs, cs - 0.5, cs - 0.5);
        }
      }
      if (p.pegboardLayout.pegboardCols > 1 || p.pegboardLayout.pegboardRows > 1) {
        ctx.setStrokeStyle("#FF0000");
        ctx.setLineWidth(1);
        ctx.setGlobalAlpha(0.3);
        for (let pc = 1; pc < p.pegboardLayout.pegboardCols; pc++) {
          const x = pc * 29 * cs;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, totalH);
          ctx.stroke();
        }
        for (let pr = 1; pr < p.pegboardLayout.pegboardRows; pr++) {
          const y = pr * 29 * cs;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(totalW, y);
          ctx.stroke();
        }
        ctx.setGlobalAlpha(1);
      }
      ctx.draw(false, () => {
        common_vendor.index.canvasToTempFilePath({
          canvasId: "gridCanvas",
          success: (res) => {
            gridImagePath.value = res.tempFilePath;
          }
        });
      });
    }
    function zoomIn() {
      if (cellSize.value < 40) {
        cellSize.value += 4;
        setTimeout(() => renderGrid(), 200);
      }
    }
    function zoomOut() {
      if (cellSize.value > 4) {
        cellSize.value -= 4;
        setTimeout(() => renderGrid(), 200);
      }
    }
    function goBack() {
      common_vendor.index.navigateBack();
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: pattern.value
      }, pattern.value ? common_vendor.e({
        b: activeTab.value === 0 ? 1 : "",
        c: common_vendor.o(showGrid, "02"),
        d: activeTab.value === 1 ? 1 : "",
        e: common_vendor.o(showMaterials, "b5"),
        f: activeTab.value === 2 ? 1 : "",
        g: common_vendor.o(showSteps, "1b"),
        h: common_vendor.o(zoomOut, "ba"),
        i: common_vendor.t(zoomPercent.value),
        j: common_vendor.o(zoomIn, "10"),
        k: gridImagePath.value
      }, gridImagePath.value ? {
        l: gridImagePath.value,
        m: displayWidth.value + "px"
      } : {}, {
        n: common_vendor.f(legendItems.value, (item, k0, i0) => {
          return {
            a: item.hex,
            b: common_vendor.t(item.name),
            c: item.id
          };
        }),
        o: common_vendor.n(activeTab.value === 0 ? "" : "hide"),
        p: common_vendor.p({
          materials: pattern.value.materialList,
          ["total-beads"]: pattern.value.gridWidth * pattern.value.gridHeight,
          ["pegboard-count"]: pattern.value.pegboardLayout.totalPegboards
        }),
        q: common_vendor.n(activeTab.value === 1 ? "" : "hide"),
        r: common_vendor.p({
          guide: pattern.value.stepGuide
        }),
        s: common_vendor.n(activeTab.value === 2 ? "" : "hide"),
        t: common_vendor.o(goBack, "9f")
      }) : {});
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-290b8d22"]]);
wx.createPage(MiniProgramPage);
