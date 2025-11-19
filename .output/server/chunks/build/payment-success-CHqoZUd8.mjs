import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {
  __name: "payment-success",
  __ssrInlineRender: true,
  props: {
    refId: {
      type: String,
      default: ""
    },
    cardPan: {
      type: String,
      default: ""
    },
    fee: {
      type: String,
      default: ""
    }
  },
  emits: ["continue"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mt-5" }, _attrs))} data-v-c366e417><div class="row justify-content-center" data-v-c366e417><div class="col-md-6" data-v-c366e417><div class="card" data-v-c366e417><div class="card-body text-center" data-v-c366e417><div class="success-checkmark" data-v-c366e417><div class="check-icon" data-v-c366e417>`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "check-circle",
        size: "64",
        color: "#28a745"
      }, null, _parent));
      _push(`</div></div><h4 class="mt-4 mb-3" data-v-c366e417>\u067E\u0631\u062F\u0627\u062E\u062A \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F</h4><p class="text-muted mb-4" data-v-c366e417>\u0647\u0632\u06CC\u0646\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F.</p><div class="payment-details" data-v-c366e417><p data-v-c366e417><strong data-v-c366e417>\u0634\u0645\u0627\u0631\u0647 \u067E\u06CC\u06AF\u06CC\u0631\u06CC:</strong> ${ssrInterpolate(__props.refId || "-")}</p><p data-v-c366e417><strong data-v-c366e417>\u0634\u0645\u0627\u0631\u0647 \u06A9\u0627\u0631\u062A:</strong> ${ssrInterpolate(__props.cardPan || "-")}</p><p data-v-c366e417><strong data-v-c366e417>\u0645\u0628\u0644\u063A \u067E\u0631\u062F\u0627\u062E\u062A\u06CC:</strong> ${ssrInterpolate(__props.fee ? __props.fee + " \u0631\u06CC\u0627\u0644" : "-")}</p></div><button class="btn btn-primary mt-4" data-v-c366e417> \u0627\u062F\u0627\u0645\u0647 \u0641\u0631\u0622\u06CC\u0646\u062F </button></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/payment-success.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const paymentSuccess = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c366e417"]]);

export { paymentSuccess as default };
//# sourceMappingURL=payment-success-CHqoZUd8.mjs.map
