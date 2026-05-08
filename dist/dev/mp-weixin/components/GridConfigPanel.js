"use strict";
const common_vendor = require("../common/vendor.js");
const utils_constants = require("../utils/constants.js");
const utils_pegboardCalc = require("../utils/pegboard-calc.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "GridConfigPanel",
  props: {
    width: {},
    height: {},
    lockRatio: { type: Boolean }
  },
  emits: ["update:width", "update:height", "update:lockRatio"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const min = utils_constants.MIN_GRID_SIZE;
    const max = utils_constants.MAX_GRID_SIZE;
    const presets = utils_constants.GRID_PRESETS;
    const pegboardCount = common_vendor.computed(() => {
      const layout = utils_pegboardCalc.calculatePegboardLayout(props.width, props.height);
      return layout.totalPegboards;
    });
    const estimatedTime = common_vendor.computed(() => {
      const total = props.width * props.height;
      if (total <= 841)
        return "约30-60分钟";
      if (total <= 2500)
        return "约1-3小时";
      if (total <= 5e3)
        return "约3-6小时";
      return "约6-10小时";
    });
    let aspectRatio = 1;
    function onWidthChange(e) {
      const w = e.detail.value;
      emit("update:width", w);
      if (props.lockRatio) {
        emit("update:height", Math.round(w / aspectRatio));
      }
    }
    function onHeightChange(e) {
      const h = e.detail.value;
      emit("update:height", h);
      if (props.lockRatio) {
        emit("update:width", Math.round(h * aspectRatio));
      }
    }
    function onLockToggle(e) {
      emit("update:lockRatio", e.detail.value);
      if (e.detail.value) {
        aspectRatio = props.width / props.height;
      }
    }
    function selectPreset(p) {
      emit("update:width", p.width);
      emit("update:height", p.height);
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.t(pegboardCount.value),
        b: _ctx.width,
        c: common_vendor.unref(min),
        d: common_vendor.unref(max),
        e: common_vendor.o(onWidthChange, "69"),
        f: _ctx.height,
        g: common_vendor.unref(min),
        h: common_vendor.unref(max),
        i: common_vendor.o(onHeightChange, "8b"),
        j: _ctx.lockRatio,
        k: common_vendor.o(onLockToggle, "ec"),
        l: common_vendor.f(common_vendor.unref(presets), (p, k0, i0) => {
          return {
            a: common_vendor.t(p.label),
            b: p.label,
            c: _ctx.width === p.width && _ctx.height === p.height ? 1 : "",
            d: common_vendor.o(($event) => selectPreset(p), p.label)
          };
        }),
        m: common_vendor.t(_ctx.width * _ctx.height),
        n: common_vendor.t(estimatedTime.value)
      };
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-b63f9e30"]]);
wx.createComponent(Component);
