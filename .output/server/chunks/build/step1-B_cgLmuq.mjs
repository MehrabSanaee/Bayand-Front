import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { ref, withAsyncContext, reactive, computed, watch, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { u as useRouter, l as useRoute, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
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

const _sfc_main$1 = {
  __name: "range",
  __ssrInlineRender: true,
  props: {
    modelValue: {
      type: Number,
      default: 50
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 100
    },
    step: {
      type: Number,
      default: 1
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const sliderBackground = computed(() => {
      const percentage = (props.modelValue - props.min) / (props.max - props.min) * 100;
      return {
        background: `linear-gradient(to left, #3b2ddb ${percentage}%, #e9ecef ${percentage}%)`
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<input${ssrRenderAttrs(mergeProps({
        type: "range",
        min: __props.min,
        max: __props.max,
        step: __props.step,
        value: __props.modelValue,
        class: "slider",
        style: sliderBackground.value
      }, _attrs))} data-v-9689163d>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/form/range.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : undefined;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-9689163d"]]);
const _sfc_main = {
  __name: "step1",
  __ssrInlineRender: true,
  props: {
    meta: Object
  },
  emits: ["changeStep"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    useRouter();
    const route = useRoute();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const loanId = ref(route.query.id);
    const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/loanRequest", {
      query: { loanId: loanId.value },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$Aaee0v9fPr")), __temp = await __temp, __restore(), __temp);
    const installment = ref({ monthly: 0, infCost: 0, sum: 0 });
    const formData = reactive({ range: data.value.credit_limit * 0.5, payBack: 3 });
    const loanCal = ref({ income: 0, debt: 0 });
    const formattedIncome = ref("");
    const formattedDebt = ref("");
    const submitError = ref({ message: "", status: false });
    const numberFormat = (value) => {
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    const result = computed(() => {
      const difference = loanCal.value.income - loanCal.value.debt;
      return difference > 0 ? difference * 0.6 : difference;
    });
    const formattedResult = computed(() => {
      updateInstallment();
      checkPayAbility();
      return numberFormat(parseInt(result.value));
    });
    const updateInstallment = () => {
      const requestAmount = parseInt(formData.range);
      const interest_rate = parseInt(data.value.interest_rate);
      const payBack = parseInt(formData.payBack);
      const profit = requestAmount * (interest_rate / 100);
      const sum = requestAmount + profit * payBack / 12;
      installment.value.sum = Math.ceil(sum);
      installment.value.monthly = Math.ceil(sum / formData.payBack);
      installment.value.infCost = data.value.Infrastructure_cost * requestAmount / 100;
      return installment;
    };
    const checkPayAbility = () => {
      return data.value.required_income_data === 0 || installment.value.monthly <= result.value;
    };
    watch(() => formData.range, updateInstallment);
    watch(() => formData.payBack, updateInstallment);
    const showAlert = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_font_icon = _sfc_main$2;
      const _component_form_range = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-4"><div class="row"><div class="col-sm-11 my-2 mx-auto"><div class="row"><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 1) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 1- \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 2) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 2 - \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 3) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 3 - \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9 </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 4) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 4 - \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-12"> \u0628\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u0627\u06CC\u0646 \u0637\u0631\u062D \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0627\u0632 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u0637\u0631\u0641 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u06CC\u0646\u062F \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0627\u0642\u0633\u0627\u0637\u06CC \u062E\u0631\u06CC\u062F \u06A9\u0646\u06CC\u062F.</span></div></div>`);
      if (unref(submitError).status === true) {
        _push(`<div class="col-sm-12 my-2"><div class="alert alert-danger border-0 shadow-sm d-flex align-items-start justify-content-center p-4" role="alert">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "rgb(84.4, 18.8, 18.8)",
          name: "times-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-12">${ssrInterpolate(unref(submitError).message)}</span></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0645\u062F\u0627\u0631\u06A9 \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632</h5></div><div class="card-body"><div class="row"><div class="col-sm-12"><ul class="list-group p-0"><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A</span><span class="fw-bold">\u0633\u0637\u062D ${ssrInterpolate(unref(data).required_auth_level)}</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u062D\u062F\u0627\u0642\u0644 \u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632</span>`);
      if (unref(data).without_validation === 1) {
        _push(`<span class="fw-bold">${ssrInterpolate(unref(data).min_credit_rating)} + \u0628\u062F\u0648\u0646 \u0631\u062A\u0628\u0647</span>`);
      } else {
        _push(`<span class="fw-bold">${ssrInterpolate(unref(data).min_credit_rating)}</span>`);
      }
      _push(`</li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC</span><span class="fw-bold text-start">\u0628\u0647 \u0646\u0627\u0645 \u062E\u0648\u062F \u0634\u062E\u0635 \u0628\u0627\u0634\u062F</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u0636\u0627\u0645\u0646</span><span class="fw-bold">\u0646\u06CC\u0627\u0632 \u0646\u062F\u0627\u0631\u062F</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-0 rounded-0"><span>\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u062F\u0631\u0622\u0645\u062F\u06CC</span>`);
      if (unref(data).required_income_docs === 0) {
        _push(`<span class="fw-bold">\u0646\u06CC\u0627\u0632 \u0646\u062F\u0627\u0631\u062F</span>`);
      } else {
        _push(`<span class="fw-bold text-start">\u0641\u06CC\u0634 \u062D\u0642\u0648\u0642\u06CC \u0648 \u06AF\u0648\u0627\u0647\u06CC \u0627\u0634\u062A\u063A\u0627\u0644 \u0628\u0647 \u06A9\u0627\u0631 / \u06AF\u0648\u0627\u0647\u06CC \u06A9\u0633\u0631 \u0627\u0632 \u062D\u0642\u0648\u0642</span>`);
      }
      _push(`</li></ul></div></div></div></div></div></div></div><div class="col-sm-8" style="${ssrRenderStyle({ "position": "relative" })}"><div class="row">`);
      if (unref(showAlert) === true) {
        _push(`<div class="col-sm-12 my-2"><div class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-2" role="alert"><div>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "rgb(84.4, 18.8, 18.8)",
          name: "times-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-12">\u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u06CC\u0646 \u0648\u0627\u0645 \u060C \u0627\u0631\u062A\u0642\u0627 \u0628\u0647 <b> \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0633\u0637\u062D ${ssrInterpolate(unref(data).required_auth_level)}</b> \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.</span></div><div class="${ssrRenderClass([{ "w-100": (_a = _ctx.$windowSize) == null ? undefined : _a.widthCheck(["xs"]) }])}"><button class="btn btn-primary btn-sm badge py-1 font-size-12 d-blcok w-100">\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0645\u062D\u0627\u0633\u0628\u0647 \u06AF\u0631 \u0648\u0627\u0645</h5></div><div class="card-body">`);
      if (unref(data).required_income_data === 0) {
        _push(`<div class="row" disabled><div class="col-sm-6 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>\u0645\u062C\u0645\u0648\u0639 \u062E\u0627\u0644\u0635 \u062F\u0631\u0627\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="number" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="income" maxlength="11" placeholder="\u0645\u062C\u0645\u0648\u0639 \u062E\u0627\u0644\u0635 \u062F\u0631\u0622\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u062E\u0648\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F."${ssrRenderAttr("value", unref(formattedIncome))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>\u0645\u062C\u0645\u0648\u0639 \u0627\u0642\u0633\u0627\u0637 \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u0648 \u0636\u0645\u0627\u0646\u062A \u062F\u0631 \u062D\u0627\u0644 \u062D\u0627\u0636\u0631</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" placeholder="\u0645\u062C\u0645\u0648\u0639 \u0627\u0642\u0633\u0627\u0637 \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u0648 \u0636\u0645\u0627\u0646\u062A \u062E\u0648\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F."${ssrRenderAttr("value", unref(formattedDebt))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-between" role="alert"><span class="fw-bold font-size-18 text-dark">\u062D\u062F\u0627\u06A9\u062B\u0631 \u062A\u0648\u0627\u0646 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span>`);
        if (unref(result) < 0) {
          _push(`<span class="text-danger fw-bold font-size-15"> \u062A\u0648\u0627\u0646 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A\u06CC \u0634\u0645\u0627 \u06A9\u0645\u062A\u0631 \u0627\u0632 \u062F\u0631\u0622\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u062A\u0627\u0646 \u0627\u0633\u062A. </span>`);
        } else {
          _push(`<span class="text-info fw-bold font-size-18">${ssrInterpolate(unref(formattedResult))} \u0631\u06CC\u0627\u0644 </span>`);
        }
        _push(`</div></div></div>`);
      } else {
        _push(`<div class="row"><div class="col-sm-6 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>\u0645\u062C\u0645\u0648\u0639 \u062E\u0627\u0644\u0635 \u062F\u0631\u0627\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="income" maxlength="13" placeholder="\u0645\u062C\u0645\u0648\u0639 \u062E\u0627\u0644\u0635 \u062F\u0631\u0622\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u062E\u0648\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F."${ssrRenderAttr("value", unref(formattedIncome))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>\u0645\u062C\u0645\u0648\u0639 \u0627\u0642\u0633\u0627\u0637 \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u0648 \u0636\u0645\u0627\u0646\u062A \u062F\u0631 \u062D\u0627\u0644 \u062D\u0627\u0636\u0631</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" maxlength="13" placeholder="\u0645\u062C\u0645\u0648\u0639 \u0627\u0642\u0633\u0627\u0637 \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u0648 \u0636\u0645\u0627\u0646\u062A \u062E\u0648\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F."${ssrRenderAttr("value", unref(formattedDebt))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-between" role="alert"><span class="fw-bold font-size-18 text-dark">\u062D\u062F\u0627\u06A9\u062B\u0631 \u062A\u0648\u0627\u0646 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span>`);
        if (unref(result) < 0) {
          _push(`<span class="text-danger fw-bold font-size-15"> \u062A\u0648\u0627\u0646 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A\u06CC \u0634\u0645\u0627 \u06A9\u0645\u062A\u0631 \u0627\u0632 \u062F\u0631\u0622\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u062A\u0627\u0646 \u0627\u0633\u062A. </span>`);
        } else {
          _push(`<span class="text-info fw-bold font-size-18">${ssrInterpolate(unref(formattedResult))} \u0631\u06CC\u0627\u0644 </span>`);
        }
        _push(`</div></div></div>`);
      }
      _push(`<div class="row"><div class="col-sm-11 mx-auto my-2 border border-top border-1"></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-6"><div class="form-group d-flex align-items-center justify-content-between"><label for="income" style="${ssrRenderStyle({ "width": "45%" })}" class="mb-1 fw-bold font-size-15"><span>\u0645\u0628\u0644\u063A \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="search" class="form-control bg-white w-50 border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}"${ssrRenderAttr("value", unref(formData).range)}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">`);
      _push(ssrRenderComponent(_component_form_range, {
        modelValue: unref(formData).range,
        "onUpdate:modelValue": ($event) => unref(formData).range = $event,
        step: 1e5,
        min: unref(data).credit_minimum,
        max: unref(data).credit_limit
      }, null, _parent));
      _push(`</div><div class="col-sm-12 my-1 d-flex align-items-center justify-content-center"><span class="font-size-18 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(formData).range))} \u0631\u06CC\u0627\u0644 </span></div></div></div></div></div><div class="col-sm-12 my-2 d-flex align-items-center justify-content-start"><label for="income" class="fw-bold font-size-15"><span>\u0645\u062F\u062A \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A</span><span class="text-danger mx-1">*</span></label><div class="paybackRow" style="${ssrRenderStyle({ "overflow-x": "auto", "white-space": "nowrap" })}">`);
      if (unref(data).payback_period >= 3) {
        _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
          "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === 3,
          "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== 3
        })}">`);
        if (unref(formData).payBack === 3) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 3 \u0645\u0627\u0647\u0647 </button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(data).payback_period >= 6) {
        _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
          "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === 6,
          "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== 6
        })}">`);
        if (unref(formData).payBack === 6) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 6 \u0645\u0627\u0647\u0647 </button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(data).payback_period >= 9) {
        _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
          "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === 9,
          "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== 9
        })}">`);
        if (unref(formData).payBack === 9) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 9 \u0645\u0627\u0647\u0647 </button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(data).payback_period >= 12) {
        _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
          "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === 12,
          "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== 12
        })}">`);
        if (unref(formData).payBack === 12) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 12 \u0645\u0627\u0647\u0647 </button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(data).payback_period >= 24) {
        _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
          "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === 24,
          "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== 24
        })}">`);
        if (unref(formData).payBack === 24) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 24 \u0645\u0627\u0647\u0647 </button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(data).payback_period >= 36) {
        _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
          "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === 36,
          "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== 36
        })}">`);
        if (unref(formData).payBack === 36) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 36 \u0645\u0627\u0647\u0647 </button>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(data).payback_period >= 48) {
        _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
          "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === 48,
          "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== 36
        })}">`);
        if (unref(formData).payBack === 48) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 48 \u0645\u0627\u0647\u0647 </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="col-sm-12 my-2"><button style="${ssrRenderStyle({ "line-height": "1" })}"${ssrIncludeBooleanAttr(!checkPayAbility()) ? " disabled" : ""} class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14"> \u0631\u0641\u062A\u0646 \u0628\u0647 \u0645\u0631\u062D\u0644\u0647 \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC </button></div></div></div></div></div><div class="col-sm-12 my-2"><div class="card"><div class="card-header bg-info-subtle py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A</h5></div><div class="card-body"><div class="row"><div class="col-sm-6"><div class="row"><div class="col-sm-12 py-2 border-1 border-bottom d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">\u0645\u0628\u0644\u063A \u0627\u0642\u0633\u0627\u0637 \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).monthly))} \u0631\u06CC\u0627\u0644</span></div><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">\u0647\u0632\u06CC\u0646\u0647 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).infCost))} \u0631\u06CC\u0627\u0644</span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">\u0645\u0628\u0644\u063A \u06A9\u0644 \u062A\u0639\u0647\u062F\u0627\u062A</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).sum))} \u0631\u06CC\u0627\u0644</span></div></div></div></div></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/steps/step1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=step1-B_cgLmuq.mjs.map
