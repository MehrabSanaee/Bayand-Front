import { ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import { useRoute, useRouter } from 'vue-router';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {
  __name: "result",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    const success = ref(route.query.success === "true");
    const errorMessage = ref(route.query.message || "An error occurred during payment. Please try again.");
    const refId = ref(route.query.ref_id || "");
    ref(route.query.payment_type || "");
    const paymentAmount = ref(route.query.pay_amount || "");
    ref(route.query.loan_id || "");
    ref(route.query.user_id || "");
    const countdown = ref(5);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container" }, _attrs))} data-v-9797ca2d><div class="row justify-content-center" data-v-9797ca2d><div class="col-md-5" data-v-9797ca2d>`);
      if (success.value) {
        _push(`<div class="message-box _success" data-v-9797ca2d><i class="fa fa-check-circle" aria-hidden="true" data-v-9797ca2d></i><h3 class="mt-3" data-v-9797ca2d>\u067E\u0631\u062F\u0627\u062E\u062A \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F</h3><p data-v-9797ca2d> \u06A9\u062F \u0631\u0647\u06CC\u06AF\u06CC\u0631\u06CC: ${ssrInterpolate(refId.value)}<br data-v-9797ca2d> \u0645\u0628\u0644\u063A \u067E\u0631\u062F\u0627\u062E\u062A\u06CC: ${ssrInterpolate(_ctx.$helper.getCurrency(paymentAmount.value))} \u0631\u06CC\u0627\u0644<br data-v-9797ca2d></p><button class="btn btn-success mt-4" style="${ssrRenderStyle({ "background-color": "#28a745", "border": "none", "padding": "10px 20px", "border-radius": "5px", "color": "white", "cursor": "pointer" })}" data-v-9797ca2d> \u0627\u062F\u0627\u0645\u0647 (${ssrInterpolate(countdown.value)}) </button></div>`);
      } else {
        _push(`<div class="message-box _success _failed" data-v-9797ca2d><i class="fa fa-times-circle" aria-hidden="true" data-v-9797ca2d></i><h2 data-v-9797ca2d>\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0627\u0645\u0648\u0641\u0642</h2><p data-v-9797ca2d>${ssrInterpolate(errorMessage.value)}</p><button class="btn btn-danger mt-4" style="${ssrRenderStyle({ "background-color": "#dc3545", "border": "none", "padding": "10px 20px", "border-radius": "5px", "color": "white", "cursor": "pointer" })}" data-v-9797ca2d> \u062A\u0644\u0627\u0634 \u0645\u062C\u062F\u062F </button></div>`);
      }
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/payment/result.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const result = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9797ca2d"]]);

export { result as default };
//# sourceMappingURL=result-CQSWiwKD.mjs.map
