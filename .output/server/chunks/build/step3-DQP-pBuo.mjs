import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_1 } from './range-PLd54eOe.mjs';
import { u as useRouter, l as useRoute, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { ref, withAsyncContext, reactive, computed, watch, mergeProps, unref, useSSRContext } from 'vue';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
    stores.value = ((_a = storesData.value) == null ? undefined : _a.shops) || [];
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
        _push(` \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 3) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` \u067E\u0631\u0648\u0646\u062F\u0647 </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 4) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
        if (__props.meta.step == 4) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` \u062B\u0628\u062A </button></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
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
        _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0645\u062F\u0627\u0631\u06A9 \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632</h5></div><div class="card-body"><div class="row"><div class="col-sm-12"><ul class="list-group p-0"><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A</span><span class="fw-bold">\u0633\u0637\u062D 1</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0627\u0646\u06A9\u06CC</span><span class="fw-bold">\u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u062F</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC</span><span class="fw-bold text-start">\u0628\u0647 \u0646\u0627\u0645 \u062E\u0648\u062F \u0634\u062E\u0635 \u0628\u0627\u0634\u062F</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u0636\u0627\u0645\u0646</span><span class="fw-bold">\u0646\u06CC\u0627\u0632 \u0646\u062F\u0627\u0631\u062F</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-0 rounded-0"><span>\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u062F\u0631\u0622\u0645\u062F\u06CC</span>`);
        if (unref(data).required_income_docs === 0) {
          _push(`<span class="fw-bold">\u0646\u06CC\u0627\u0632 \u0646\u062F\u0627\u0631\u062F</span>`);
        } else {
          _push(`<span class="fw-bold text-start">\u0641\u06CC\u0634 \u062D\u0642\u0648\u0642\u06CC (3 \u0645\u0627\u0647 \u0622\u062E\u0631) | \u06AF\u0648\u0627\u0647\u06CC \u0627\u0634\u062A\u063A\u0627\u0644 \u0628\u0647 \u06A9\u0627\u0631 | \u067E\u0631\u06CC\u0646\u062A \u06AF\u0631\u062F\u0634 \u062D\u0633\u0627\u0628 (3 \u0645\u0627\u0647 \u0622\u062E\u0631)</span>`);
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
          _push(`</div><div class="col-sm-06" style="${ssrRenderStyle({ "padding-left": "10px" })}"><span class="font-size-12">\u0628\u0631\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u06CC\u0646 \u0648\u0627\u0645 \u060C \u0627\u0631\u062A\u0642\u0627 \u0628\u0647 <b> \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0633\u0637\u062D 1 </b> \u0644\u0627\u0632\u0645 \u0627\u0633\u062A.</span></div><div class="col-sm-05"><div class="${ssrRenderClass([{ "w-100": (_a2 = _ctx.$windowSize) == null ? undefined : _a2.widthCheck(["xs"]) }])}"><button class="btn btn-primary btn-sm badge py-1 font-size-12 d-blcok w-100">\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A</button></div></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0645\u062D\u0644 \u0645\u0635\u0631\u0641 \u0627\u0639\u062A\u0628\u0627\u0631</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-center justify-content-between p-2" role="alert"><div class="col-sm-01" style="${ssrRenderStyle({ "padding-left": "10px" })}">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#03A9F4",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="col-sm-11" style="${ssrRenderStyle({ "padding-left": "10px" })}"><span class="font-size-12">\u0644\u0637\u0641\u0627 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u062E\u0648\u062F \u0631\u0627 \u0628\u0631\u0627\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0627\u06CC\u0646 \u0627\u0639\u062A\u0628\u0627\u0631 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0645\u0627\u06CC\u06CC\u062F. \u062A\u0648\u062C\u0647 \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u06CC\u062F \u0627\u0639\u062A\u0628\u0627\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A\u06CC \u062A\u0646\u0647\u0627 \u0642\u0627\u0628\u0644 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u06CC \u0627\u0633\u062A \u06A9\u0647 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0645\u0648\u062F\u0647 \u0627\u06CC\u062F.</span></div></div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>\u0641\u0631\u0648\u0634\u06AF\u0627\u0647</span><span class="text-danger mx-1">*</span></label><div class="custom-dropdown w-100"><button class="btn w-100 text-start d-flex align-items-center justify-content-between" type="button" id="storeDropdown">`);
        if (unref(selectedStore)) {
          _push(`<span><img${ssrRenderAttr("src", unref(selectedStore).logo)} class="store-image me-2" style="${ssrRenderStyle({ "width": "30px", "height": "30px", "object-fit": "contain" })}"> ${ssrInterpolate(unref(selectedStore).name)} `);
          if (unref(selectedStore).type === "online") {
            _push(`<span class="badge bg-primary-subtle text-primary ms-2">\u0622\u0646\u0644\u0627\u06CC\u0646</span>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(selectedStore).type === "offline") {
            _push(`<span class="badge bg-primary-subtle text-primary ms-2">\u062D\u0636\u0648\u0631\u06CC</span>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(selectedStore).type === "both") {
            _push(`<span class="badge bg-primary-subtle text-primary ms-2">\u0622\u0646\u0644\u0627\u06CC\u0646 \u0648 \u062D\u0636\u0648\u0631\u06CC</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span>`);
        } else {
          _push(`<span>\u0627\u0646\u062A\u062E\u0627\u0628 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647</span>`);
        }
        _push(`<i class="${ssrRenderClass([{ "rotate-180": unref(isDropdownOpen) }, "fas fa-chevron-down ms-2"])}"></i></button><div class="dropdown-content w-100" style="${ssrRenderStyle(unref(isDropdownOpen) ? null : { display: "none" })}"><div class="search-box p-2"><input type="text" class="form-control"${ssrRenderAttr("value", unref(storeSearch))} placeholder="\u062C\u0633\u062A\u062C\u0648\u06CC \u0641\u0631\u0648\u0634\u06AF\u0627\u0647..."></div><div class="store-list" style="${ssrRenderStyle({ "max-height": "300px", "overflow-y": "auto" })}"><!--[-->`);
        ssrRenderList(unref(filteredStores), (store) => {
          _push(`<button class="${ssrRenderClass([{ "disabled": store.status === 0 }, "store-item d-flex align-items-center justify-content-between py-2 px-3"])}"${ssrIncludeBooleanAttr(store.status === 0) ? " disabled" : ""}><div class="d-flex align-items-center"><img${ssrRenderAttr("src", store.logo)} class="store-image" style="${ssrRenderStyle({ "width": "30px", "height": "30px", "object-fit": "contain", "margin-left": "0.5rem" })}"> ${ssrInterpolate(store.name)} `);
          if (store.status === 1) {
            _push(`<span class="ms-2 text-success font-size-12"> (\u0641\u0639\u0627\u0644) </span>`);
          } else {
            _push(`<!---->`);
          }
          if (store.status === 0) {
            _push(`<span class="ms-2 text-danger font-size-12"> (\u063A\u06CC\u0631\u0641\u0639\u0627\u0644) </span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
          if (store.type === "online") {
            _push(`<span class="badge bg-primary-subtle text-primary">\u0622\u0646\u0644\u0627\u06CC\u0646</span>`);
          } else {
            _push(`<!---->`);
          }
          if (store.type === "offline") {
            _push(`<span class="badge bg-primary-subtle text-primary">\u062D\u0636\u0648\u0631\u06CC</span>`);
          } else {
            _push(`<!---->`);
          }
          if (store.type === "both") {
            _push(`<span class="badge bg-primary-subtle text-primary">\u0622\u0646\u0644\u0627\u06CC\u0646 \u0648 \u062D\u0636\u0648\u0631\u06CC</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div></div></div></div></div></div></div></div></div><div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0645\u062D\u0627\u0633\u0628\u0647 \u06AF\u0631 \u0648\u0627\u0645</h5></div><div class="card-body"><div class="row"><div class="col-sm-4 my-2"><div class="form-group"><label for="income" class="mb-1 fw-bold font-size-15"><span>\u0645\u062C\u0645\u0648\u0639 \u062F\u0631\u0622\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="income" maxlength="14"${ssrRenderAttr("value", unref(formattedIncome))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-4 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>\u0645\u062C\u0645\u0648\u0639 \u0627\u0642\u0633\u0627\u0637 \u062F\u0631 \u062D\u0627\u0644 \u067E\u0631\u062F\u0627\u062E\u062A</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" maxlength="14"${ssrRenderAttr("value", unref(formattedDebt))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-4 my-2"><div class="form-group"><label for="warranty" class="mb-1 fw-bold font-size-15"><span>\u0645\u062C\u0645\u0648\u0639 \u0647\u0632\u06CC\u0646\u0647 \u0647\u0627\u06CC \u0645\u0627\u0647\u0627\u0646\u0647</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="text" class="form-control bg-white border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}" id="warranty" maxlength="14"${ssrRenderAttr("value", unref(formattedExpenses))}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-info border-0 d-flex align-items-start justify-content-between" role="alert"><span class="fw-bold font-size-18 text-dark">\u062D\u062F\u0627\u06A9\u062B\u0631 \u062A\u0648\u0627\u0646 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span>`);
        if (unref(result) < 0) {
          _push(`<span class="text-danger fw-bold font-size-15"> \u062A\u0648\u0627\u0646 \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A\u06CC \u0634\u0645\u0627 \u06A9\u0645\u062A\u0631 \u0627\u0632 \u062F\u0631\u0622\u0645\u062F \u0645\u0627\u0647\u06CC\u0627\u0646\u0647 \u062A\u0627\u0646 \u0627\u0633\u062A. </span>`);
        } else {
          _push(`<span class="text-info fw-bold font-size-18">${ssrInterpolate(unref(formattedResult))} \u0631\u06CC\u0627\u0644 </span>`);
        }
        _push(`</div></div></div><div class="row"><div class="col-sm-11 mx-auto my-2 border border-top border-1"></div><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-6"><div class="form-group d-flex align-items-center justify-content-between"><label for="income" style="${ssrRenderStyle({ "width": "45%" })}" class="mb-1 fw-bold font-size-15"><span>\u0645\u0628\u0644\u063A \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC</span><span class="text-danger mx-1">*</span></label><div class="input-group border border-1 border-light rounded mb-3"><input type="search" class="form-control bg-white w-50 border-0" style="${ssrRenderStyle({ "border-radius": "0 .5rem .5rem 0", "padding-top": "10px", "padding-bottom": "10px" })}"${ssrRenderAttr("value", unref(formData).range)}><span class="input-group-text bg-white border-0" style="${ssrRenderStyle({ "border-radius": ".5rem 0 0 .5rem" })}" id="basic-addon1"> \u0631\u06CC\u0627\u0644 </span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-1 d-flex align-items-center justify-content-center">`);
        _push(ssrRenderComponent(_component_form_range, {
          modelValue: unref(formData).range,
          "onUpdate:modelValue": ($event) => unref(formData).range = $event,
          step: 5e7,
          min: 1e8,
          max: 85e7
        }, null, _parent));
        _push(`</div><div class="col-sm-12 my-1 d-flex align-items-center justify-content-center"><span class="font-size-18 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(formData).range))} \u0631\u06CC\u0627\u0644 </span></div></div></div></div></div><div class="col-sm-12 my-2 d-flex align-items-center justify-content-start"><label for="income" class="fw-bold font-size-15"><span>\u0645\u062F\u062A \u0628\u0627\u0632\u067E\u0631\u062F\u0627\u062E\u062A</span><span class="text-danger mx-1">*</span></label><div class="paybackRow" style="${ssrRenderStyle({ "overflow-x": "auto", "white-space": "nowrap" })}"><!--[-->`);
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
          _push(` ${ssrInterpolate(period)} \u0645\u0627\u0647\u0647 </button>`);
        });
        _push(`<!--]--></div></div><div class="col-sm-12 my-2"><div class="row" style="${ssrRenderStyle({ "padding": "20px 0" })}"><div class="col-sm-6"><div class="row"><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">\u0645\u0628\u0644\u063A \u0627\u0642\u0633\u0627\u0637 \u0645\u0627\u0647\u06CC\u0627\u0646\u0647</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).monthly))} \u0631\u06CC\u0627\u0644</span></div></div><div class="row"><div class="col-sm-12 py-2 d-flex align-items-center justify-content-between"><span class="font-size-14 fw-bold">\u0645\u0628\u0644\u063A \u06A9\u0644 \u062A\u0639\u0647\u062F\u0627\u062A</span><span class="font-size-14 fw-bold">${ssrInterpolate(_ctx.$helper.getCurrency(unref(installment).sum))} \u0631\u06CC\u0627\u0644</span></div></div></div></div><button style="${ssrRenderStyle({ "line-height": "1" })}"${ssrIncludeBooleanAttr(unref(result) < unref(installment).monthly) ? " disabled" : ""} class="btn btn-primary btn-lg py-3 d-block w-100 font-size-14"> \u062A\u0627\u06CC\u06CC\u062F </button></div></div></div></div></div></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step3.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=step3-DQP-pBuo.mjs.map
