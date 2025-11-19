import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_1 } from "./range-PLd54eOe.js";
import { u as useRouter, l as useRoute, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { ref, withAsyncContext, computed, reactive, watch, mergeProps, unref, useSSRContext } from "vue";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr } from "vue/server-renderer";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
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
    const isLoading = ref(true);
    const loanId = ref(route.query.id);
    const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/loanRequest", {
      query: { loanId: loanId.value },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$Aaee0v9fPr").finally(() => {
      isLoading.value = false;
    })), __temp = await __temp, __restore(), __temp);
    const paybackPeriods = computed(() => {
      var _a;
      if ((_a = data.value) == null ? void 0 : _a.payback_period) {
        try {
          return JSON.parse(data.value.payback_period).map(Number);
        } catch (e) {
          console.error("Error parsing payback_period:", e);
          return [];
        }
      }
      return [];
    });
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
      const _component_font_icon = _sfc_main$1;
      const _component_form_range = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}>`);
      if (unref(isLoading)) {
        _push(`<div class="d-flex justify-content-center align-items-center" style="${ssrRenderStyle({ "min-height": "450px" })}"><span class="loader"></span></div>`);
      } else {
        _push(`<div class="row"><div class="col-sm-4"><div class="row"><div class="col-sm-11 my-2 mx-auto"><div class="row"><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 1) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 1- درخواست </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 2) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 2 - اعتبارسنجی </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 3) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 3 - مدارک </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 4) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 4 - ثبت </button></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#03A9F4",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-12"> با انتخاب این طرح می‌توانید از فروشگاه‌های طرف قرارداد بایند به‌صورت اقساطی خرید کنید.</span></div></div>`);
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
        _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">مدارک مورد نیاز</h5></div><div class="card-body"><div class="row"><div class="col-sm-12"><ul class="list-group p-0"><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>احراز هویت</span><span class="fw-bold">سطح ${ssrInterpolate(unref(data).required_auth_level)}</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>حداقل رتبه اعتباری مورد نیاز</span>`);
        if (unref(data).without_validation === 1) {
          _push(`<span class="fw-bold">${ssrInterpolate(unref(data).min_credit_rating)} + بدون رتبه</span>`);
        } else {
          _push(`<span class="fw-bold">${ssrInterpolate(unref(data).min_credit_rating)}</span>`);
        }
        _push(`</li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>چک صیادی</span><span class="fw-bold text-start">به نام خود شخص باشد</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>ضامن</span><span class="fw-bold">نیاز ندارد</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-0 rounded-0"><span>مستندات درآمدی</span>`);
        if (unref(data).required_income_docs === 0) {
          _push(`<span class="fw-bold">نیاز ندارد</span>`);
        } else {
          _push(`<span class="fw-bold text-start">فیش حقوقی و گواهی اشتغال به کار / گواهی کسر از حقوق</span>`);
        }
        _push(`</li></ul></div></div></div></div></div></div></div><div class="col-sm-8" style="${ssrRenderStyle({ "position": "relative" })}"><div class="row">`);
        if (unref(showAlert) === true) {
          _push(`<div class="col-sm-12 my-2"><div class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-2" role="alert"><div class="col-sm-01" style="${ssrRenderStyle({ "padding-left": "10px" })}">`);
          _push(ssrRenderComponent(_component_font_icon, {
            color: "rgb(84.4, 18.8, 18.8)",
            name: "times-circle",
            size: "25",
            type: "regular"
          }, null, _parent));
          _push(`</div><div class="col-sm-06" style="${ssrRenderStyle({ "padding-left": "10px" })}"><span class="font-size-12">برای دریافت این وام ، ارتقا به <b> احراز هویت سطح ${ssrInterpolate(unref(data).required_auth_level)}</b> لازم است.</span></div><div class="col-sm-05"><div class="${ssrRenderClass([{ "w-100": (_a = _ctx.$windowSize) == null ? void 0 : _a.widthCheck(["xs"]) }])}"><button class="btn btn-primary btn-sm badge py-1 font-size-12 d-blcok w-100">احراز هویت</button></div></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">محاسبه گر وام</h5></div><div class="card-body">`);
        if (unref(data).required_income_data === 0) {
          _push(`<div class="row" disabled><div class="col-sm-6 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>مجموع خالص درامد ماهیانه</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="number" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="income" maxlength="12" placeholder="مجموع خالص درآمد ماهیانه خود را وارد کنید."${ssrRenderAttr("value", unref(formattedIncome))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>مجموع اقساط ماهیانه و ضمانت در حال حاضر</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" placeholder="مجموع اقساط ماهیانه و ضمانت خود را وارد کنید."${ssrRenderAttr("value", unref(formattedDebt))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-between" role="alert"><span class="fw-bold font-size-18 text-dark">حداکثر توان بازپرداخت ماهیانه</span>`);
          if (unref(result) < 0) {
            _push(`<span class="text-danger fw-bold font-size-15"> توان بازپرداختی شما کمتر از درآمد ماهیانه تان است. </span>`);
          } else {
            _push(`<span class="text-info fw-bold font-size-18">${ssrInterpolate(unref(formattedResult))} ریال </span>`);
          }
          _push(`</div></div></div>`);
        } else {
          _push(`<div class="row"><div class="col-sm-6 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>مجموع خالص درامد ماهیانه</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="income" maxlength="14" placeholder="مجموع خالص درآمد ماهیانه خود را وارد کنید."${ssrRenderAttr("value", unref(formattedIncome))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>مجموع اقساط ماهیانه و ضمانت در حال حاضر</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" maxlength="14" placeholder="مجموع اقساط ماهیانه و ضمانت خود را وارد کنید."${ssrRenderAttr("value", unref(formattedDebt))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-between" role="alert"><span class="fw-bold font-size-18 text-dark">حداکثر توان بازپرداخت ماهیانه</span>`);
          if (unref(result) < 0) {
            _push(`<span class="text-danger fw-bold font-size-15"> توان بازپرداختی شما کمتر از درآمد ماهیانه تان است. </span>`);
          } else {
            _push(`<span class="text-info fw-bold font-size-18">${ssrInterpolate(unref(formattedResult))} ریال </span>`);
          }
          _push(`</div></div></div>`);
        }
        _push(`<div class="row"><div class="col-sm-11 mx-auto my-2 border border-top border-1"></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-6"><div class="form-group d-flex align-items-center justify-content-between"><label for="income" style="${ssrRenderStyle({ "width": "45%" })}" class="mb-1 fw-bold font-size-15"><span>مبلغ درخواستی</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="search" class="form-control bg-white w-50 border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}"${ssrRenderAttr("value", unref(formData).range)}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">`);
        _push(ssrRenderComponent(_component_form_range, {
          modelValue: unref(formData).range,
          "onUpdate:modelValue": ($event) => unref(formData).range = $event,
          step: 1e5,
          min: unref(data).credit_minimum,
          max: unref(data).credit_limit
        }, null, _parent));
        _push(`</div><div class="col-sm-12 my-1 d-flex align-items-center justify-content-center"><span class="font-size-18 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(formData).range))} ریال </span></div></div></div></div></div><div class="col-sm-12 my-2 d-flex align-items-center justify-content-start"><label for="income" class="fw-bold font-size-15"><span>مدت بازپرداخت</span><span class="text-danger mx-1">*</span></label><div class="paybackRow" style="${ssrRenderStyle({ "overflow-x": "auto", "white-space": "nowrap" })}"><!--[-->`);
        ssrRenderList(unref(paybackPeriods), (period) => {
          _push(`<button style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}" class="${ssrRenderClass({
            "btn border-1 px-3 mx-1 btn-outline-primary btn-lg font-size-14 bg-primary-subtle": unref(formData).payBack === period,
            "btn border-1 px-3 mx-1 btn-outline-light btn-lg font-size-14": unref(formData).payBack !== period
          })}">`);
          if (unref(formData).payBack === period) {
            _push(ssrRenderComponent(_component_font_icon, {
              color: "#3022BB",
              name: "check-circle",
              size: "20"
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(` ${ssrInterpolate(period)} ماهه </button>`);
        });
        _push(`<!--]--></div></div><div class="col-sm-12 my-2"><button style="${ssrRenderStyle({ "line-height": "1" })}"${ssrIncludeBooleanAttr(!checkPayAbility()) ? " disabled" : ""} class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14"> رفتن به مرحله اعتبار سنجی </button></div></div></div></div></div><div class="col-sm-12 my-2"><div class="card"><div class="card-header bg-info-subtle py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">بازپرداخت</h5></div><div class="card-body"><div class="row"><div class="col-sm-6"><div class="row"><div class="col-sm-12 py-2 border-1 border-bottom d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">مبلغ اقساط ماهیانه</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).monthly))} ریال</span></div><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">هزینه زیرساخت</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).infCost))} ریال</span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">مبلغ کل تعهدات</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).sum))} ریال</span></div></div></div></div></div></div></div></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/steps/step1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=step1-D3HwwWMr.js.map
