import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_font_icon = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({
    id: "confirmModal",
    "aria-hidden": "true",
    "aria-labelledby": "confirmModalLabel",
    class: "modal fade",
    tabindex: "-1"
  }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-md"><div class="modal-content border-0 shadow-sm"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 id="confirmModalLabel" class="modal-title mx-2">\u0622\u06CC\u0627 \u0627\u0632 \u062D\u0630\u0641 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u062F\u0627\u0631\u06CC\u062F\u061F </h5>`);
  _push(ssrRenderComponent(_component_font_icon, {
    "aria-label": "\u0628\u0633\u062A\u0646",
    class: "mx-2",
    color: "#837AD6",
    "data-bs-dismiss": "modal",
    name: "times-circle",
    size: "35",
    type: "regular"
  }, null, _parent));
  _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-6 my-2"><button class="btn btn-outline-primary btn-lg d-block w-100 font-size-14" data-bs-target="#confirmModal" data-bs-toggle="modal"> \u062D\u0630\u0641 \u0646\u06A9\u0646 </button></div><div class="col-sm-6 my-2"><button class="btn btn-danger btn-lg d-block w-100 font-size-14">`);
  _push(ssrRenderComponent(_component_font_icon, {
    class: "mb-3",
    color: "#FFF",
    name: "trash",
    size: "20",
    type: "regular"
  }, null, _parent));
  _push(` \u062D\u0630\u0641 \u06A9\u0646 </button></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-between" role="alert">`);
  _push(ssrRenderComponent(_component_font_icon, {
    color: "#FFC107",
    class: "mt-1",
    name: "info-circle",
    size: "25",
    type: "regular"
  }, null, _parent));
  _push(`<span class="px-3 font-size-12">\u062F\u0631 \u0635\u0648\u0631\u062A \u062D\u0630\u0641 \u0648\u0627\u0645 \u060C \u0647\u0632\u06CC\u0646\u0647\u200C\u0647\u0627\u06CC \u067E\u0631\u062F\u0627\u062E\u062A\u06CC \u0628\u0647 \u0627\u0633\u062A\u062B\u0646\u0627\u06CC \u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A \u0642\u0627\u0628\u0644 \u0628\u0627\u0632\u06AF\u0634\u062A \u0646\u06CC\u0633\u062A.</span></div></div></div></div></div></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loan/includes/modal/confirm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const modalConfirm = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { modalConfirm as default };
//# sourceMappingURL=confirm-CE4wUoys.mjs.map
