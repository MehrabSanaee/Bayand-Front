import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ref, withAsyncContext, reactive, unref, useSSRContext } from "vue";
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList } from "vue/server-renderer";
import { useRoute } from "vue-router";
import { e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import "destr";
import "klona";
import "devalue";
import "defu";
import "#internal/nuxt/paths";
import _sfc_main$1 from "./addCard-vouWxadL.js";
import "ohash";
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
import "axios";
const _sfc_main = {
  __name: "step3",
  __ssrInlineRender: true,
  props: {
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const route = useRoute();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const loanId = ref(route.query.id);
    const validationData = ref();
    const changeStep = (step) => {
      emit("changeStep", step);
    };
    const emit = __emit;
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/loanRequest/infCost", {
      method: "POST",
      body: { loanId: loanId.value },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$ND17yvo5QL")), __temp = await __temp, __restore(), __temp);
    const userValidationData = ([__temp, __restore] = withAsyncContext(() => $fetch("/loan/loanRequest/userValidationData", {
      method: "GET",
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    })), __temp = await __temp, __restore(), __temp);
    if (userValidationData) {
      if (userValidationData.status === "success") {
        validationData.value = userValidationData;
        if (userValidationData.infrastructure_cost_pay === 1) {
          changeStep(4);
        }
      } else if (userValidationData.status === "error") {
        validationData.value = userValidationData;
      }
    }
    const agree = ref(false);
    const otp = reactive({
      codeArray: ["", "", "", "", ""],
      code: "",
      errorsVal: {
        code: ""
      }
    });
    const selectedCardId = ref(0);
    const userCards = ref([]);
    const hasCards = ref(false);
    const showAddCardModal = ref(false);
    const { data: cardsData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/user/cards", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$HR36RrTf1a")), __temp = await __temp, __restore(), __temp);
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
      }, "$STIH9TY4tq");
      if (newCardsData.value && newCardsData.value.length > 0) {
        userCards.value = newCardsData.value;
        hasCards.value = true;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      _push(`<!--[--><div class="row"><div class="col-sm-5"><div class="row"><div class="col-sm-11 my-2 mx-auto"><div class="row"><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 1) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 1- درخواست </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 3) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 2 - اعتبارسنجی </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 4) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 3 - مدارک </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 5 }, { "btn-outline-light bg-white": __props.meta.step != 5 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 5) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 4 - ثبت </button></div></div></div>`);
      if (!validationData.value) {
        _push(`<div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-center"><label class="my-2 my-3" for="number1"><span>کد ارسال شده به شماره موبایل خود را جهت اعتبار سنجی وارد نمایید</span></label></div><div class="col-sm-12 m-auto"><div class="row" style="${ssrRenderStyle({ "direction": "ltr" })}"><div class="col p-0 d-flex align-items-center justify-content-center"><input id="number1"${ssrRenderAttr("value", otp.codeArray[0])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col p-0 d-flex align-items-center justify-content-center"><input id="number2"${ssrRenderAttr("value", otp.codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col p-0 d-flex align-items-center justify-content-center"><input id="number3"${ssrRenderAttr("value", otp.codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col p-0 d-flex align-items-center justify-content-center"><input id="number4"${ssrRenderAttr("value", otp.codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number5"${ssrRenderAttr("value", otp.codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div></div></div></div>`);
        if (otp.errorsVal.code !== "") {
          _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(otp.errorsVal.code)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 mt-3"><button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"${ssrIncludeBooleanAttr(otp.code.length !== 5) ? " disabled" : ""}> تایید کد فعالسازی </button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (validationData.value && validationData.value.status === "success") {
        _push(`<div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">پرداخت هزینه زیرساخت</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-success border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#00C853",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="font-size-12" style="${ssrRenderStyle({ "padding-right": "1rem" })}">اعتبار سنجی شما با موفقیت انجام شد و شما رتبه اعتباری لازم جهت دریافت تسهیلات را دارا هستید. بعد از پرداخت هزینه زیر ساخت (${ssrInterpolate(_ctx.$helper.getCurrency(unref(data).data))} ریال) و تکمیل مدارک، اعتبار به شما تعلق خواهد گرفت.</span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input${ssrIncludeBooleanAttr(Array.isArray(agree.value) ? ssrLooseContain(agree.value, null) : agree.value) ? " checked" : ""} type="checkbox" class="form-check-input mx-1"><label for="" class="font-size-12 mx-1">تمامی <a href="https://bayand.ir/terms" target="_blank" class="text-info">شرایط و ضوابط</a> سامانه را مطالعه نموده و با آنها موافقم.</label></div><div class="col-sm-12 my-2">`);
        if (!hasCards.value) {
          _push(`<div class="alert alert-warning mb-3" style="${ssrRenderStyle({ "font-size": "12px" })}"> شما کارت ثبت شده‌ای ندارید. ابتدا کارت خود را ثبت کنید سپس اقدام به پرداخت نمایید. </div>`);
        } else {
          _push(`<div class="mb-3 d-flex" style="${ssrRenderStyle({ "font-size": "14px", "align-items": "center" })}"><select class="form-select"><option value="0" disabled${ssrIncludeBooleanAttr(Array.isArray(selectedCardId.value) ? ssrLooseContain(selectedCardId.value, "0") : ssrLooseEqual(selectedCardId.value, "0")) ? " selected" : ""}>لطفا کارت خود را انتخاب کنید</option><!--[-->`);
          ssrRenderList(userCards.value, (card) => {
            _push(`<option${ssrRenderAttr("value", card.id)}>${ssrInterpolate(card.bank_name)} - ${ssrInterpolate(card.card_num)}</option>`);
          });
          _push(`<!--]--></select><a href="#" style="${ssrRenderStyle({ "width": "130px", "text-align": "left" })}">+ افزودن کارت</a></div>`);
        }
        _push(`<button class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14"${ssrIncludeBooleanAttr(!agree.value || hasCards.value && !selectedCardId.value) ? " disabled" : ""}>${ssrInterpolate(hasCards.value ? "پرداخت" : "افزودن شماره کارت")}</button></div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (validationData.value && validationData.value.status === "error") {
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
      if (validationData.value && validationData.value.status === "error") {
        _push(`<div class="col-sm-12 my-2"><div class="card border-1"><div class="card-body"><ul class="list-group p-0"><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-bottom border-0 rounded-0"><span>حداقل رتبه اعتباری مورد نیاز</span><span class="fw-bold">A</span></li><li class="list-group-item d-flex align-items-center justify-content-between font-size-12 border-1 border-0 rounded-0"><span>رتبه اعتباری شما</span><div><button class="btn btn-sm font-size-12 btn-outline-primary mx-1 py-0">دانلود فایل</button><span class="fw-bold mx-1">C</span></div></li></ul></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/steps/step3.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=step3-DF4aRwAc.js.map
