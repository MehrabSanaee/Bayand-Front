import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { ref, withAsyncContext, unref, useSSRContext } from "vue";
import { l as useRoute, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import _sfc_main$1 from "./addCard-wZEmVJ6n.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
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
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const isAgreed = ref(false);
    useRoute();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const selectedCardId = ref(0);
    const userCards = ref([]);
    const hasCards = ref(false);
    const showAddCardModal = ref(false);
    const isLoading = ref(true);
    const paymentError = ref("");
    const isPaymentLoading = ref(false);
    const data = ref({
      status: "success",
      data: 59
    });
    const { data: cardsData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/user/cards", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$lkO6n5RAbi")), __temp = await __temp, __restore(), __temp);
    if (cardsData.value && cardsData.value.length > 0) {
      userCards.value = cardsData.value;
      hasCards.value = true;
    }
    const handleCardAdded = async () => {
      const { data: newCardsData } = await useFetch("/user/cards", {
        baseURL: config.public.apiBaseUrl,
        headers: {
          authorization: `Bearer ${auth.getToken()}`
        }
      }, "$cxIMHaFrY5");
      if (newCardsData.value && newCardsData.value.length > 0) {
        userCards.value = newCardsData.value;
        hasCards.value = true;
        selectedCardId.value = newCardsData.value[newCardsData.value.length - 1].id;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      _push(`<!--[--><div class="row" data-v-7d0e09c8>`);
      if (unref(isLoading)) {
        _push(`<div class="d-flex justify-content-center align-items-center" style="${ssrRenderStyle({ "min-height": "450px" })}" data-v-7d0e09c8><span class="loader" data-v-7d0e09c8></span></div>`);
      } else {
        _push(`<div class="col-sm-5" data-v-7d0e09c8><div class="row" data-v-7d0e09c8><div class="col-sm-11 my-2 mx-auto" data-v-7d0e09c8><div class="row" data-v-7d0e09c8><div class="col px-1 mb-1" data-v-7d0e09c8><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}" data-v-7d0e09c8>`);
        if (__props.meta.step == 1) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` درخواست </button></div><div class="col px-1 mb-1" data-v-7d0e09c8><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}" data-v-7d0e09c8>`);
        if (__props.meta.step == 2) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` پرونده </button></div><div class="col px-1 mb-1" data-v-7d0e09c8><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}" data-v-7d0e09c8>`);
        if (__props.meta.step == 3) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` اعتبارسنجی </button></div><div class="col px-1 mb-1" data-v-7d0e09c8><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}" data-v-7d0e09c8>`);
        if (__props.meta.step == 4) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` ثبت </button></div></div></div><div class="col-sm-12 my-2" data-v-7d0e09c8><div class="card" data-v-7d0e09c8><div class="card-header py-3 d-flex align-items-center justify-content-between" data-v-7d0e09c8><h5 class="fw-bold" data-v-7d0e09c8>پرداخت هزینه اعتبار سنجی</h5></div><div class="card-body" data-v-7d0e09c8><div class="row" data-v-7d0e09c8><div class="col-sm-12" data-v-7d0e09c8><div class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4" role="alert" data-v-7d0e09c8>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#03A9F4",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-14" style="${ssrRenderStyle({ "text-align": "justify" })}" data-v-7d0e09c8>لطفاً قبل از پرداخت هزینه اعتبارسنجی، به نکات زیر توجه فرمایید: <br data-v-7d0e09c8><br data-v-7d0e09c8><ul class="font-size-13" style="${ssrRenderStyle({ "padding": "0" })}" data-v-7d0e09c8><li data-v-7d0e09c8> از کل مبلغ پرداختی، در این مرحله بخشی بابت تامین هزینه اعتبارسنجی به سامانه مشاوره رتبه بندی ایرانیان و مابقی به سایر سامانه های مربوط جهت اخذ استعلامات هویتی و بانکی پرداخت می‌گردد و غیر قابل بازگشت خواهد بود. </li><li data-v-7d0e09c8>اعطای تسهیلات به افرادی که دارای اقساط معوق و یا چک برگشتی در سامانه بانکی کشور باشند، مقدور نخواهد بود.</li><li data-v-7d0e09c8>اگر فرایند ارسال مدارک توسط متقاضی بیش از 30 روز به طول انجامد نیازمند اعتبارسنجی مجدد می باشد.</li></ul><br data-v-7d0e09c8> <b class="font-size-14" data-v-7d0e09c8>هزینه اعتبار سنجی: ${ssrInterpolate(unref(data).data)} هزار تومان </b></span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-7d0e09c8><input${ssrIncludeBooleanAttr(Array.isArray(unref(isAgreed)) ? ssrLooseContain(unref(isAgreed), null) : unref(isAgreed)) ? " checked" : ""} type="checkbox" class="form-check-input mx-1" data-v-7d0e09c8><label for="" class="font-size-12 mx-1" data-v-7d0e09c8>تمامی <a href="https://bayand.ir/terms" target="_blank" class="text-info" data-v-7d0e09c8>شرایط و ضوابط</a> سامانه را مطالعه نموده و با آنها موافقم.</label></div><div class="col-sm-12 my-2" data-v-7d0e09c8>`);
        if (!unref(hasCards)) {
          _push(`<div class="alert alert-warning mb-3" style="${ssrRenderStyle({ "font-size": "12px" })}" data-v-7d0e09c8> شما کارت ثبت شده‌ای ندارید. ابتدا کارت خود را ثبت کنید سپس اقدام به پرداخت نمایید. </div>`);
        } else {
          _push(`<div class="mb-3 d-flex" style="${ssrRenderStyle({ "font-size": "14px", "align-items": "center" })}" data-v-7d0e09c8><select class="form-select" data-v-7d0e09c8><option value="0" disabled data-v-7d0e09c8${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCardId)) ? ssrLooseContain(unref(selectedCardId), "0") : ssrLooseEqual(unref(selectedCardId), "0")) ? " selected" : ""}>لطفا کارت خود را انتخاب کنید</option><!--[-->`);
          ssrRenderList(unref(userCards), (card) => {
            _push(`<option${ssrRenderAttr("value", card.id)} data-v-7d0e09c8>${ssrInterpolate(card.bank_name)} - ${ssrInterpolate(card.card_num)}</option>`);
          });
          _push(`<!--]--></select><a href="#" style="${ssrRenderStyle({ "width": "130px", "text-align": "left" })}" data-v-7d0e09c8>+ افزودن کارت</a></div>`);
        }
        _push(`<button class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14"${ssrIncludeBooleanAttr(!unref(isAgreed) || unref(hasCards) && !unref(selectedCardId) || unref(isPaymentLoading)) ? " disabled" : ""} data-v-7d0e09c8>`);
        if (unref(isPaymentLoading)) {
          _push(`<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" data-v-7d0e09c8></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(` ${ssrInterpolate(unref(hasCards) ? unref(isPaymentLoading) ? "در حال انتقال به درگاه..." : "پرداخت" : "افزودن شماره کارت")}</button>`);
        if (unref(paymentError)) {
          _push(`<div class="alert alert-danger mt-3 text-center" data-v-7d0e09c8>${ssrInterpolate(unref(paymentError))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div></div></div></div></div>`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        "show-modal": unref(showAddCardModal),
        onCloseModal: ($event) => showAddCardModal.value = false,
        onCardAdded: handleCardAdded
      }, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Step1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7d0e09c8"]]);
export {
  Step1 as default
};
//# sourceMappingURL=step1-DgH2batx.js.map
