"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "PatternCard",
  props: {
    pattern: {},
    thumbnail: {}
  },
  emits: ["open", "delete"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function openDetail() {
      emit("open", props.pattern.id);
    }
    function onDelete() {
      common_vendor.index.showModal({
        title: "确认删除",
        content: "删除后无法恢复",
        success: (res) => {
          if (res.confirm) {
            emit("delete", props.pattern.id);
          }
        }
      });
    }
    function formatDate(ts) {
      const d = new Date(ts);
      return `${d.getMonth() + 1}/${d.getDate()}`;
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: _ctx.thumbnail
      }, _ctx.thumbnail ? {
        b: _ctx.thumbnail
      } : {
        c: common_vendor.t(_ctx.pattern.gridWidth),
        d: common_vendor.t(_ctx.pattern.gridHeight)
      }, {
        e: common_vendor.t(_ctx.pattern.name),
        f: common_vendor.t(_ctx.pattern.gridWidth),
        g: common_vendor.t(_ctx.pattern.gridHeight),
        h: common_vendor.t(_ctx.pattern.pegboardLayout.totalPegboards),
        i: common_vendor.t(formatDate(_ctx.pattern.createdAt)),
        j: common_vendor.o(onDelete, "80"),
        k: common_vendor.o(openDetail, "61")
      });
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-44d137de"]]);
wx.createComponent(Component);
