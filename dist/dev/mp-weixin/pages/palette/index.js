"use strict";
const common_vendor = require("../../common/vendor.js");
const store_usePaletteStore = require("../../store/usePaletteStore.js");
const utils_constants = require("../../utils/constants.js");
if (!Math) {
  PaletteEditor();
}
const PaletteEditor = () => "../../components/PaletteEditor.js";
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const paletteStore = store_usePaletteStore.usePaletteStore();
    const showEditor = common_vendor.ref(false);
    const editingColor = common_vendor.ref(null);
    function categoryLabel(cat) {
      return utils_constants.COLOR_CATEGORY_LABELS[cat] || cat;
    }
    function onSave(data) {
      const r = parseInt(data.hex.slice(1, 3), 16);
      const g = parseInt(data.hex.slice(3, 5), 16);
      const b = parseInt(data.hex.slice(5, 7), 16);
      if (editingColor.value) {
        paletteStore.updateCustomColor(editingColor.value.id, {
          name: data.name,
          nameZh: data.name,
          hex: data.hex,
          rgb: [r, g, b]
        });
      } else {
        paletteStore.addCustomColor({
          id: `custom_${Date.now()}`,
          name: data.name,
          nameZh: data.name,
          hex: data.hex,
          rgb: [r, g, b],
          category: "custom",
          isCustom: true
        });
      }
      closeEditor();
      common_vendor.index.showToast({ title: "已保存", icon: "success" });
    }
    function editColor(color) {
      editingColor.value = color;
      showEditor.value = true;
    }
    function onDelete(id) {
      common_vendor.index.showModal({
        title: "确认删除",
        content: "删除后无法恢复",
        success: (res) => {
          if (res.confirm) {
            paletteStore.removeCustomColor(id);
          }
        }
      });
    }
    function closeEditor() {
      showEditor.value = false;
      editingColor.value = null;
    }
    return (_ctx, _cache) => {
      var _a, _b, _c;
      return {
        a: common_vendor.t(common_vendor.unref(paletteStore).allColors.length),
        b: common_vendor.o(($event) => showEditor.value = true, "3a"),
        c: common_vendor.f(common_vendor.unref(paletteStore).colorsByCategory, ([category, colors], k0, i0) => {
          return {
            a: common_vendor.t(categoryLabel(category)),
            b: common_vendor.f(colors, (color, k1, i1) => {
              return common_vendor.e({
                a: color.hex,
                b: common_vendor.t(color.nameZh || color.name),
                c: common_vendor.t(color.hex),
                d: color.isCustom
              }, color.isCustom ? {
                e: common_vendor.o(($event) => editColor(color), color.id),
                f: common_vendor.o(($event) => onDelete(color.id), color.id)
              } : {}, {
                g: color.id,
                h: !color.isCustom ? 1 : ""
              });
            }),
            c: category
          };
        }),
        d: common_vendor.o(onSave, "92"),
        e: common_vendor.o(closeEditor, "67"),
        f: common_vendor.p({
          visible: showEditor.value,
          ["is-edit"]: !!editingColor.value,
          ["initial-name"]: ((_a = editingColor.value) == null ? void 0 : _a.nameZh) || ((_b = editingColor.value) == null ? void 0 : _b.name) || "",
          ["initial-hex"]: (_c = editingColor.value) == null ? void 0 : _c.hex
        })
      };
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9a495671"]]);
wx.createPage(MiniProgramPage);
