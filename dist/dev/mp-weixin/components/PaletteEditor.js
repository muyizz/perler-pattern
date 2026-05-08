"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "PaletteEditor",
  props: {
    visible: { type: Boolean },
    isEdit: { type: Boolean },
    initialName: {},
    initialHex: {}
  },
  emits: ["save", "close"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const form = common_vendor.ref({
      name: "",
      hex: "#FF0000"
    });
    common_vendor.watch(
      () => props.visible,
      (v) => {
        if (v) {
          form.value.name = props.initialName || "";
          form.value.hex = props.initialHex || "#FF0000";
        }
      }
    );
    const quickColors = [
      "#FFFFFF",
      "#C0C0C0",
      "#808080",
      "#333333",
      "#1A1A1A",
      "#FFB6C1",
      "#FF69B4",
      "#E60000",
      "#B22222",
      "#FF8C00",
      "#FFD700",
      "#DAA520",
      "#D2B48C",
      "#90EE90",
      "#32CD32",
      "#006600",
      "#008080",
      "#87CEEB",
      "#4682B4",
      "#0047AB",
      "#800080",
      "#673147",
      "#8B5A2B",
      "#654321"
    ];
    function close() {
      emit("close");
    }
    function onSave() {
      if (!form.value.name.trim()) {
        common_vendor.index.showToast({ title: "请输入颜色名称", icon: "none" });
        return;
      }
      if (!/^#[0-9a-fA-F]{6}$/.test(form.value.hex)) {
        common_vendor.index.showToast({ title: "请输入有效的HEX颜色代码", icon: "none" });
        return;
      }
      emit("save", { name: form.value.name.trim(), hex: form.value.hex.toUpperCase() });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: _ctx.visible
      }, _ctx.visible ? {
        b: common_vendor.t(_ctx.isEdit ? "编辑颜色" : "添加颜色"),
        c: form.value.name,
        d: common_vendor.o(($event) => form.value.name = $event.detail.value, "4e"),
        e: form.value.hex,
        f: form.value.hex,
        g: common_vendor.o(($event) => form.value.hex = $event.detail.value, "e0"),
        h: common_vendor.f(quickColors, (c, k0, i0) => {
          return {
            a: c,
            b: form.value.hex === c ? 1 : "",
            c,
            d: common_vendor.o(($event) => form.value.hex = c, c)
          };
        }),
        i: common_vendor.o(close, "f1"),
        j: common_vendor.o(onSave, "75"),
        k: common_vendor.o(close, "cc")
      } : {});
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-4fbee564"]]);
wx.createComponent(Component);
