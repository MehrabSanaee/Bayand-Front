import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { reactive, ref, watch, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_0 } from "./virtual_public-D7D2gNDn.js";
import moment from "moment-jalaali";
import _sfc_main$1 from "./payFactors-BDuqnbGh.js";
import "ufo";
import "hookable";
import "ofetch";
import "#internal/nuxt/paths";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
const _sfc_main = {
  __name: "mobile",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    reactive({
      filter: "all",
      date: {
        from: "",
        to: ""
      }
    });
    const selectedFactors = ref([]);
    const selectedSum = ref(0);
    const showModal = ref(false);
    const selectedVendorId = ref(null);
    const hasOverdueInstallments = ref(false);
    const isLoading = ref(true);
    const closeModal = () => {
      showModal.value = false;
    };
    const { $helper } = useNuxtApp();
    useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const data = ref({});
    const checkOverdueInstallments = async () => {
      try {
        const { data: overdueData } = await useFetch("/factor/overdue", {
          baseURL: config.public.apiBaseUrl,
          headers: { "Authorization": `Bearer ${auth.getToken()}` }
        }, "$1eJtiLYyxe");
        hasOverdueInstallments.value = overdueData.value;
      } catch (error) {
        console.error("Error checking overdue installments:", error);
      }
    };
    const fetchData = async () => {
      isLoading.value = true;
      try {
        await checkOverdueInstallments();
        if (!hasOverdueInstallments.value) {
          const { data: newData } = await useFetch("/factor/userFactors", {
            baseURL: config.public.apiBaseUrl,
            headers: { "Authorization": `Bearer ${auth.getToken()}` }
          }, "$pf4RZuDJV2");
          data.value = newData.value;
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        isLoading.value = false;
      }
    };
    watch(showModal, (newVal, oldVal) => {
      if (!newVal && oldVal) {
        fetchData();
      }
    });
    const convertToJalali = (date) => {
      return moment(date, "YYYY-MM-DD").format("jYYYY-jMM-jDD");
    };
    const handlePaymentSuccess = () => {
      selectedSum.value = 0;
      closeModal();
      fetchData();
    };
    const isAnyFactorSelected = computed(() => {
      return selectedFactors.value.length > 0;
    });
    const filteredVendorsLoan = computed(() => {
      if (selectedVendorId.value === null) {
        return [];
      }
      return data.value.vendorsLoan.filter((vendorLoan) => vendorLoan.vendor_id === selectedVendorId.value);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-12">`);
      if (isLoading.value) {
        _push(`<div class="d-flex justify-content-center align-items-center" style="${ssrRenderStyle({ "min-height": "450px" })}"><span class="loader"></span></div>`);
      } else if (hasOverdueInstallments.value) {
        _push(`<div class="d-flex justify-content-center align-items-center" style="${ssrRenderStyle({ "min-height": "450px" })}"><div class="text-center">`);
        _push(ssrRenderComponent(_component_font_icon, {
          name: "exclamation-circle",
          size: "50",
          color: "#D32F2F",
          type: "regular"
        }, null, _parent));
        _push(`<h4 class="mt-3 text-danger">شما به دلیل قسط معوق امکان استفاده از اعتبار را ندارید</h4></div></div>`);
      } else {
        _push(`<div class="row">`);
        if (data.value.factors) {
          _push(`<div class="col-sm-12"><div class="row"><div class="col-sm-12 my-2"><div class="row"><div class="col-12"><div class="card border border-light border-2"><div class="card-body"><div class="row factorsSum"><div class="col-12"><p class="text-center">مجموع فاکتورهای انتخاب شده: ${ssrInterpolate(unref($helper).getCurrency(selectedSum.value))} ریال</p><button class="btn btn-primary" style="${ssrRenderStyle({ "height": "auto !important", "margin": "auto", "display": "block", "margin-top": "10px", "line-height": "1" })}"${ssrIncludeBooleanAttr(!isAnyFactorSelected.value) ? " disabled" : ""}>پرداخت فاکتورهای انتخاب شده </button></div></div></div></div></div><!--[-->`);
          ssrRenderList(data.value.factors, (item, index) => {
            _push(`<div class="col-12 my-2"><div class="card border border-light border-dashed border-2"><div class="card-body"><div class="row"><div class="col-1"><input style="${ssrRenderStyle({ "margin-top": "10px" })}" class="form-check-input" type="checkbox"${ssrRenderAttr("value", item.order_amount)}${ssrIncludeBooleanAttr(item.pay_status !== 0 || selectedVendorId.value !== null && item.vendor.id !== selectedVendorId.value) ? " disabled" : ""}${ssrIncludeBooleanAttr(selectedFactors.value.includes(item.id)) ? " checked" : ""} id="flexCheckDefault"></div><div class="col-11"><div class="row"><div class="col-12 my-2 d-flex align-items-center justify-content-between"><span><span class="mx-1">شماره فاکتور:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(item.factor_num)}</span></span></div><div class="col-12 my-2"><span class="mx-1">شناسه پرداخت:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(item.pay_serial)}</span></div><div class="col-12 my-2"><span class="mx-1">نام پذیرنده:</span><span class="number-format mx-1">${ssrInterpolate(item.vendor.name)}</span></div><div class="col-12 my-2"><span class="mx-1">تاریخ صدور فاکتور:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(convertToJalali(item.created_at))}</span></div><div class="col-12 my-2"><span class="mx-1">تاریخ سر رسید:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(item.order_due_date)}</span></div><div class="col-12 my-2"><span class="mx-1">مبلغ فاکتور:</span><span class="number-format mx-1 fw-bold">${ssrInterpolate(unref($helper).getCurrency(item.order_amount))}</span></div><div class="col-12 my-2"><span class="mx-1">وضعیت: </span>`);
            if (item.pay_status === 1) {
              _push(`<span class="badge bg-success-subtle text-success">پرداخت شده</span>`);
            } else {
              _push(`<span class="badge bg-danger-subtle text-danger">پرداخت نشده</span>`);
            }
            _push(`</div></div></div></div></div></div></div>`);
          });
          _push(`<!--]--></div></div></div></div>`);
        } else {
          _push(`<div class="col-sm-12 d-flex align-items-center justify-content-center h-100"><div class="row w-100"><div class="col-sm-12 d-flex align-items-center justify-content-center mb-4"><img${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "width": "400px" })}" class="img-fluid w-200-px" alt=""></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><h4>شما هنوز اعتباری دریافت نکرده‌اید.</h4></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><p>همین حالا از بین طرح‌های اعتباری با مبالغ و شرایط متنوع، درخواست اعتبار خود را ثبت نمایید.</p></div><div class="col-sm-12 d-flex align-items-center justify-content-center">`);
          _push(ssrRenderComponent(_component_nuxt_link, {
            to: "/account/request",
            class: "btn btn-primary btn-lg font-size-13"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` مشاهده طرح های اعتباری `);
              } else {
                return [
                  createTextVNode(" مشاهده طرح های اعتباری ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></div></div>`);
        }
        _push(`</div>`);
      }
      _push(`</div>`);
      if (!hasOverdueInstallments.value) {
        _push(ssrRenderComponent(_sfc_main$1, {
          credit: data.value.credit,
          "selected-sum": selectedSum.value,
          "selected-factors": selectedFactors.value,
          "selected-vendor": selectedVendorId.value,
          showModal: showModal.value,
          "vendors-loan": filteredVendorsLoan.value,
          onPaymentSuccess: handlePaymentSuccess,
          onCloseModal: closeModal
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/CPG/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=mobile-_FX0Mj5L.js.map
