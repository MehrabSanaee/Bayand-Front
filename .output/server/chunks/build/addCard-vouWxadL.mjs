import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { ref, computed, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  __name: "addCard",
  __ssrInlineRender: true,
  props: {
    showModal: Boolean
  },
  emits: ["close-modal", "card-added"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    useAuthStore();
    const cardNumber = ref("");
    const bankName = ref("");
    const isValidCardNumber = computed(() => {
      const cleanNumber = cardNumber.value.replace(/\D/g, "");
      return cleanNumber.length === 16;
    });
    const closeModal = () => {
      emit("close-modal");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      if (__props.showModal) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "addCardModal",
          "aria-hidden": "true",
          "aria-labelledby": "addCardModalLabel",
          class: "modal fade show",
          tabindex: "1",
          style: { "display": "block" }
        }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-md" style="${ssrRenderStyle({ "z-index": "9999" })}"><div class="modal-content border-0 shadow-sm"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 id="addCardModalLabel" class="modal-title mx-2">\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u062A \u062C\u062F\u06CC\u062F</h5>`);
        _push(ssrRenderComponent(_component_font_icon, {
          "aria-label": "\u0628\u0633\u062A\u0646",
          class: "mx-2",
          color: "#837AD6",
          onClick: closeModal,
          name: "times-circle",
          size: "35",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-12 my-2">`);
        if (bankName.value) {
          _push(`<div class="mt-2 text-primary">${ssrInterpolate(bankName.value)}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="input-group"><input type="text" dir="ltr" class="form-control cardInput"${ssrRenderAttr("value", cardNumber.value)} placeholder="\u0634\u0645\u0627\u0631\u0647 \u06A9\u0627\u0631\u062A \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F" maxlength="19"></div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14"${ssrIncludeBooleanAttr(!isValidCardNumber.value) ? " disabled" : ""}> \u062B\u0628\u062A \u06A9\u0627\u0631\u062A </button></div></div></div></div></div><div class="modal-backdrop fade show"></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/modal/addCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=addCard-vouWxadL.mjs.map
