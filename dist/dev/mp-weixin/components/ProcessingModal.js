"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "ProcessingModal",
  props: {
    visible: { type: Boolean },
    progress: {}
  },
  setup(__props) {
    const props = __props;
    const statusText = common_vendor.computed(() => {
      if (props.progress < 30)
        return "正在加载图片...";
      if (props.progress < 60)
        return "正在提取像素...";
      if (props.progress < 90)
        return "正在匹配颜色...";
      if (props.progress < 100)
        return "正在生成图案...";
      return "完成!";
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: _ctx.visible
      }, _ctx.visible ? {
        b: _ctx.progress + "%",
        c: common_vendor.t(_ctx.progress),
        d: common_vendor.t(statusText.value)
      } : {});
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-0d5b62ba"]]);
wx.createComponent(Component);
