import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { reactive, ref, watch, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrInterpolate } from "vue/server-renderer";
import moment from "moment-jalaali";
import _sfc_main$1 from "./payFactors-BDuqnbGh.js";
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
  __name: "desktop",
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
    const closeModal = () => {
      showModal.value = false;
    };
    const { $helper } = useNuxtApp();
    useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const data = ref({});
    const isLoading = ref(true);
    const checkOverdueInstallments = async () => {
      try {
        const { data: overdueData } = await useFetch("/factor/overdue", {
          baseURL: config.public.apiBaseUrl,
          headers: { "Authorization": `Bearer ${auth.getToken()}` }
        }, "$LmNhX3y3Rh");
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
          }, "$yRyrH3DiqT");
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
        _push(`<div class="row"><div class="col-sm-12"><table class="table"><thead style="${ssrRenderStyle({ "transform": "translateY(-20px)" })}"><tr><th class="text-center align-middle bg-light rounded-end" scope="col">#</th><th class="text-center align-middle bg-light" scope="col">شماره فاکتور</th><th class="text-center align-middle bg-light" scope="col">شناسه پرداخت</th><th class="text-center align-middle bg-light" scope="col">نام پذیرنده</th><th class="text-center align-middle bg-light" scope="col">تاریخ صدور فاکتور</th><th class="text-center align-middle bg-light" scope="col">تاریخ سررسید</th><th class="text-center align-middle bg-light" scope="col">مبلغ فاکتور (ریال)</th><th class="text-center align-middle bg-light" scope="col">وضعیت پرداخت</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(data.value.factors, (item, index) => {
          _push(`<tr><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3"])}">`);
          if (item.pay_status === 0) {
            _push(`<div class="text-center"><input class="form-check-input" type="checkbox"${ssrRenderAttr("value", item.order_amount)}${ssrIncludeBooleanAttr(item.pay_status !== 0 || selectedVendorId.value !== null && item.vendor.id !== selectedVendorId.value) ? " disabled" : ""}${ssrIncludeBooleanAttr(selectedFactors.value.includes(item.id)) ? " checked" : ""} id="flexCheckDefault"></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.factor_num)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.pay_serial)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.vendor.name)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3 number-format"])}">${ssrInterpolate(convertToJalali(item.created_at))}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(item.order_due_date)}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3"])}">${ssrInterpolate(unref($helper).getCurrency(item.order_amount))}</td><td class="${ssrRenderClass([{ "border-0 border-bottom border-2": index === data.value.factors.length - 1 }, "text-center align-middle py-3"])}">`);
          if (item.pay_status == "1") {
            _push(`<span class="badge bg-success-subtle border-success text-success fw-light rounded-pill border-1 border">پرداخت شده</span>`);
          } else {
            _push(`<span class="badge bg-danger-subtle border-danger text-danger fw-light rounded-pill border-1 border">پرداخت نشده</span>`);
          }
          _push(`</td></tr>`);
        });
        _push(`<!--]--><tr class="factorsSum"><td colspan="6" class="text-end">مجموع مبلغ فاکتورهای انتخاب شده: ${ssrInterpolate(unref($helper).getCurrency(selectedSum.value))} ریال</td><td colspan="2" class="text-center"><button class="btn btn-primary" style="${ssrRenderStyle({ "height": "auto !important", "line-height": "1" })}"${ssrIncludeBooleanAttr(!isAnyFactorSelected.value) ? " disabled" : ""}>پرداخت فاکتورهای انتخاب شده</button></td></tr></tbody></table></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/CPG/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=desktop-DVPO6PnT.js.map
