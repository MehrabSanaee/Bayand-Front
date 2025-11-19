import { u as useRouter, e as useAuthStore, b as useNuxtApp } from './server.mjs';
import { ref, reactive, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  __name: "validationOTP",
  __ssrInlineRender: true,
  emits: ["confirmed"],
  setup(__props, { emit: __emit }) {
    useRouter();
    useAuthStore();
    const showModal = ref(true);
    const data = reactive({
      loaded: true,
      phoneCheck: "",
      code: "",
      errorsVal: {
        phone: "",
        code: ""
      },
      timer: 120,
      codeArray: ["", "", "", "", ""],
      phone: "",
      phoneChanged: true,
      prev_phone: ""
    });
    useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(showModal)) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: "modal fade show",
          id: "validationOTP",
          tabindex: "-1",
          "aria-labelledby": "validationOTPLabel",
          style: { "display": "block", "background": "rgba(0, 0, 0, 0.1)", "backdrop-filter": "blur(2px)" },
          "aria-modal": "true",
          role: "dialog"
        }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content shadow-sm border-0"><div class="modal-header border-0 d-flex align-items-center justify-content-between"><h6 class="modal-title fw-bold" id="validationOTPLabel">\u06A9\u062F \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC</h6></div><div class="modal-body"><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-center"><label class="my-2 my-3" for="number1"><span>\u06A9\u062F \u0627\u0631\u0633\u0627\u0644 \u0634\u062F\u0647 \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 \u0645\u0648\u0628\u0627\u06CC\u0644 \u062E\u0648\u062F \u0631\u0627 \u062C\u0647\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC \u0648\u0627\u0631\u062F \u0646\u0645\u0627\u06CC\u06CC\u062F</span></label></div><div class="col-sm-12 m-auto"><div class="row"><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number5"${ssrRenderAttr("value", unref(data).codeArray[5])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number4"${ssrRenderAttr("value", unref(data).codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number3"${ssrRenderAttr("value", unref(data).codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number2"${ssrRenderAttr("value", unref(data).codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number1"${ssrRenderAttr("value", unref(data).codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div></div></div></div></div>`);
        if (unref(data).errorsVal.code !== "") {
          _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(data).errorsVal.code)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 mt-3"><button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"${ssrIncludeBooleanAttr(unref(data).code.length !== 5) ? " disabled" : ""}> \u062A\u0627\u06CC\u06CC\u062F \u06A9\u062F \u0641\u0639\u0627\u0644\u0633\u0627\u0632\u06CC </button></div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/modal/validationOTP.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=validationOTP-DhKNkJaa.mjs.map
