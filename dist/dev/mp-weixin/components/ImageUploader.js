"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = /* @__PURE__ */ common_vendor.defineComponent({
  __name: "ImageUploader",
  emits: ["update:imagePath"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const previewPath = common_vendor.ref("");
    function chooseImage() {
      common_vendor.index.showActionSheet({
        itemList: ["从相册选择", "拍照"],
        success: (res) => {
          const sourceType = res.tapIndex === 0 ? "album" : "camera";
          common_vendor.index.chooseImage({
            count: 1,
            sizeType: ["original", "compressed"],
            sourceType: [sourceType],
            success: (result) => {
              const path = result.tempFilePaths[0];
              previewPath.value = path;
              emit("update:imagePath", path);
            },
            fail: (err) => {
              if (err.errMsg !== "chooseImage:fail cancel") {
                common_vendor.index.showToast({ title: "选择图片失败", icon: "none" });
              }
            }
          });
        }
      });
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: previewPath.value
      }, previewPath.value ? {
        b: previewPath.value,
        c: common_vendor.o(chooseImage, "47")
      } : {
        d: common_vendor.o(chooseImage, "a3")
      });
    };
  }
});
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-0b4b971b"]]);
wx.createComponent(Component);
