import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_font_icon = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "offcanvas offcanvas-bottom offcanvas-item fade",
    id: "confirm",
    tabindex: "-1",
    "aria-labelledby": "confirmLabel",
    style: { "width": "100% !important" }
  }, _attrs))}><div class="d-flex justify-content-between align-items-center mx-2 px-2 py-4"><h6 class="offcanvas-title mx-2" id="confirmLabel">\u0622\u06CC\u0627 \u0627\u0632 \u062D\u0630\u0641 \u0648\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u062F\u0627\u0631\u06CC\u062F\u061F </h6>`);
  _push(ssrRenderComponent(_component_font_icon, {
    "aria-label": "Close",
    color: "#837AD6",
    "data-bs-dismiss": "offcanvas",
    name: "times-circle",
    size: "30",
    type: "regular"
  }, null, _parent));
  _push(`</div><div class="offcanvas-body py-3 px-3"><div class="row"><div class="col-sm-12 px-0"><button class="btn btn-danger d-blcok w-100"></button></div></div></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loan/includes/offcanvas/filter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const filter = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { filter as default };
//# sourceMappingURL=filter-BVSMqXaY.mjs.map
