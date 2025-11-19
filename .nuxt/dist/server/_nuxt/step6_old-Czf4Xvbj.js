import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { ref, computed, mergeProps, unref, useSSRContext } from "vue";
import "hookable";
import { e as useAuthStore } from "../server.mjs";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrInterpolate, ssrLooseEqual } from "vue/server-renderer";
import "ofetch";
import "#internal/nuxt/paths";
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
  __name: "step6_old",
  __ssrInlineRender: true,
  props: {
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  setup(__props, { emit: __emit }) {
    useAuthStore();
    ref(1);
    const confirmData1 = ref(false);
    const confirmData2 = ref(false);
    const confirmData3 = ref(false);
    const sendType = ref(false);
    const submitDisable = computed(() => !(confirmData1.value && confirmData2.value && confirmData3.value && sendType.value));
    const checkSerial = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-12"><div class="row"><div class="col-sm-5 my-2"><div class="row"><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 1) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 1- درخواست </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 2) {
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
      _push(` 4 - ثبت </button></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 p-3" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "rgb(84.4, 18.8, 18.8)",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-13">متقاضی محترم پس از امضای قرارداد و ثبت درخواست نسبت به ارسال اصل چک تایید شده و قرارداد اقدام نمایید</span></div></div><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">تایید اطلاعات</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-info border-0 p-3" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-13"> لطفا پس از بررسی موارد ذیل نسبت به دریافت و امضای قرارداد اقدام نمایید. </span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData1)) ? ssrLooseContain(unref(confirmData1), null) : unref(confirmData1)) ? " checked" : ""} class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">اطلاعات وارد شده را تایید می‌کنم.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData2)) ? ssrLooseContain(unref(confirmData2), null) : unref(confirmData2)) ? " checked" : ""} class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">قرارداد را دریافت کرده و تایید می‌کنم.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData3)) ? ssrLooseContain(unref(confirmData3), null) : unref(confirmData3)) ? " checked" : ""} class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">چک صیادی به شماره ${ssrInterpolate(unref(checkSerial))} خود را ثبت کرده‌ام.</label></div></div></div></div></div><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">ارسال مدارک</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(sendType), "vendor")) ? " checked" : ""} value="vendor" name="sendType" class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">چک صیادی به شماره ${ssrInterpolate(unref(checkSerial))} و قرارداد امضا شده خود را حضورا تحویل فروشگاه فلان داده و رسید دریافت کرده‌ام.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(sendType), "office")) ? " checked" : ""} value="office" name="sendType" class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">چک صیادی به شماره ${ssrInterpolate(unref(checkSerial))} و قرارداد خود را حضورا تحویل دفتر مرکزی بایند داده و رسید دریافت کرده‌ام.</label></div></div></div></div></div><div class="col-sm-12 my-2"><div class="row w-100 align-items-center justify-content-end"><div class="col-sm-2"><button class="btn btn-outline-primary btn-lg py-2 mx-2 d-block w-100">دانلود قرارداد</button></div><div class="col-sm-2"><button${ssrIncludeBooleanAttr(unref(submitDisable)) ? " disabled" : ""} class="btn btn-primary btn-lg py-2 mx-2 d-block w-100">ثبت درخواست</button></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step6_old.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=step6_old-Czf4Xvbj.js.map
