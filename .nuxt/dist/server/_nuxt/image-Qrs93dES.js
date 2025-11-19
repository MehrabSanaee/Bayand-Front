import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_font_icon = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({
    id: "imageModal",
    "aria-labelledby": "imageModalLabel",
    class: "offcanvas offcanvas-bottom offcanvas-item fade",
    style: { "width": "100% !important" },
    tabindex: "-1"
  }, _attrs))}><div class="offcanvas-header border-0 d-flex align-items-center justify-content-between"><h6 id="imageModalLabel" class="offcanvas-title fw-bold">ارسال تصویر رو و پشت کارت ملی</h6>`);
  _push(ssrRenderComponent(_component_font_icon, {
    "aria-label": "Close",
    color: "#837AD6",
    "data-bs-dismiss": "offcanvas",
    name: "times-circle",
    size: "30",
    type: "regular"
  }, null, _parent));
  _push(`</div><div class="offcanvas-body"><div class="row mx-2 my-2"><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="card"><div class="card-body py-4 d-flex align-items-center justify-content-center">`);
  _push(ssrRenderComponent(_component_font_icon, {
    name: "plus-circle",
    color: "#837AD6",
    type: "regular",
    size: "25"
  }, null, _parent));
  _push(`</div></div></div><div class="col-sm-12 d-flex align-items-center justify-content-center my-1"><span class="font-size-10">تصویر روی کارت ملی به صورت کامل</span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="card"><div class="card-body py-4 d-flex align-items-center justify-content-center">`);
  _push(ssrRenderComponent(_component_font_icon, {
    name: "plus-circle",
    color: "#837AD6",
    type: "regular",
    size: "25"
  }, null, _parent));
  _push(`</div></div></div><div class="col-sm-12 d-flex align-items-center justify-content-center my-1"><span class="font-size-10">تصویر پشت کارت ملی به صورت کامل</span></div></div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14">ارسال</button></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-center" role="alert">`);
  _push(ssrRenderComponent(_component_font_icon, {
    color: "#F57C00",
    class: "mt-1",
    name: "info-circle",
    size: "25",
    type: "regular"
  }, null, _parent));
  _push(`<span class="px-3 font-size-14">تصاویر به صورت واضح و با کیفیت مطلوب ارسال شوند. حداکثر حجم عکس ها 5Mb باشد.</span></div></div></div></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/offcanvas/image.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const image = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  image as default
};
//# sourceMappingURL=image-Qrs93dES.js.map
