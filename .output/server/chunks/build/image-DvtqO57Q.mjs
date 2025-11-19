import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import { e as useAuthStore } from './server.mjs';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'vue-router';
import 'axios';

const _sfc_main = {
  __name: "image",
  __ssrInlineRender: true,
  emits: ["done"],
  setup(__props, { emit: __emit }) {
    ref(null);
    ref(null);
    const frontImageUrl = ref(null);
    const backImageUrl = ref(null);
    const showModal = ref(true);
    useAuthStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      if (showModal.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "imageModal",
          "aria-hidden": "true",
          "aria-labelledby": "imageModalLabel",
          class: "modal fade",
          tabindex: "-1"
        }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content shadow-sm border-0"><div class="modal-header border-0 d-flex align-items-center justify-content-between"><h6 id="imageModalLabel" class="modal-title fw-bold">\u0627\u0631\u0633\u0627\u0644 \u062A\u0635\u0648\u06CC\u0631 \u0631\u0648 \u0648 \u067E\u0634\u062A \u06A9\u0627\u0631\u062A \u0645\u0644\u06CC</h6>`);
        _push(ssrRenderComponent(_component_font_icon, {
          "aria-label": "Close",
          color: "#837AD6",
          "data-bs-dismiss": "modal",
          name: "times-circle",
          size: "30",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="card"><div style="${ssrRenderStyle({ "cursor": "pointer" })}" class="card-body py-4 d-flex align-items-center justify-content-center">`);
        if (frontImageUrl.value) {
          _push(`<div class="mt-2"><img${ssrRenderAttr("src", frontImageUrl.value)} alt="Front Image" class="img-fluid"></div>`);
        } else {
          _push(`<!---->`);
        }
        if (!frontImageUrl.value) {
          _push(`<input type="file" accept="image/*" style="${ssrRenderStyle({ "display": "none" })}">`);
        } else {
          _push(`<!---->`);
        }
        if (!frontImageUrl.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "plus-circle",
            color: "#837AD6",
            type: "regular",
            size: "25"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div><div class="col-sm-12 d-flex align-items-center justify-content-center my-1"><span class="font-size-10">\u062A\u0635\u0648\u06CC\u0631 \u0631\u0648\u06CC \u06A9\u0627\u0631\u062A \u0645\u0644\u06CC \u0628\u0647 \u0635\u0648\u0631\u062A \u06A9\u0627\u0645\u0644</span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="card"><div style="${ssrRenderStyle({ "cursor": "pointer" })}" class="card-body py-4 d-flex align-items-center justify-content-center">`);
        if (backImageUrl.value) {
          _push(`<div class="mt-2"><img${ssrRenderAttr("src", backImageUrl.value)} alt="Back Image" class="img-fluid"></div>`);
        } else {
          _push(`<!---->`);
        }
        if (!backImageUrl.value) {
          _push(`<input type="file" accept="image/*" style="${ssrRenderStyle({ "display": "none" })}">`);
        } else {
          _push(`<!---->`);
        }
        if (!backImageUrl.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "plus-circle",
            color: "#837AD6",
            type: "regular",
            size: "25"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div><div class="col-sm-12 d-flex align-items-center justify-content-center my-1"><span class="font-size-10">\u062A\u0635\u0648\u06CC\u0631 \u067E\u0634\u062A \u06A9\u0627\u0631\u062A \u0645\u0644\u06CC \u0628\u0647 \u0635\u0648\u0631\u062A \u06A9\u0627\u0645\u0644</span></div></div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14">\u0627\u0631\u0633\u0627\u0644</button></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-center" role="alert">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#F57C00",
          class: "mt-1",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-14">\u062A\u0635\u0627\u0648\u06CC\u0631 \u0628\u0647 \u0635\u0648\u0631\u062A \u0648\u0627\u0636\u062D \u0648 \u0628\u0627 \u06A9\u06CC\u0641\u06CC\u062A \u0645\u0637\u0644\u0648\u0628 \u0627\u0631\u0633\u0627\u0644 \u0634\u0648\u0646\u062F. \u062D\u062F\u0627\u06A9\u062B\u0631 \u062D\u062C\u0645 \u0639\u06A9\u0633 \u0647\u0627 5Mb \u0628\u0627\u0634\u062F.</span></div></div></div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/modal/image.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=image-DvtqO57Q.mjs.map
