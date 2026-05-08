"use strict";
const common_vendor = require("../../common/vendor.js");
const hooks_usePatternGenerator = require("../../hooks/usePatternGenerator.js");
const store_useProjectStore = require("../../store/useProjectStore.js");
const utils_constants = require("../../utils/constants.js");
if (!Math) {
  (ImageUploader + GridConfigPanel + ProcessingModal)();
}
const ImageUploader = () => "../../components/ImageUploader.js";
const GridConfigPanel = () => "../../components/GridConfigPanel.js";
const ProcessingModal = () => "../../components/ProcessingModal.js";
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "index",
  setup(__props) {
    const imagePath = common_vendor.ref("");
    const gridWidth = common_vendor.ref(utils_constants.DEFAULT_GRID_SIZE);
    const gridHeight = common_vendor.ref(utils_constants.DEFAULT_GRID_SIZE);
    const lockRatio = common_vendor.ref(false);
    const { isGenerating, totalProgress, error, generate } = hooks_usePatternGenerator.usePatternGenerator();
    const projectStore = store_useProjectStore.useProjectStore();
    common_vendor.onLoad((query) => {
      if (query == null ? void 0 : query.width)
        gridWidth.value = Number(query.width);
      if (query == null ? void 0 : query.height)
        gridHeight.value = Number(query.height);
    });
    function onImageSelected(path) {
      imagePath.value = path;
      common_vendor.index.getImageInfo({
        src: path,
        success: (info) => {
          const imgW = info.width;
          const imgH = info.height;
          const MAX = 40;
          let w, h;
          if (imgW >= imgH) {
            w = Math.min(imgW, MAX);
            h = Math.round(w * (imgH / imgW)) || 1;
          } else {
            h = Math.min(imgH, MAX);
            w = Math.round(h * (imgW / imgH)) || 1;
          }
          gridWidth.value = Math.max(w, 10);
          gridHeight.value = Math.max(h, 10);
          lockRatio.value = true;
          common_vendor.index.showToast({ title: `已适配 ${gridWidth.value}×${gridHeight.value}`, icon: "success", duration: 1500 });
        },
        fail: () => {
          common_vendor.index.showToast({ title: "图片已选择", icon: "success", duration: 1e3 });
        }
      });
    }
    const generating = common_vendor.ref(false);
    async function onGenerate() {
      if (!imagePath.value) {
        common_vendor.index.showToast({ title: "请先上传图片", icon: "none" });
        return;
      }
      if (generating.value)
        return;
      generating.value = true;
      console.log("[onGenerate] 开始生成...", { gridWidth: gridWidth.value, gridHeight: gridHeight.value, imagePath: imagePath.value });
      try {
        const pattern = await generate("processor", {
          gridWidth: gridWidth.value,
          gridHeight: gridHeight.value,
          lockAspectRatio: lockRatio.value,
          imagePath: imagePath.value
        });
        console.log("[onGenerate] 生成完成, 保存并跳转...", pattern.id);
        projectStore.persist(pattern);
        common_vendor.index.navigateTo({ url: `/pages/preview/index?id=${pattern.id}` });
      } catch (e) {
        console.error("[onGenerate] 生成失败:", e);
        common_vendor.index.showToast({ title: error.value || "生成失败", icon: "none" });
      } finally {
        generating.value = false;
      }
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(onImageSelected, "fc"),
        b: imagePath.value
      }, imagePath.value ? {
        c: common_vendor.o(($event) => gridWidth.value = $event, "d9"),
        d: common_vendor.o(($event) => gridHeight.value = $event, "df"),
        e: common_vendor.o(($event) => lockRatio.value = $event, "3f"),
        f: common_vendor.p({
          width: gridWidth.value,
          height: gridHeight.value,
          ["lock-ratio"]: lockRatio.value
        })
      } : {}, {
        g: imagePath.value
      }, imagePath.value ? {
        h: common_vendor.o(onGenerate, "5e")
      } : {}, {
        i: common_vendor.p({
          visible: common_vendor.unref(isGenerating),
          progress: common_vendor.unref(totalProgress)
        })
      });
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-8c44c98e"]]);
wx.createPage(MiniProgramPage);
