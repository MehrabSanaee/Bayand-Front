import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_font_icon = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({
    id: "confirmModal",
    "aria-hidden": "true",
    "aria-labelledby": "confirmModalLabel",
    class: "modal fade",
    tabindex: "-1"
  }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-md"><div class="modal-content border-0 shadow-sm"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 id="confirmModalLabel" class="modal-title mx-2">آیا از حذف وام درخواستی اطمینان دارید؟ </h5>`);
  _push(ssrRenderComponent(_component_font_icon, {
    "aria-label": "بستن",
    class: "mx-2",
    color: "#837AD6",
    "data-bs-dismiss": "modal",
    name: "times-circle",
    size: "35",
    type: "regular"
  }, null, _parent));
  _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-6 my-2"><button class="btn btn-outline-primary btn-lg d-block w-100 font-size-14" data-bs-target="#confirmModal" data-bs-toggle="modal"> حذف نکن </button></div><div class="col-sm-6 my-2"><button class="btn btn-danger btn-lg d-block w-100 font-size-14">`);
  _push(ssrRenderComponent(_component_font_icon, {
    class: "mb-3",
    color: "#FFF",
    name: "trash",
    size: "20",
    type: "regular"
  }, null, _parent));
  _push(` حذف کن </button></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-between" role="alert">`);
  _push(ssrRenderComponent(_component_font_icon, {
    color: "#FFC107",
    class: "mt-1",
    name: "info-circle",
    size: "25",
    type: "regular"
  }, null, _parent));
  _push(`<span class="px-3 font-size-12">در صورت حذف وام ، هزینه‌های پرداختی به استثنای هزینه زیرساخت قابل بازگشت نیست.</span></div></div></div></div></div></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loan/includes/modal/confirm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const modalConfirm = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  modalConfirm as default
};
//# sourceMappingURL=confirm-CE4wUoys.js.map
