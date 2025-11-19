import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { ref, withAsyncContext, reactive, watch, unref, useSSRContext } from "vue";
import { e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { useRoute, useRouter } from "vue-router";
import "destr";
import "klona";
import "devalue";
import "defu";
import "#internal/nuxt/paths";
import _sfc_main$1 from "./addCard-wZEmVJ6n.js";
import { DotLottieVue } from "@lottiefiles/dotlottie-vue";
import "ofetch";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "radix3";
import "ufo";
import "@vue/devtools-api";
import "cookie-es";
import "ohash";
import "axios";
const _sfc_main = {
  __name: "step2",
  __ssrInlineRender: true,
  props: {
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const route = useRoute();
    useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    ref(route.query.id);
    ref();
    const isLoading = ref(false);
    ref(true);
    const reportDetails = ref(null);
    const isCreatingValidation = ref(false);
    const validationError = ref("");
    ref({
      status: "success",
      data: 45e3
    });
    const validationStatusText = ref("درخواست شما در صف پردازش قرار گرفت.");
    [__temp, __restore] = withAsyncContext(() => $fetch("/balon/createValidationRequest", {
      method: "GET",
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }).catch((error) => {
      validationError.value = "ارتباط با زیرساخت اعتبارسنجی برقرار نشد. شما می توانید ادامه فرآیند دریافت وام را طی کنید.";
      return { status: "error" };
    })), __temp = await __temp, __restore(), __temp;
    ref(false);
    const otp = reactive({
      codeArray: ["", "", "", "", ""],
      code: "",
      errorsVal: {
        code: ""
      }
    });
    const countdown = ref(120);
    const canResend = ref(false);
    ref(0);
    const userCards = ref([]);
    const hasCards = ref(false);
    const showAddCardModal = ref(false);
    const { data: cardsData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/user/cards", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$6s1wdbyy3R")), __temp = await __temp, __restore(), __temp);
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
      }, "$JbMkOoRZcp");
      if (newCardsData.value && newCardsData.value.length > 0) {
        userCards.value = newCardsData.value;
        hasCards.value = true;
      }
    };
    const checkStatus = async () => {
      isLoading.value = true;
      const reportStatus = await $fetch("/balon/validationStatus", {
        method: "GET",
        baseURL: config.public.apiBaseUrl,
        headers: {
          authorization: `Bearer ${auth.getToken()}`
        }
      });
      console.log(reportStatus);
      if (reportStatus.status === "report_generated") {
        validationStatusText.value = "در حال بررسی اطلاعات اعتبارسنجی شما هستیم.";
        const reportDetailsResponse = await $fetch("/balon/validationReportDetails", {
          method: "GET",
          baseURL: config.public.apiBaseUrl,
          headers: {
            authorization: `Bearer ${auth.getToken()}`
          }
        });
        reportDetails.value = reportDetailsResponse;
        isLoading.value = false;
        console.log(reportDetailsResponse);
      }
    };
    watch([isLoading, reportDetails], ([newIsLoading, newReportDetails]) => {
      if (newIsLoading && !newReportDetails) {
        setTimeout(() => {
          checkStatus();
        }, 5e3);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      _push(`<!--[--><div class="row"><div class="col-sm-5"><div class="row"><div class="col-sm-11 my-2 mx-auto"><div class="row"><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 2) {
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
      _push(` پرونده </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 3) {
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
      _push(` ثبت </button></div></div></div>`);
      if (isCreatingValidation.value) {
        _push(`<div class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">`);
        _push(ssrRenderComponent(unref(DotLottieVue), {
          style: { "height": "400px", "width": "400px" },
          autoplay: "",
          loop: "",
          src: "https://lottie.host/397f1b2f-3d32-42bb-a0c1-b63eef06a5f9/9OTLnaDiRO.lottie"
        }, null, _parent));
        _push(`<span class="font-size-20 validationStatusText">در حال ایجاد درخواست اعتبار سنجی</span></div>`);
      } else {
        _push(`<!---->`);
      }
      if (validationError.value) {
        _push(`<div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-center justify-content-between p-4" role="alert"><div>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#FFA000",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-12">${ssrInterpolate(validationError.value)}</span></div><div><button class="btn btn-primary btn-sm py-2 font-size-12">ادامه فرآیند</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!reportDetails.value && !isLoading.value && !isCreatingValidation.value && !validationError.value) {
        _push(`<div class="col-sm-12 my-2 otpInput"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-center"><label class="my-2 my-3" for="number1"><span>کد ارسال شده به شماره موبایل خود را جهت اعتبار سنجی وارد نمایید</span></label></div><div class="col-sm-12 m-auto"><div class="row" style="${ssrRenderStyle({ "direction": "ltr" })}"><div class="col p-0 d-flex align-items-center justify-content-center"><input id="number1"${ssrRenderAttr("value", otp.codeArray[0])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number2"${ssrRenderAttr("value", otp.codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number3"${ssrRenderAttr("value", otp.codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number4"${ssrRenderAttr("value", otp.codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number5"${ssrRenderAttr("value", otp.codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"></div></div></div></div>`);
        if (otp.errorsVal.code !== "") {
          _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(otp.errorsVal.code)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 mt-3"><div class="d-flex align-items-center gap-2"><button class="btn btn-primary btn-lg fw-bold flex-grow-1 rounded"${ssrIncludeBooleanAttr(otp.code.length !== 5) ? " disabled" : ""}> تایید کد </button><div class="d-flex align-items-center gap-2">`);
        if (!canResend.value) {
          _push(`<button class="btn btn-outline-primary btn-lg fw-bold rounded" style="${ssrRenderStyle({ "padding-left": "50px", "padding-right": "50px" })}" disabled>${ssrInterpolate(Math.floor(countdown.value / 60))}:${ssrInterpolate((countdown.value % 60).toString().padStart(2, "0"))}</button>`);
        } else {
          _push(`<button class="btn btn-outline-primary btn-lg fw-bold rounded"> ارسال مجدد کد </button>`);
        }
        _push(`</div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (isLoading.value && !reportDetails.value) {
        _push(`<div class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">`);
        _push(ssrRenderComponent(unref(DotLottieVue), {
          style: { "height": "400px", "width": "400px" },
          autoplay: "",
          loop: "",
          src: "https://lottie.host/397f1b2f-3d32-42bb-a0c1-b63eef06a5f9/9OTLnaDiRO.lottie"
        }, null, _parent));
        _push(`<span class="font-size-20 validationStatusText">${ssrInterpolate(validationStatusText.value)}</span><button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"> به روزرسانی </button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!isLoading.value && reportDetails.value && reportDetails.value.response.confirm === 1) {
        _push(`<div class="col-sm-12 my-2 trueStatus"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">نتیجه اعتبارسنجی</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#00C853",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="font-size-12" style="${ssrRenderStyle({ "padding-right": "1rem" })}">اعتبار سنجی شما با موفقیت انجام شد و شما رتبه اعتباری اولیه لازم جهت دریافت تسهیلات را دارا هستید.بعد از بارگذاری مدارک، درخواست شما توسط بانک بررسی خواهد شد و مورد اعتبارسنجی بانک قرار خواهید گرفت.</span></div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"> بارگذاری مدارک </button></div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!isLoading.value && reportDetails.value && reportDetails.value.response.confirm === 0) {
        _push(`<div class="col-sm-12 my-2"><div class="alert alert-danger border-0 d-flex align-items-center justify-content-between p-4" role="alert"><div>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "red",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-12">رتبه اعتباری شما فاقد شرایط دریافت این وام است.</span></div><div><button class="btn btn-primary btn-sm py-2 font-size-12">مشاهده وام ها</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!isLoading.value && reportDetails.value && reportDetails.value.response.confirm === 0) {
        _push(`<div class="col-sm-12 my-2"><div class="card border-1"><div class="card-body"><ul class="list-group p-0"><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>حداقل رتبه اعتباری مورد نیاز</span><span class="fw-bold">C</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-0 rounded-0"><span>رتبه اعتباری شما</span><div><span class="fw-bold mx-1">${ssrInterpolate(reportDetails.value.response.rank)}</span></div></li></ul></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        "show-modal": showAddCardModal.value,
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step2.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=step2-CRzNOz1V.js.map
