import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { ref, computed, watch, mergeProps, useSSRContext } from "vue";
import "hookable";
import { e as useAuthStore } from "../server.mjs";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseEqual, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import "ofetch";
import "#internal/nuxt/paths";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "ufo";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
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
      return ((_a = props.credit) == null ? void 0 : _a.filter((c) => c.vendor_id === props.selectedVendor && vendorLoanIds.includes(c.loan_id))) || [];
    });
    watch(filteredCredit, (newVal) => {
      if (newVal.length === 1) {
        selectedCreditId.value = newVal[0].id;
      }
    }, { immediate: true });
    const selectedCredit = computed(() => {
      var _a;
      return (_a = filteredCredit.value) == null ? void 0 : _a.find((c) => c.id === selectedCreditId.value);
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
        }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-md" style="${ssrRenderStyle({ "z-index": "9999" })}"><div class="modal-content border-0 shadow-sm"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 id="confirmModalLabel" class="modal-title mx-2">پرداخت فاکتورهای انتخاب شده</h5></div><div class="modal-body"><div class="row">`);
        if (filteredCredit.value.length > 0) {
          _push(`<div class="col-sm-12 my-2"><p class="mb-0">اعتبار های فعلی شما:</p><!--[-->`);
          ssrRenderList(filteredCredit.value, (item) => {
            _push(`<div style="${ssrRenderStyle({ "direction": "rtl" })}"><input type="radio" name="credit"${ssrRenderAttr("id", item.id)}${ssrRenderAttr("value", item.id)}${ssrIncludeBooleanAttr(ssrLooseEqual(selectedCreditId.value, item.id)) ? " checked" : ""}><label${ssrRenderAttr("for", item.id)}>${ssrInterpolate(_ctx.$helper.getCurrency(item.credit_amount))} ریال از وام ${ssrInterpolate(item.loan_name)}</label></div>`);
          });
          _push(`<!--]--><p class="mt-3">مجموع مبلغ فاکتورهای انتخاب شده: ${ssrInterpolate(_ctx.$helper.getCurrency(__props.selectedSum))} ریال </p>`);
          if (selectedCredit.value) {
            _push(`<div>`);
            if (selectedCredit.value.credit_amount - __props.selectedSum >= 0) {
              _push(`<p> باقیمانده اعتبار بعد از پرداخت فاکتور: ${ssrInterpolate(_ctx.$helper.getCurrency(selectedCredit.value.credit_amount - __props.selectedSum))} ریال </p>`);
            } else {
              _push(`<p class="text-danger"> مبلغ فاکتورهای انتخاب شده بیشتر از اعتبار شما است. </p>`);
            }
            if (selectedCredit.value.credit_amount - __props.selectedSum < 0) {
              _push(`<p> مبلغ قابل پرداخت نقدی: ${ssrInterpolate(_ctx.$helper.getCurrency((selectedCredit.value.credit_amount - __props.selectedSum) * -1))} ریال </p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<div class="col-sm-12 my-2"><p class="mt-3">مجموع مبلغ فاکتورهای انتخاب شده: ${ssrInterpolate(_ctx.$helper.getCurrency(__props.selectedSum))} ریال </p><p class="text-danger">شما اعتباری از این پذیرنده ندارید. برای پرداخت روی دکمه ارسال به درگاه کلیک نمایید.</p></div>`);
        }
        _push(`<div class="col-sm-6 my-2"><button class="btn btn-outline-primary btn-lg d-block w-100 font-size-14"> لغو </button></div><div class="col-sm-6 my-2">`);
        if (selectedCredit.value && selectedCredit.value.credit_amount - __props.selectedSum >= 0) {
          _push(`<button class="btn btn-success text-white btn-lg d-block w-100 font-size-14">`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "mb-3",
            color: "#FFF",
            name: "credit-card",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(` پرداخت </button>`);
        } else {
          _push(`<button class="btn btn-success text-white btn-lg d-block w-100 font-size-14">`);
          _push(ssrRenderComponent(_component_font_icon, {
            class: "mb-3",
            color: "#FFF",
            name: "credit-card",
            size: "20",
            type: "regular"
          }, null, _parent));
          _push(` ارسال به درگاه </button>`);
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
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=payFactors-BDuqnbGh.js.map
