"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "MaterialList",
  props: {
    materials: {},
    totalBeads: {},
    pegboardCount: {}
  },
  setup(__props) {
    const props = __props;
    function copyList() {
      const text = props.materials.map((m) => `${m.colorName}: ${m.totalCount}颗`).join("\n");
      common_vendor.index.setClipboardData({
        data: text,
        success: () => common_vendor.index.showToast({ title: "已复制", icon: "success" })
      });
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(_ctx.totalBeads),
        b: common_vendor.t(_ctx.materials.length),
        c: common_vendor.t(_ctx.pegboardCount),
        d: common_vendor.o(copyList, "36"),
        e: common_vendor.f(_ctx.materials, (item, idx, i0) => {
          return common_vendor.e({
            a: common_vendor.t(idx + 1),
            b: item.colorHex,
            c: common_vendor.t(item.colorName),
            d: item.perPegboard.length > 1
          }, item.perPegboard.length > 1 ? {
            e: common_vendor.t(item.perPegboard.map((c, i) => `板${i + 1}:${c}`).join(", "))
          } : {}, {
            f: common_vendor.t(item.totalCount),
            g: item.colorId
          });
        })
      };
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-4887ef7d"]]);
wx.createComponent(Component);
