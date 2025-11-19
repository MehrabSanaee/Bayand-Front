import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { ref, computed, reactive, unref, useSSRContext } from 'vue';
import { e as useAuthStore } from './server.mjs';
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrInterpolate, ssrLooseEqual, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
  __name: "step7",
  __ssrInlineRender: true,
  props: {
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  setup(__props, { emit: __emit }) {
    useAuthStore();
    const isSubmitted = ref(false);
    const showContractError = ref(false);
    ref(1);
    const confirmData1 = ref(false);
    const confirmData2 = ref(false);
    const confirmData3 = ref(false);
    const confirmData4 = ref(false);
    const sendType = ref(false);
    const submitDisable = computed(() => !(confirmData1.value && confirmData2.value && confirmData3.value && confirmData4.value && sendType.value));
    const checkSerial = ref("");
    const otp = reactive({
      codeArray: ["", "", "", "", ""],
      code: "",
      errorsVal: {
        code: ""
      }
    });
    const countdown = ref(120);
    const canResend = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<!--[--><div class="row" data-v-a0570135><div class="col-sm-12" data-v-a0570135><div class="row" data-v-a0570135><div class="col-sm-5 my-2" data-v-a0570135><div class="row" data-v-a0570135><div class="col px-1" data-v-a0570135><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-a0570135>`);
      if (__props.meta.step == 1) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div><div class="col px-1" data-v-a0570135><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-a0570135>`);
      if (__props.meta.step == 2) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u067E\u0631\u0648\u0646\u062F\u0647 </button></div><div class="col px-1" data-v-a0570135><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 3 }, { "btn-outline-light bg-white": __props.meta.step != 3 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-a0570135>`);
      if (__props.meta.step == 3) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC </button></div><div class="col px-1" data-v-a0570135><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 7 }, { "btn-outline-light bg-white": __props.meta.step != 7 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-a0570135>`);
      if (__props.meta.step == 7) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` \u062B\u0628\u062A </button></div></div></div>`);
      if (unref(isSubmitted)) {
        _push(`<div class="col-sm-12 my-2" data-v-a0570135><div class="alert alert-success border-0 p-3" role="alert" data-v-a0570135>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#00C853",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-13" data-v-a0570135>\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0631\u0633\u0627\u0644\u06CC \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F. \u0628\u06CC\u0646 \u06CC\u06A9 \u062A\u0627 \u062D\u062F\u0627\u06A9\u062B\u0631 2 \u0631\u0648\u0632 \u0622\u06CC\u0646\u062F\u0647 \u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0634\u0645\u0627 \u0628\u0631\u0631\u0633\u06CC \u0648 \u0646\u062A\u06CC\u062C\u0647 \u0627\u0639\u0644\u0627\u0645 \u062E\u0648\u0627\u0647\u062F \u0634\u062F.</span></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!unref(isSubmitted)) {
        _push(`<!--[--><div class="col-sm-12 my-2" data-v-a0570135><div class="alert alert-warning border-0 p-3" role="alert" data-v-a0570135>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "rgb(84.4, 18.8, 18.8)",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-13" data-v-a0570135>\u0645\u062A\u0642\u0627\u0636\u06CC \u0645\u062D\u062A\u0631\u0645 \u067E\u0633 \u0627\u0632 \u0627\u0645\u0636\u0627\u06CC \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0648 \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0646\u0633\u0628\u062A \u0628\u0647 \u0627\u0631\u0633\u0627\u0644 \u0627\u0635\u0644 \u0686\u06A9 \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647 \u0648 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0627\u0642\u062F\u0627\u0645 \u0646\u0645\u0627\u06CC\u06CC\u062F</span></div></div><div class="col-sm-12 my-2" data-v-a0570135><div class="alert alert-info border-0 p-3" role="alert" data-v-a0570135>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#03A9F4",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-13" data-v-a0570135> \u0644\u0637\u0641\u0627 \u067E\u0633 \u0627\u0632 \u0628\u0631\u0631\u0633\u06CC \u0645\u0648\u0627\u0631\u062F \u0630\u06CC\u0644 \u0646\u0633\u0628\u062A \u0628\u0647 \u062A\u0627\u06CC\u06CC\u062F \u0645\u062F\u0627\u0631\u06A9 \u0627\u0642\u062F\u0627\u0645 \u0646\u0645\u0627\u06CC\u06CC\u062F. </span></div></div>`);
        if (unref(showContractError)) {
          _push(`<div class="col-sm-12 my-2" data-v-a0570135><div class="alert alert-danger border-0 p-3" role="alert" data-v-a0570135>`);
          _push(ssrRenderComponent(_component_font_icon, {
            color: "rgb(84.4, 18.8, 18.8)",
            name: "info-circle",
            size: "25",
            type: "regular"
          }, null, _parent));
          _push(`<span class="px-3 font-size-13" data-v-a0570135>\u062E\u0637\u0627 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0642\u0631\u0627\u0631\u062F\u0627\u062F</span></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-6 my-2" data-v-a0570135><div class="card border-primary" style="${ssrRenderStyle({ "height": "100%" })}" data-v-a0570135><div class="card-header py-3 d-flex align-items-center justify-content-between" data-v-a0570135><h5 class="fw-bold" data-v-a0570135>\u062A\u0627\u06CC\u06CC\u062F \u0627\u0637\u0644\u0627\u0639\u0627\u062A</h5></div><div class="card-body" data-v-a0570135><div class="row" data-v-a0570135><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-a0570135><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData1)) ? ssrLooseContain(unref(confirmData1), null) : unref(confirmData1)) ? " checked" : ""} class="form-check-input mx-1" data-v-a0570135><label for="" class="font-size-14 mx-1" data-v-a0570135>\u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u0644\u0648\u0646 \u0631\u0627 \u0645\u0637\u0627\u0644\u0639\u0647 \u06A9\u0631\u062F\u0647 \u0627\u0645 \u0648 \u0645\u0648\u0631\u062F \u062A\u0627\u06CC\u06CC\u062F \u0627\u0633\u062A</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-a0570135><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData2)) ? ssrLooseContain(unref(confirmData2), null) : unref(confirmData2)) ? " checked" : ""} class="form-check-input mx-1" data-v-a0570135><label for="" class="font-size-14 mx-1" data-v-a0570135>\u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u06CC\u0646\u062F \u0631\u0627 \u0645\u0637\u0627\u0644\u0639\u0647 \u06A9\u0631\u062F\u0647 \u0627\u0645 \u0648 \u0645\u0648\u0631\u062F \u062A\u0627\u06CC\u06CC\u062F \u0627\u0633\u062A</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-a0570135><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData3)) ? ssrLooseContain(unref(confirmData3), null) : unref(confirmData3)) ? " checked" : ""} class="form-check-input mx-1" data-v-a0570135><label for="" class="font-size-14 mx-1" data-v-a0570135>\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0627\u0631\u062F \u0634\u062F\u0647 \u0631\u0627 \u062A\u0627\u06CC\u06CC\u062F \u0645\u06CC\u200C\u06A9\u0646\u0645.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-a0570135><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData4)) ? ssrLooseContain(unref(confirmData4), null) : unref(confirmData4)) ? " checked" : ""} class="form-check-input mx-1" data-v-a0570135><label for="" class="font-size-14 mx-1" data-v-a0570135>\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u062E\u0648\u062F \u0631\u0627 \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 ${ssrInterpolate(unref(checkSerial))} \u062B\u0628\u062A \u06A9\u0631\u062F\u0647\u200C\u0627\u0645.</label></div></div></div></div></div><div class="col-sm-6 my-2" data-v-a0570135><div class="card border-primary" style="${ssrRenderStyle({ "height": "100%" })}" data-v-a0570135><div class="card-header py-3 d-flex align-items-center justify-content-between" data-v-a0570135><h5 class="fw-bold" data-v-a0570135>\u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9</h5></div><div class="card-body" data-v-a0570135><div class="row" data-v-a0570135><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-a0570135><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(sendType), "vendor")) ? " checked" : ""} value="vendor" name="sendType" class="form-check-input mx-1" data-v-a0570135><label for="" class="font-size-14 mx-1" data-v-a0570135>\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u062E\u0648\u062F \u0631\u0627 \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 ${ssrInterpolate(unref(checkSerial))} \u062D\u0636\u0648\u0631\u0627 \u062A\u062D\u0648\u06CC\u0644 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u062F\u0627\u062F\u0647 \u0627\u0645.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-a0570135><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(sendType), "office")) ? " checked" : ""} value="office" name="sendType" class="form-check-input mx-1" data-v-a0570135><label for="" class="font-size-14 mx-1" data-v-a0570135>\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u062E\u0648\u062F \u0631\u0627 \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 ${ssrInterpolate(unref(checkSerial))} \u062D\u0636\u0648\u0631\u0627 \u062A\u062D\u0648\u06CC\u0644 \u062F\u0641\u062A\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0628\u0627\u06CC\u0646\u062F \u062F\u0627\u062F\u0647 \u0627\u0645.</label></div></div></div></div></div><div class="col-sm-12 my-2" data-v-a0570135><div class="row w-100 align-items-center justify-content-between" data-v-a0570135><div class="col-sm-6 d-flex" data-v-a0570135><button class="btn btn-outline-light w-100 py-3" style="${ssrRenderStyle({ "line-height": "1", "margin-left": "10px" })}" data-v-a0570135> \u062F\u0627\u0646\u0644\u0648\u062F \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u06CC\u0646\u062F </button><button class="btn btn-outline-light w-100 py-3" style="${ssrRenderStyle({ "line-height": "1" })}" data-v-a0570135> \u062F\u0627\u0646\u0644\u0648\u062F \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0628\u0627\u0644\u0648\u0646 </button></div><div class="col-sm-3" data-v-a0570135><button${ssrIncludeBooleanAttr(unref(submitDisable)) ? " disabled" : ""} class="btn btn-primary btn-lg py-2 d-block w-100" data-v-a0570135>\u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A</button></div></div></div><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div><div class="modal fade" id="otpModal" tabindex="-1" aria-labelledby="otpModalLabel" aria-hidden="true" data-v-a0570135><div class="modal-dialog" data-v-a0570135><div class="modal-content" data-v-a0570135><div class="modal-header" data-v-a0570135><h5 class="modal-title" id="otpModalLabel" data-v-a0570135>\u0627\u0645\u0636\u0627\u06CC \u0642\u0631\u0627\u0631\u062F\u0627\u062F</h5></div><div class="modal-body" data-v-a0570135><div class="form-group" data-v-a0570135><label for="otpInput" class="form-label" data-v-a0570135>\u0644\u0637\u0641\u0627 \u06A9\u062F OTP \u0627\u0631\u0633\u0627\u0644 \u0634\u062F\u0647 \u0631\u0627 \u062C\u0647\u062A \u0627\u0645\u0636\u0627\u06CC \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F</label><div class="row" style="${ssrRenderStyle({ "direction": "ltr" })}" data-v-a0570135><div class="col p-0 d-flex align-items-center justify-content-center" data-v-a0570135><input id="number1"${ssrRenderAttr("value", unref(otp).codeArray[0])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number" data-v-a0570135><input id="number2"${ssrRenderAttr("value", unref(otp).codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number" data-v-a0570135><input id="number3"${ssrRenderAttr("value", unref(otp).codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number" data-v-a0570135><input id="number4"${ssrRenderAttr("value", unref(otp).codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number" data-v-a0570135><input id="number5"${ssrRenderAttr("value", unref(otp).codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-50-px h-50-px" style="${ssrRenderStyle({ "margin-left": "10px" })}" maxlength="1" type="number" data-v-a0570135></div></div></div>`);
      if (unref(otp).errorsVal.code !== "") {
        _push(`<div class="col-sm-12" data-v-a0570135><span class="invalid-feedback text-justify d-block" data-v-a0570135><i class="fa fa-info-circle" data-v-a0570135></i> ${ssrInterpolate(unref(otp).errorsVal.code)}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="modal-footer" data-v-a0570135><div class="d-flex align-items-center gap-2 w-100" data-v-a0570135><button class="btn btn-primary btn-lg fw-bold flex-grow-1 rounded"${ssrIncludeBooleanAttr(unref(otp).code.length !== 5) ? " disabled" : ""} data-v-a0570135> \u062A\u0627\u06CC\u06CC\u062F \u06A9\u062F </button><div class="d-flex align-items-center gap-2" data-v-a0570135>`);
      if (!unref(canResend)) {
        _push(`<button class="btn btn-outline-primary btn-lg fw-bold rounded" style="${ssrRenderStyle({ "padding-left": "50px", "padding-right": "50px" })}" disabled data-v-a0570135>${ssrInterpolate(Math.floor(unref(countdown) / 60))}:${ssrInterpolate((unref(countdown) % 60).toString().padStart(2, "0"))}</button>`);
      } else {
        _push(`<button class="btn btn-outline-primary btn-lg fw-bold rounded" data-v-a0570135> \u0627\u0631\u0633\u0627\u0644 \u0645\u062C\u062F\u062F \u06A9\u062F </button>`);
      }
      _push(`</div></div></div></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step7.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const Step7 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a0570135"]]);

export { Step7 as default };
//# sourceMappingURL=step7-BNvG5FBv.mjs.map
