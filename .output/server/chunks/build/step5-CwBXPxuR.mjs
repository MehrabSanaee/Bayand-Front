import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { e as useAuthStore } from './server.mjs';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrInterpolate, ssrLooseEqual } from 'vue/server-renderer';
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
  __name: "step5",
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
      _push(` 1- \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 2) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 2 - \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 4) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 3 - \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9 </button></div><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 5 }, { "btn-outline-light bg-white": __props.meta.step != 5 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
      if (__props.meta.step == 5) {
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#3022BB",
          name: "check-circle",
          size: "20"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(` 4 - \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div></div></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 p-3" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "rgb(84.4, 18.8, 18.8)",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-13">\u0645\u062A\u0642\u0627\u0636\u06CC \u0645\u062D\u062A\u0631\u0645 \u067E\u0633 \u0627\u0632 \u0627\u0645\u0636\u0627\u06CC \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0648 \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0646\u0633\u0628\u062A \u0628\u0647 \u0627\u0631\u0633\u0627\u0644 \u0627\u0635\u0644 \u0686\u06A9 \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647 \u0648 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0627\u0642\u062F\u0627\u0645 \u0646\u0645\u0627\u06CC\u06CC\u062F</span></div></div><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u062A\u0627\u06CC\u06CC\u062F \u0627\u0637\u0644\u0627\u0639\u0627\u062A</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 my-2"><div class="alert alert-info border-0 p-3" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-13"> \u0644\u0637\u0641\u0627 \u067E\u0633 \u0627\u0632 \u0628\u0631\u0631\u0633\u06CC \u0645\u0648\u0627\u0631\u062F \u0630\u06CC\u0644 \u0646\u0633\u0628\u062A \u0628\u0647 \u062F\u0631\u06CC\u0627\u0641\u062A \u0648 \u0627\u0645\u0636\u0627\u06CC \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0627\u0642\u062F\u0627\u0645 \u0646\u0645\u0627\u06CC\u06CC\u062F. </span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData1)) ? ssrLooseContain(unref(confirmData1), null) : unref(confirmData1)) ? " checked" : ""} class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0627\u0631\u062F \u0634\u062F\u0647 \u0631\u0627 \u062A\u0627\u06CC\u06CC\u062F \u0645\u06CC\u200C\u06A9\u0646\u0645.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData2)) ? ssrLooseContain(unref(confirmData2), null) : unref(confirmData2)) ? " checked" : ""} class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">\u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0631\u0627 \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0631\u062F\u0647 \u0648 \u062A\u0627\u06CC\u06CC\u062F \u0645\u06CC\u200C\u06A9\u0646\u0645.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(confirmData3)) ? ssrLooseContain(unref(confirmData3), null) : unref(confirmData3)) ? " checked" : ""} class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 ${ssrInterpolate(unref(checkSerial))} \u062E\u0648\u062F \u0631\u0627 \u062B\u0628\u062A \u06A9\u0631\u062F\u0647\u200C\u0627\u0645.</label></div></div></div></div></div><div class="col-sm-12 my-2"><div class="card border-primary"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9</h5></div><div class="card-body"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(sendType), "vendor")) ? " checked" : ""} value="vendor" name="sendType" class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 ${ssrInterpolate(unref(checkSerial))} \u0648 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0627\u0645\u0636\u0627 \u0634\u062F\u0647 \u062E\u0648\u062F \u0631\u0627 \u062D\u0636\u0648\u0631\u0627 \u062A\u062D\u0648\u06CC\u0644 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0641\u0644\u0627\u0646 \u062F\u0627\u062F\u0647 \u0648 \u0631\u0633\u06CC\u062F \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0631\u062F\u0647\u200C\u0627\u0645.</label></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(sendType), "office")) ? " checked" : ""} value="office" name="sendType" class="form-check-input mx-1"><label for="" class="font-size-14 mx-1">\u0686\u06A9 \u0635\u06CC\u0627\u062F\u06CC \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 ${ssrInterpolate(unref(checkSerial))} \u0648 \u0642\u0631\u0627\u0631\u062F\u0627\u062F \u062E\u0648\u062F \u0631\u0627 \u062D\u0636\u0648\u0631\u0627 \u062A\u062D\u0648\u06CC\u0644 \u062F\u0641\u062A\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0628\u0627\u06CC\u0646\u062F \u062F\u0627\u062F\u0647 \u0648 \u0631\u0633\u06CC\u062F \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0631\u062F\u0647\u200C\u0627\u0645.</label></div></div></div></div></div><div class="col-sm-12 my-2"><div class="row w-100 align-items-center justify-content-end"><div class="col-sm-2"><button class="btn btn-outline-primary btn-lg py-2 mx-2 d-block w-100">\u062F\u0627\u0646\u0644\u0648\u062F \u0642\u0631\u0627\u0631\u062F\u0627\u062F</button></div><div class="col-sm-2"><button${ssrIncludeBooleanAttr(unref(submitDisable)) ? " disabled" : ""} class="btn btn-primary btn-lg py-2 mx-2 d-block w-100">\u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A</button></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/steps/step5.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=step5-CwBXPxuR.mjs.map
