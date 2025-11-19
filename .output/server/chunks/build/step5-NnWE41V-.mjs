import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ref, withAsyncContext, reactive, watch, unref, useSSRContext } from 'vue';
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { useRoute, useRouter } from 'vue-router';
import { e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import _sfc_main$1 from './addCard-wZEmVJ6n.mjs';
import { DotLottieVue } from '@lottiefiles/dotlottie-vue';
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
import 'axios';

const _sfc_main = {
  __name: "step5",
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
    const showTrueStatus = ref(false);
    const isCreatingValidation = ref(false);
    const validationError = ref("");
    const duplicateRequestError = ref("");
    const userVerifiedStatus = ref(false);
    const changeStep = (step) => {
      emit("changeStep", step);
    };
    const emit = __emit;
    ref({
      status: "success",
      data: 45e3
    });
    const validationStatusText = ref("\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0634\u0645\u0627 \u0647\u0633\u062A\u06CC\u0645.");
    const requestStatus = ([__temp, __restore] = withAsyncContext(() => $fetch("/balon/getRequestStatus", {
      method: "get",
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    })), __temp = await __temp, __restore(), __temp);
    console.log(requestStatus);
    if (!requestStatus.data.is_verified) {
      validationError.value = "\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0634\u0645\u0627 \u0647\u0646\u0648\u0632 \u062A\u0627\u06CC\u06CC\u062F \u0646\u0634\u062F\u0647 \u0627\u0633\u062A. \u0644\u0637\u0641\u0627 \u0628\u0627 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F.";
    }
    if (requestStatus.data.is_reject) {
      validationError.value = "\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0634\u0645\u0627 \u0631\u062F \u0634\u062F\u0647 \u0627\u0633\u062A. \u0628\u0627 \u0645\u0631\u0627\u062C\u0639\u0647 \u0628\u0647 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0645\u062F\u0627\u0631\u06A9 \u062E\u0648\u062F \u0631\u0627 \u0645\u062C\u062F\u062F \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0646\u0645\u0627\u06CC\u06CC\u062F.";
    }
    if (requestStatus.data.status === "loan_filled") {
      showTrueStatus.value = true;
    } else if (requestStatus.data.status === "user_verified") {
      userVerifiedStatus.value = true;
      if (requestStatus.data.is_verified) {
        changeStep(6);
      }
    } else {
      const userValidationData = ([__temp, __restore] = withAsyncContext(() => $fetch("/balon/balonValidationRequest", {
        method: "post",
        baseURL: config.public.apiBaseUrl,
        headers: {
          authorization: `Bearer ${auth.getToken()}`
        }
      }).catch((error) => {
        validationError.value = "\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0632\u06CC\u0631\u0633\u0627\u062E\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F.";
        return { status: "error" };
      })), __temp = await __temp, __restore(), __temp);
      if ((userValidationData == null ? undefined : userValidationData.status) === "error" && (userValidationData == null ? undefined : userValidationData.message_code) === "duplicate_request") {
        duplicateRequestError.value = userValidationData.message;
      }
    }
    ref(false);
    const otp = reactive({
      codeArray: ["", "", "", "", ""],
      code: "",
      errorsVal: {
        code: ""
      }
    });
    ref(0);
    const userCards = ref([]);
    const hasCards = ref(false);
    const showAddCardModal = ref(false);
    const { data: cardsData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/user/cards", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$2murHF8Ukt")), __temp = await __temp, __restore(), __temp);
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
      }, "$nBsiAsHreq");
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
      if (reportStatus.status === "report_generated") {
        validationStatusText.value = "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0634\u0645\u0627 \u0647\u0633\u062A\u06CC\u0645.";
        const reportDetailsResponse = await $fetch("/balon/validationReportDetails", {
          method: "GET",
          baseURL: config.public.apiBaseUrl,
          headers: {
            authorization: `Bearer ${auth.getToken()}`
          }
        });
        reportDetails.value = reportDetailsResponse;
        isLoading.value = false;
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
      var _a;
      const _component_font_icon = _sfc_main$2;
      _push(`<!--[--><div class="row"><div class="col-sm-5"><div class="row"><div class="col-sm-11 my-2 mx-auto"><div class="row"><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 1) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 2) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u067E\u0631\u0648\u0646\u062F\u0647 </button></div><div class="col px-1 mb-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 5 }, { "btn-outline-light bg-white": __props.meta.step != 5 }], "btn border-1 mx-1 btn-sm font-size-10 h-100 w-100"])}">`);
      if (__props.meta.step == 5) {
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
      _push(` \u062B\u0628\u062A </button></div></div></div>`);
      if (isCreatingValidation.value) {
        _push(`<div class="col-sm-12 my-2 text-center d-flex align-items-center justify-content-center flex-column loadingStatus">`);
        _push(ssrRenderComponent(unref(DotLottieVue), {
          style: { "height": "400px", "width": "400px" },
          autoplay: "",
          loop: "",
          src: "https://lottie.host/397f1b2f-3d32-42bb-a0c1-b63eef06a5f9/9OTLnaDiRO.lottie"
        }, null, _parent));
        _push(`<span class="font-size-20 validationStatusText">\u062F\u0631 \u062D\u0627\u0644 \u0627\u06CC\u062C\u0627\u062F \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC</span></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!reportDetails.value && !isLoading.value && !isCreatingValidation.value && !validationError.value && !showTrueStatus.value) {
        _push(`<div class="col-sm-12 my-2 otpInput"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-center"><label class="my-2 my-3" for="number1" style="${ssrRenderStyle({ "text-align": "center" })}"><span>\u06A9\u062F \u0627\u0631\u0633\u0627\u0644 \u0634\u062F\u0647 \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 \u0645\u0648\u0628\u0627\u06CC\u0644 \u062E\u0648\u062F \u0631\u0627 \u062C\u0647\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC \u0628\u0627\u0646\u06A9 \u0648\u0627\u0631\u062F \u0646\u0645\u0627\u06CC\u06CC\u062F.</span></label></div><div class="col-sm-12 m-auto"><div class="row" style="${ssrRenderStyle({ "direction": "ltr" })}"><div class="col p-0 d-flex align-items-center justify-content-center"><input id="number1"${ssrRenderAttr("value", otp.codeArray[0])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number2"${ssrRenderAttr("value", otp.codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number3"${ssrRenderAttr("value", otp.codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number4"${ssrRenderAttr("value", otp.codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"><input id="number5"${ssrRenderAttr("value", otp.codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number"></div></div></div></div>`);
        if (otp.errorsVal.code !== "") {
          _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(otp.errorsVal.code)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        if (duplicateRequestError.value) {
          _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(duplicateRequestError.value)} . \u0628\u0627 \u067E\u0634\u062A\u06CC\u0627\u0646\u06CC \u062A\u0645\u0627\u0633 \u0628\u06AF\u06CC\u0631\u06CC\u062F </span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 mt-3"><button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"${ssrIncludeBooleanAttr(otp.code.length !== 5) ? " disabled" : ""}> \u062A\u0627\u06CC\u06CC\u062F \u06A9\u062F </button></div></div>`);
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
        _push(`<span class="font-size-20 validationStatusText">${ssrInterpolate(validationStatusText.value)}</span><button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"> \u0628\u0647 \u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC </button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!isLoading.value) {
        _push(`<div class="col-sm-12 my-2 trueStatus"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0646\u062A\u06CC\u062C\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0627\u0646\u06A9</h5></div><div class="card-body"><div class="row">`);
        if (showTrueStatus.value) {
          _push(`<div class="col-sm-12 my-2"><div class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#00C853",
            name: "info-circle",
            size: "25",
            type: "regular"
          }, null, _parent));
          _push(`<span class="font-size-12" style="${ssrRenderStyle({ "padding-right": "1rem" })}">\u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F \u0648 \u0634\u0645\u0627 \u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0644\u0627\u0632\u0645 \u062C\u0647\u062A \u062F\u0631\u06CC\u0627\u0641\u062A \u062A\u0633\u0647\u06CC\u0644\u0627\u062A \u0631\u0627 \u062F\u0627\u0631\u0627 \u0647\u0633\u062A\u06CC\u062F.\u067E\u0633 \u0627\u0632 \u0628\u0631\u0631\u0633\u06CC \u0645\u062F\u0627\u0631\u06A9 \u0634\u0645\u0627 \u062A\u0648\u0633\u0637 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u0627\u0646 \u0628\u0647 \u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0628\u0647 \u0645\u0631\u062D\u0644\u0647 \u0628\u0639\u062F \u0647\u062F\u0627\u06CC\u062A \u062E\u0648\u0627\u0647\u06CC\u062F \u0634\u062F \u06A9\u0647 \u0645\u06CC \u0628\u0627\u06CC\u0633\u062A \u062A\u0635\u0648\u06CC\u0631 \u0686\u06A9 \u062E\u0648\u062F \u0631\u0627 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0646\u0645\u0627\u06CC\u06CC\u062F.</span></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (userVerifiedStatus.value) {
          _push(`<div class="col-sm-12 my-2"><div class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#00C853",
            name: "info-circle",
            size: "25",
            type: "regular"
          }, null, _parent));
          _push(`<span class="font-size-12" style="${ssrRenderStyle({ "padding-right": "1rem" })}">\u0645\u062F\u0627\u0631\u06A9 \u0634\u0645\u0627 \u0628\u0631\u0631\u0633\u06CC \u0648 \u062A\u0627\u06CC\u06CC\u062F \u06AF\u0631\u062F\u06CC\u062F. \u0628\u0639\u062F \u0627\u0632 \u062A\u0627\u06CC\u06CC\u062F \u0633\u0637\u062D \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0634\u0645\u0627 \u0628\u0647 \u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0628\u0647 \u0645\u0631\u062D\u0644\u0647 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0686\u06A9 \u0647\u062F\u0627\u06CC\u062A \u062E\u0648\u0627\u0647\u06CC\u062F \u0634\u062F.</span></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (validationError.value) {
          _push(`<div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-center justify-content-between p-4" role="alert"><div class="col-sm-07">`);
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#FFA000",
            name: "info-circle",
            size: "25",
            type: "regular"
          }, null, _parent));
          _push(`<span class="px-3 font-size-12">${ssrInterpolate(validationError.value)}</span></div>`);
          if (unref(requestStatus).data.is_reject) {
            _push(`<div class="col-sm-05"><div class="${ssrRenderClass([{ "w-100": (_a = _ctx.$windowSize) == null ? undefined : _a.widthCheck(["xs"]) }])}"><button class="btn btn-primary btn-sm badge py-1 font-size-12 d-blcok w-100">\u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A</button></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div></div>`);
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
        _push(`<span class="px-3 font-size-12">\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0634\u0645\u0627 \u0641\u0627\u0642\u062F \u0634\u0631\u0627\u06CC\u0637 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u06CC\u0646 \u0648\u0627\u0645 \u0627\u0633\u062A.</span></div><div><button class="btn btn-primary btn-sm py-2 font-size-12">\u0645\u0634\u0627\u0647\u062F\u0647 \u0648\u0627\u0645 \u0647\u0627</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!isLoading.value && reportDetails.value && reportDetails.value.response.confirm === 0) {
        _push(`<div class="col-sm-12 my-2"><div class="card border-1"><div class="card-body"><ul class="list-group p-0"><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>\u062D\u062F\u0627\u0642\u0644 \u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632</span><span class="fw-bold">C</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-0 rounded-0"><span>\u0631\u062A\u0628\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u0634\u0645\u0627</span><div><span class="fw-bold mx-1">${ssrInterpolate(reportDetails.value.response.rank)}</span></div></li></ul></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step5.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=step5-NnWE41V-.mjs.map
