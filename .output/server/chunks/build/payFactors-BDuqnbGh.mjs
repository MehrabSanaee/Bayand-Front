import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { ref, computed, watch, mergeProps, useSSRContext } from 'vue';
import { e as useAuthStore } from './server.mjs';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseEqual, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
  __name: "payFactors",
  __ssrInlineRender: true,
  props: {
    credit: Array,
    // Change type to array
    selectedSum: Number,
    selectedFactors: Array,
    showModal: Boolean,
    selectedVendor: Number,
    vendorsLoan: Array
  },
  emits: ["close-modal", "payment-success", "redirect-to-gateway"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const selectedCreditId = ref(null);
    const filteredCredit = computed(() => {
      var _a;
      const vendorLoanIds = props.vendorsLoan.map((vendorLoan) => vendorLoan.loan_id);
      return ((_a = props.credit) == null ? undefined : _a.filter((c) => c.vendor_id === props.selectedVendor && vendorLoanIds.includes(c.loan_id))) || [];
    });
    watch(filteredCredit, (newVal) => {
      if (newVal.length === 1) {
        selectedCreditId.value = newVal[0].id;
      }
    }, { immediate: true });
    const selectedCredit = computed(() => {
      var _a;
      return (_a = filteredCredit.value) == null ? undefined : _a.find((c) => c.id === selectedCreditId.value);
    });
    useAuthStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      if (__props.showModal) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "payModal",
          "aria-hidden": "true",
          "aria-labelledby": "confirmModalLabel",
          class: "modal fade show",
          tabindex: "1",
          style: { "display": "block" }
        }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-md" style="${ssrRenderStyle({ "z-index": "9999" })}"><div class="modal-content border-0 shadow-sm"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 id="confirmModalLabel" class="modal-title mx-2">\u067E\u0631\u062F\u0627\u062E\u062A \u0641\u0627\u06A9\u062A\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F\u0647</h5></div><div class="modal-body"><div class="row">`);
        if (filteredCredit.value.length > 0) {
          _push(`<div class="col-sm-12 my-2"><p class="mb-0">\u0627\u0639\u062A\u0628\u0627\u0631 \u0647\u0627\u06CC \u0641\u0639\u0644\u06CC \u0634\u0645\u0627:</p><!--[-->`);
          ssrRenderList(filteredCredit.value, (item) => {
            _push(`<div style="${ssrRenderStyle({ "direction": "rtl" })}"><input type="radio" name="credit"${ssrRenderAttr("id", item.id)}${ssrRenderAttr("value", item.id)}${ssrIncludeBooleanAttr(ssrLooseEqual(selectedCreditId.value, item.id)) ? " checked" : ""}><label${ssrRenderAttr("for", item.id)}>${ssrInterpolate(_ctx.$helper.getCurrency(item.credit_amount))} \u0631\u06CC\u0627\u0644 \u0627\u0632 \u0648\u0627\u0645 ${ssrInterpolate(item.loan_name)}</label></div>`);
          });
          _push(`<!--]--><p class="mt-3">\u0645\u062C\u0645\u0648\u0639 \u0645\u0628\u0644\u063A \u0641\u0627\u06A9\u062A\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F\u0647: ${ssrInterpolate(_ctx.$helper.getCurrency(__props.selectedSum))} \u0631\u06CC\u0627\u0644 </p>`);
          if (selectedCredit.value) {
            _push(`<div>`);
            if (selectedCredit.value.credit_amount - __props.selectedSum >= 0) {
              _push(`<p> \u0628\u0627\u0642\u06CC\u0645\u0627\u0646\u062F\u0647 \u0627\u0639\u062A\u0628\u0627\u0631 \u0628\u0639\u062F \u0627\u0632 \u067E\u0631\u062F\u0627\u062E\u062A \u0641\u0627\u06A9\u062A\u0648\u0631: ${ssrInterpolate(_ctx.$helper.getCurrency(selectedCredit.value.credit_amount - __props.selectedSum))} \u0631\u06CC\u0627\u0644 </p>`);
            } else {
              _push(`<p class="text-danger"> \u0645\u0628\u0644\u063A \u0641\u0627\u06A9\u062A\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F\u0647 \u0628\u06CC\u0634\u062A\u0631 \u0627\u0632 \u0627\u0639\u062A\u0628\u0627\u0631 \u0634\u0645\u0627 \u0627\u0633\u062A. </p>`);
            }
            if (selectedCredit.value.credit_amount - __props.selectedSum < 0) {
              _push(`<p> \u0645\u0628\u0644\u063A \u0642\u0627\u0628\u0644 \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0642\u062F\u06CC: ${ssrInterpolate(_ctx.$helper.getCurrency((selectedCredit.value.credit_amount - __props.selectedSum) * -1))} \u0631\u06CC\u0627\u0644 </p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<div class="col-sm-12 my-2"><p class="mt-3">\u0645\u062C\u0645\u0648\u0639 \u0645\u0628\u0644\u063A \u0641\u0627\u06A9\u062A\u0648\u0631\u0647\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F\u0647: ${ssrInterpolate(_ctx.$helper.getCurrency(__props.selectedSum))} \u0631\u06CC\u0627\u0644 </p><p class="text-danger">\u0634\u0645\u0627 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0627\u0632 \u0627\u06CC\u0646 \u067E\u0630\u06CC\u0631\u0646\u062F\u0647 \u0646\u062F\u0627\u0631\u06CC\u062F. \u0628\u0631\u0627\u06CC \u067E\u0631\u062F\u0627\u062E\u062A \u0631\u0648\u06CC \u062F\u06A9\u0645\u0647 \u0627\u0631\u0633\u0627\u0644 \u0628\u0647 \u062F\u0631\u06AF\u0627\u0647 \u06A9\u0644\u06CC\u06A9 \u0646\u0645\u0627\u06CC\u06CC\u062F.</p></div>`);
        }
        _push(`<div class="col-sm-6 my-2"><button class="btn btn-outline-primary btn-lg d-block w-100 font-size-14"> \u0644\u063A\u0648 </button></div><div class="col-sm-6 my-2">`);
        if (selectedCredit.value && selectedCredit.value.credit_amount - __props.selectedSum >= 0) {
          _push(`<button class="btn btn-success text-white btn-lg d-block w-100 font-size-14">`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "mb-3",
            color: "#FFF",
            name: "credit-card",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(` \u067E\u0631\u062F\u0627\u062E\u062A </button>`);
        } else {
          _push(`<button class="btn btn-success text-white btn-lg d-block w-100 font-size-14">`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "mb-3",
            color: "#FFF",
            name: "credit-card",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(` \u0627\u0631\u0633\u0627\u0644 \u0628\u0647 \u062F\u0631\u06AF\u0627\u0647 </button>`);
        }
        _push(`</div></div></div></div></div><div class="modal-backdrop fade show"></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/CPG/includes/modal/payFactors.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=payFactors-BDuqnbGh.mjs.map
