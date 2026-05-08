"use strict";
const common_vendor = require("../../common/vendor.js");
const store_useProjectStore = require("../../store/useProjectStore.js");
if (!Math) {
  PatternCard();
}
const PatternCard = () => "../../components/PatternCard.js";
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const projectStore = store_useProjectStore.useProjectStore();
    const patterns = common_vendor.computed(() => projectStore.savedPatterns);
    common_vendor.onShow(() => {
      projectStore.refreshList();
    });
    function openPattern(id) {
      common_vendor.index.navigateTo({ url: `/pages/preview/index?id=${id}` });
    }
    function deletePattern(id) {
      projectStore.deleteById(id);
    }
    function goCreate() {
      common_vendor.index.navigateTo({ url: "/pages/editor/index" });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: patterns.value.length > 0
      }, patterns.value.length > 0 ? {
        b: common_vendor.f(patterns.value, (p, k0, i0) => {
          return {
            a: p.id,
            b: common_vendor.o(openPattern, p.id),
            c: common_vendor.o(deletePattern, p.id),
            d: "ba9cd306-0-" + i0,
            e: common_vendor.p({
              pattern: p
            })
          };
        })
      } : {
        c: common_vendor.o(goCreate, "07")
      });
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ba9cd306"]]);
wx.createPage(MiniProgramPage);
