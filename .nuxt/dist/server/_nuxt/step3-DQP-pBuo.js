import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_1 } from "./range-PLd54eOe.js";
import { u as useRouter, l as useRoute, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { ref, withAsyncContext, reactive, computed, watch, mergeProps, unref, useSSRContext } from "vue";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr } from "vue/server-renderer";
import "bootstrap";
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
  __name: "step3",
  __ssrInlineRender: true,
  props: {
    meta: Object
  },
  emits: ["changeStep"],
  async setup(__props, { emit: __emit }) {
    var _a;
    let __temp, __restore;
    useRouter();
    const route = useRoute();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const isLoading = ref(true);
    ref(route.query.id);
    const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch("/balon/loan-policies", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$VASsd2g15D").finally(() => {
      isLoading.value = false;
    })), __temp = await __temp, __restore(), __temp);
    const installment = ref({ monthly: 0, infCost: 0, sum: 0 });
    const formData = reactive({
      range: 1e8,
      payBack: 12,
      monthly_cost: 0,
      monthly_installments: 0,
      income_amount: 0,
      store: null
    });
    const paybackPeriods = computed(() => {
      if (formData.range < 3e8) {
        return [12];
      } else if (formData.range === 3e8) {
        return [12, 18];
      } else {
        return [18];
      }
    });
    watch(paybackPeriods, (newPeriods) => {
      if (newPeriods.length === 1) {
        formData.payBack = newPeriods[0];
      }
    }, { immediate: true });
    const loanCal = ref({ income: 0, debt: 0, expenses: 0 });
    const formattedIncome = ref("");
    const formattedDebt = ref("");
    const formattedExpenses = ref("");
    const submitError = ref({ message: "", status: false });
    const numberFormat = (value) => {
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    const result = computed(() => {
      const availableIncome = loanCal.value.income - (loanCal.value.debt + loanCal.value.expenses);
      return availableIncome > 0 ? availableIncome * 60 / 100 : 0;
    });
    const formattedResult = computed(() => {
      return numberFormat(parseInt(result.value));
    });
    const updateInstallment = () => {
      const requestAmount = parseInt(formData.range);
      const payBack = parseInt(formData.payBack);
      const interestRate = parseFloat(data.value.bank_effected_interest_rate);
      const predefinedAmounts = {
        1e8: {
          12: 10576160
          // 12 months
        },
        15e7: {
          12: 15864250
          // 12 months
        },
        2e8: {
          12: 21152330
          // 12 months
        },
        25e7: {
          12: 26440410
          // 12 months
        },
        3e8: {
          12: 31728490,
          // 12 months
          18: 23070760
          // 18 months
        },
        35e7: {
          18: 26915880
          // 18 months
        },
        4e8: {
          18: 30761010
          // 18 months
        },
        45e7: {
          18: 34606140
          // 18 months
        },
        5e8: {
          18: 38451260
          // 18 months
        },
        55e7: {
          18: 42296390
          // 18 months
        },
        6e8: {
          18: 46141510
          // 18 months
        },
        65e7: {
          18: 49986640
          // 18 months
        },
        7e8: {
          18: 53831770
          // 18 months
        },
        75e7: {
          18: 57676890
          // 18 months
        },
        8e8: {
          18: 61522020
          // 18 months
        },
        85e7: {
          18: 65367140
          // 18 months
        }
      };
      if (predefinedAmounts[requestAmount] && predefinedAmounts[requestAmount][payBack]) {
        installment.value.monthly = predefinedAmounts[requestAmount][payBack];
        installment.value.sum = predefinedAmounts[requestAmount][payBack] * payBack;
      } else {
        const monthlyInstallment = Math.ceil(
          (requestAmount + requestAmount * interestRate / 100) / payBack
        );
        installment.value.monthly = monthlyInstallment;
        installment.value.sum = monthlyInstallment * payBack;
      }
      installment.value.infCost = data.value.Infrastructure_cost * requestAmount / 100;
      return installment;
    };
    watch(() => formData.range, updateInstallment);
    watch(() => formData.payBack, updateInstallment);
    const showAlert = ref(false);
    const storeSearch = ref("");
    const selectedStore = ref(null);
    const stores = ref([]);
    const isDropdownOpen = ref(false);
    const { data: storesData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/balon/getShop", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$iTjl4LbKgF")), __temp = await __temp, __restore(), __temp);
    stores.value = ((_a = storesData.value) == null ? void 0 : _a.shops) || [];
    const filteredStores = ref([...stores.value]);
    return (_ctx, _push, _parent, _attrs) => {
      var _a2;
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
        _push(` درخواست </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 3) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` پرونده </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 4) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` اعتبارسنجی </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 4) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` ثبت </button></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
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
        _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">مدارک مورد نیاز</h5></div><div class="card-body"><div class="row"><div class="col-sm-12"><ul class="list-group p-0"><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>احراز هویت</span><span class="fw-bold">سطح 1</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>اعتبارسنجی بانکی</span><span class="fw-bold">نیاز دارد</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>چک صیادی</span><span class="fw-bold text-start">به نام خود شخص باشد</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>ضامن</span><span class="fw-bold">نیاز ندارد</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-0 rounded-0"><span>مستندات درآمدی</span>`);
        if (unref(data).required_income_docs === 0) {
          _push(`<span class="fw-bold">نیاز ندارد</span>`);
        } else {
          _push(`<span class="fw-bold text-start">فیش حقوقی (3 ماه آخر) | گواهی اشتغال به کار | پرینت گردش حساب (3 ماه آخر)</span>`);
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
          _push(`</div><div class="col-sm-06" style="${ssrRenderStyle({ "padding-left": "10px" })}"><span class="font-size-12">برای دریافت این وام ، ارتقا به <b> احراز هویت سطح 1 </b> لازم است.</span></div><div class="col-sm-05"><div class="${ssrRenderClass([{ "w-100": (_a2 = _ctx.$windowSize) == null ? void 0 : _a2.widthCheck(["xs"]) }])}"><button class="btn btn-primary btn-sm badge py-1 font-size-12 d-blcok w-100">احراز هویت</button></div></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">محل مصرف اعتبار</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-center justify-content-between p-2" role="alert"><div class="col-sm-01" style="${ssrRenderStyle({ "padding-left": "10px" })}">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#03A9F4",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="col-sm-11" style="${ssrRenderStyle({ "padding-left": "10px" })}"><span class="font-size-12">لطفا فروشگاه خود را برای استفاده از این اعتبار انتخاب نمایید. توجه داشته باشید اعتبار دریافتی تنها قابل استفاده در فروشگاهی است که انتخاب نموده اید.</span></div></div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>فروشگاه</span><span class="text-danger mx-1">*</span></label><div class="custom-dropdown w-100"><button class="btn w-100 text-start d-flex align-items-center justify-content-between" type="button" id="storeDropdown">`);
        if (unref(selectedStore)) {
          _push(`<span><img${ssrRenderAttr("src", unref(selectedStore).logo)} class="store-image me-2" style="${ssrRenderStyle({ "width": "30px", "height": "30px", "object-fit": "contain" })}"> ${ssrInterpolate(unref(selectedStore).name)} `);
          if (unref(selectedStore).type === "online") {
            _push(`<span class="badge bg-primary-subtle text-primary ms-2">آنلاین</span>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(selectedStore).type === "offline") {
            _push(`<span class="badge bg-primary-subtle text-primary ms-2">حضوری</span>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(selectedStore).type === "both") {
            _push(`<span class="badge bg-primary-subtle text-primary ms-2">آنلاین و حضوری</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span>`);
        } else {
          _push(`<span>انتخاب فروشگاه</span>`);
        }
        _push(`<i class="${ssrRenderClass([{ "rotate-180": unref(isDropdownOpen) }, "fas fa-chevron-down ms-2"])}"></i></button><div class="dropdown-content w-100" style="${ssrRenderStyle(unref(isDropdownOpen) ? null : { display: "none" })}"><div class="search-box p-2"><input type="text" class="form-control"${ssrRenderAttr("value", unref(storeSearch))} placeholder="جستجوی فروشگاه..."></div><div class="store-list" style="${ssrRenderStyle({ "max-height": "300px", "overflow-y": "auto" })}"><!--[-->`);
        ssrRenderList(unref(filteredStores), (store) => {
          _push(`<button class="${ssrRenderClass([{ "disabled": store.status === 0 }, "store-item d-flex align-items-center justify-content-between py-2 px-3"])}"${ssrIncludeBooleanAttr(store.status === 0) ? " disabled" : ""}><div class="d-flex align-items-center"><img${ssrRenderAttr("src", store.logo)} class="store-image" style="${ssrRenderStyle({ "width": "30px", "height": "30px", "object-fit": "contain", "margin-left": "0.5rem" })}"> ${ssrInterpolate(store.name)} `);
          if (store.status === 1) {
            _push(`<span class="ms-2 text-success font-size-12"> (فعال) </span>`);
          } else {
            _push(`<!---->`);
          }
          if (store.status === 0) {
            _push(`<span class="ms-2 text-danger font-size-12"> (غیرفعال) </span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
          if (store.type === "online") {
            _push(`<span class="badge bg-primary-subtle text-primary">آنلاین</span>`);
          } else {
            _push(`<!---->`);
          }
          if (store.type === "offline") {
            _push(`<span class="badge bg-primary-subtle text-primary">حضوری</span>`);
          } else {
            _push(`<!---->`);
          }
          if (store.type === "both") {
            _push(`<span class="badge bg-primary-subtle text-primary">آنلاین و حضوری</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div></div></div></div></div></div></div></div></div><div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">محاسبه گر وام</h5></div><div class="card-body"><div class="row"><div class="col-sm-4 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>مجموع درآمد ماهیانه</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="income" maxlength="14"${ssrRenderAttr("value", unref(formattedIncome))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-4 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>مجموع اقساط در حال پرداخت</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" maxlength="14"${ssrRenderAttr("value", unref(formattedDebt))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-4 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>مجموع هزینه های ماهانه</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" maxlength="14"${ssrRenderAttr("value", unref(formattedExpenses))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-between" role="alert"><span class="fw-bold font-size-18 text-dark">حداکثر توان بازپرداخت ماهیانه</span>`);
        if (unref(result) < 0) {
          _push(`<span class="text-danger fw-bold font-size-15"> توان بازپرداختی شما کمتر از درآمد ماهیانه تان است. </span>`);
        } else {
          _push(`<span class="text-info fw-bold font-size-18">${ssrInterpolate(unref(formattedResult))} ریال </span>`);
        }
        _push(`</div></div></div><div class="row"><div class="col-sm-11 mx-auto my-2 border border-top border-1"></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-6"><div class="form-group d-flex align-items-center justify-content-between"><label for="income" style="${ssrRenderStyle({ "width": "45%" })}" class="mb-1 fw-bold font-size-15"><span>مبلغ درخواستی</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="search" class="form-control bg-white w-50 border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}"${ssrRenderAttr("value", unref(formData).range)}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> ریال </span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">`);
        _push(ssrRenderComponent(_component_form_range, {
          modelValue: unref(formData).range,
          "onUpdate:modelValue": ($event) => unref(formData).range = $event,
          step: 5e7,
          min: 1e8,
          max: 85e7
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
        _push(`<!--]--></div></div><div class="col-sm-12 my-2"><div class="row" style="${ssrRenderStyle({ "padding": "20px 0" })}"><div class="col-sm-6"><div class="row"><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">مبلغ اقساط ماهیانه</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).monthly))} ریال</span></div></div><div class="row"><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">مبلغ کل تعهدات</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).sum))} ریال</span></div></div></div></div><button style="${ssrRenderStyle({ "line-height": "1" })}"${ssrIncludeBooleanAttr(unref(result) < unref(installment).monthly) ? " disabled" : ""} class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14"> تایید </button></div></div></div></div></div></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step3.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=step3-DQP-pBuo.js.map
