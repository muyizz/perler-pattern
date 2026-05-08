"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "StepGuide",
  props: {
    guide: {}
  },
  setup(__props) {
    const expanded = common_vendor.ref({ 0: true, 1: true });
    function toggleSection(idx) {
      expanded.value = {
        ...expanded.value,
        [idx]: !expanded.value[idx]
      };
    }
    function sectionIcon(type) {
      switch (type) {
        case "preparation":
          return "📋";
        case "pegboard":
          return "🧩";
        case "ironing":
          return "🔥";
        default:
          return "📝";
      }
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(_ctx.guide, (section, si, i0) => {
          return common_vendor.e({
            a: common_vendor.t(sectionIcon(section.type)),
            b: common_vendor.n(section.type),
            c: common_vendor.t(section.title),
            d: section.subtitle
          }, section.subtitle ? {
            e: common_vendor.t(section.subtitle)
          } : {}, {
            f: common_vendor.t(expanded.value[si] ? "▲" : "▼"),
            g: common_vendor.o(($event) => toggleSection(si), si),
            h: expanded.value[si]
          }, expanded.value[si] ? common_vendor.e({
            i: section.items
          }, section.items ? {
            j: common_vendor.f(section.items, (item, ii, i1) => {
              return {
                a: common_vendor.t(ii + 1),
                b: common_vendor.t(item),
                c: ii
              };
            })
          } : {}, {
            k: section.rows
          }, section.rows ? {
            l: common_vendor.f(section.rows, (row, ri, i1) => {
              return {
                a: common_vendor.t(row),
                b: ri
              };
            })
          } : {}) : {}, {
            m: si
          });
        })
      };
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-dc7f9235"]]);
wx.createComponent(Component);
