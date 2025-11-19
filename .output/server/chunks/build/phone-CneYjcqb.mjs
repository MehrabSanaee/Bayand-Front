import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { u as useRouter, e as useAuthStore, b as useNuxtApp } from './server.mjs';
import { ref, reactive, computed, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderStyle, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  __name: "phone",
  __ssrInlineRender: true,
  emits: ["done"],
  setup(__props, { emit: __emit }) {
    useRouter();
    useAuthStore();
    const showModal = ref(true);
    const data = reactive({
      loaded: true,
      step: 1,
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
    const timeShow = computed(() => {
      let minute = Math.floor(data.timer / 60);
      minute = minute.toString().length === 1 ? "0" + minute : minute;
      let second = data.timer - minute * 60;
      second = second.toString().length === 1 ? "0" + second : second;
      return minute + ":" + second;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      if (unref(showModal)) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: "modal fade",
          id: "mobileModal",
          tabindex: "-1",
          "aria-labelledby": "mobileModalLabel",
          "aria-hidden": "true"
        }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content shadow-sm border-0"><div class="modal-header border-0 d-flex align-items-center justify-content-between"><h6 class="modal-title fw-bold" id="mobileModalLabel">\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0634\u0645\u0627\u0631\u0647 \u0645\u0648\u0628\u0627\u06CC\u0644</h6>`);
        _push(ssrRenderComponent(_component_font_icon, {
          name: "times-circle",
          color: "#837AD6",
          size: "30",
          type: "regular",
          "data-bs-dismiss": "modal",
          "aria-label": "Close"
        }, null, _parent));
        _push(`</div><div class="modal-body">`);
        if (unref(data).step === 1) {
          _push(`<!--[--><div class="col-sm-12 my-2"><label class="my-2 text-dark fw-bold" for="phone">\u0634\u0645\u0627\u0631\u0647 \u062A\u0645\u0627\u0633 \u062E\u0648\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.</label><div class="${ssrRenderClass([[{ "border-success": unref(data).phoneCheck === true }, { "border-danger": unref(data).phoneCheck === false }], "input-group mb-3 border rounded border-1"])}"><span class="input-group-text rounded-right bg-transparent border-0">`);
          if (unref(data).phone !== "") {
            _push(`<i class="material-symbols-outlined text-secondary" style="${ssrRenderStyle({ "cursor": "pointer" })}">cancel</i>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span><input type="text" class="form-control text-center py-3 border-0"${ssrRenderAttr("value", unref(data).phone)} id="phone" maxlength="11"><span class="input-group-text rounded-left bg-transparent border-0">`);
          if (unref(data).phoneCheck) {
            _push(`<i class="material-icons text-success">check_circle</i>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</span></div>`);
          if (unref(data).errorsVal.phone !== "") {
            _push(`<span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(data).errorsVal.phone)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="col-sm-12 mt-3"><button class="${ssrRenderClass([{ "disabled": !unref(data).phoneCheck }, "btn btn-lg fw-bold btn-primary d-block w-100 rounded"])}"${ssrIncludeBooleanAttr(!unref(data).phoneCheck) ? " disabled" : ""}>`);
          if (unref(data).loaded) {
            _push(`<!--[--> \u0627\u0631\u0633\u0627\u0644 <!--]-->`);
          } else {
            _push(`<!--[--><div class="spinner-border text-light ms-2 align-middle" role="status"><span class="sr-only">Loading...</span></div> \u0644\u0637\u0641\u0627 \u0635\u0628\u0631 \u06A9\u0646\u06CC\u062F... <!--]-->`);
          }
          _push(`</button></div><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (unref(data).step === 2) {
          _push(`<!--[--><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-center"><button class="btn btn-light bg-light border-0 shadow-sm" style="${ssrRenderStyle({ "display": "flex", "align-items": "center" })}"><i class="material-symbols-outlined align-top font-size-20 text-dark" style="${ssrRenderStyle({ "cursor": "pointer" })}">edit_square</i> ${ssrInterpolate(unref(data).phone)}</button></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><label class="my-2 my-3" for="number1"><span>\u06A9\u062F \u0627\u0631\u0633\u0627\u0644 \u0634\u062F\u0647 \u0631\u0627 \u0648\u0627\u0631\u062F \u0646\u0645\u0627\u06CC\u06CC\u062F.</span></label></div><div class="col-sm-12 m-auto"><div class="row"><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number5"${ssrRenderAttr("value", unref(data).codeArray[5])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number4"${ssrRenderAttr("value", unref(data).codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number3"${ssrRenderAttr("value", unref(data).codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number2"${ssrRenderAttr("value", unref(data).codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div><div class="col px-2 d-flex align-items-center justify-content-center"><input id="number1"${ssrRenderAttr("value", unref(data).codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number"></div></div></div></div></div>`);
          if (unref(data).errorsVal.code !== "") {
            _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> ${ssrInterpolate(unref(data).errorsVal.code)}</span></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="col-sm-12 mt-3">`);
          if (unref(data).timer === 0) {
            _push(`<button class="btn btn-link font-size-15 btn-lg text-dark fw-bold d-block w-100 rounded">`);
            _push(ssrRenderComponent(_component_font_icon, {
              name: "rotate-right",
              type: "regular"
            }, null, _parent));
            _push(` \u0627\u0631\u0633\u0627\u0644 \u0645\u062C\u062F\u062F \u06A9\u062F </button>`);
          } else {
            _push(`<button class="btn btn-link font-size-15 btn-lg text-dark fw-bold d-block w-100 rounded disabled" disabled>${ssrInterpolate(unref(timeShow))} \u062A\u0627 \u0627\u0631\u0633\u0627\u0644 \u0645\u062C\u062F\u062F \u06A9\u062F </button>`);
          }
          _push(`</div><div class="col-sm-12 mt-3"><button class="btn btn-primary btn-lg fw-bold d-block w-100 rounded"> \u062A\u0627\u06CC\u06CC\u062F \u06A9\u062F \u0641\u0639\u0627\u0644\u0633\u0627\u0632\u06CC </button></div><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/modal/phone.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=phone-CneYjcqb.mjs.map
