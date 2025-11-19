import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, e as useAuthStore } from './server.mjs';
import { ref, resolveComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { leapfrog } from 'ldrs';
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
  __name: "fileUpload",
  __ssrInlineRender: true,
  props: {
    uploadData: String,
    showModal: Boolean,
    closeModal: Function
  },
  emits: ["filePath"],
  setup(__props, { emit: __emit }) {
    leapfrog.register("upload-loader");
    useNuxtApp();
    const isLoading = ref(false);
    ref(false);
    ref(null);
    const sendBtnDisabled = ref(true);
    const imagePreview = ref(null);
    const isImage = ref(true);
    useAuthStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_upload_loader = resolveComponent("upload-loader");
      if (__props.showModal) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "fileUploadModal",
          "aria-hidden": "true",
          "aria-labelledby": "fileUploadModalLabel",
          class: "modal fade show",
          style: { "display": "block", "background": "rgba(0, 0, 0, 0.1)" },
          tabindex: "-1"
        }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content shadow-sm border-0"><div class="modal-header border-0 d-flex align-items-center justify-content-between">`);
        if (__props.uploadData === "checkFront") {
          _push(`<h6 id="fileUploadModalLabel" class="modal-title fw-bold"> \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u062A\u0635\u0648\u06CC\u0631 \u062A\u0635\u0648\u06CC\u0631 \u0631\u0648\u06CC \u0686\u06A9</h6>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.uploadData === "income_account_print") {
          _push(`<h6 id="fileUploadModalLabel" class="modal-title fw-bold"> \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u062A\u0635\u0648\u06CC\u0631 \u0641\u06CC\u0634 \u062D\u0642\u0648\u0642\u06CC</h6>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.uploadData === "occupation_proof") {
          _push(`<h6 id="fileUploadModalLabel" class="modal-title fw-bold"> \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u062A\u0635\u0648\u06CC\u0631 \u06AF\u0648\u0627\u0647\u06CC \u0627\u0634\u062A\u063A\u0627\u0644 \u0628\u0647 \u06A9\u0627\u0631</h6>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.uploadData === "income_cheque") {
          _push(`<h6 id="fileUploadModalLabel" class="modal-title fw-bold"> \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u062A\u0635\u0648\u06CC\u0631 \u06AF\u0631\u062F\u0634 \u062D\u0633\u0627\u0628</h6>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.uploadData === "ticket") {
          _push(`<h6 id="fileUploadModalLabel" class="modal-title fw-bold"> \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0641\u0627\u06CC\u0644 \u0636\u0645\u06CC\u0645\u0647</h6>`);
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(_component_font_icon, {
          "aria-label": "Close",
          color: "#837AD6",
          onClick: __props.closeModal,
          name: "times-circle",
          size: "30",
          "data-bs-dismiss": "modal",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-8 m-auto"><div class="row"><div class="col-sm-12 my-2"><div class="card"><div class="card-body py-4 d-flex align-items-center justify-content-center" style="${ssrRenderStyle({ "cursor": "pointer" })}"><input type="file" name="image" id="imageInput" accept="image/*,.pdf" hidden>`);
        if (unref(isLoading)) {
          _push(ssrRenderComponent(_component_upload_loader, {
            size: "50",
            speed: "2.5",
            color: "#261b96",
            style: { "direction": "ltr" }
          }, null, _parent));
        } else if (unref(imagePreview)) {
          _push(`<div>`);
          if (unref(isImage)) {
            _push(`<img${ssrRenderAttr("src", unref(imagePreview))} alt="Image Preview" style="${ssrRenderStyle({ "max-width": "100%" })}">`);
          } else {
            _push(`<iframe${ssrRenderAttr("src", unref(imagePreview))} style="${ssrRenderStyle({ "width": "100%", "height": "300px", "border": "none" })}"></iframe>`);
          }
          _push(`</div>`);
        } else {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "plus-circle",
            color: "#837AD6",
            type: "regular",
            size: "25"
          }, null, _parent));
        }
        _push(`</div></div></div><div class="col-sm-12 d-flex align-items-center justify-content-center my-1">`);
        if (unref(isLoading)) {
          _push(`<span class="font-size-12">\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0641\u0627\u06CC\u0644 \u0644\u0637\u0641\u0627 \u0635\u0628\u0648\u0631 \u0628\u0627\u0634\u06CC\u062F</span>`);
        } else {
          _push(`<span class="font-size-12">\u062A\u0635\u0648\u06CC\u0631 \u062E\u0648\u062F \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0645\u0627\u06CC\u06CC\u062F</span>`);
        }
        _push(`</div></div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14"${ssrIncludeBooleanAttr(unref(isLoading) || unref(sendBtnDisabled)) ? " disabled" : ""}>\u0627\u0631\u0633\u0627\u0644 </button></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-center" role="alert">`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/modal/fileUpload.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=fileUpload-BO6Udtut.mjs.map
