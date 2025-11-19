import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { u as useRouter, l as useRoute, e as useAuthStore, b as useNuxtApp } from './server.mjs';
import { reactive, computed, withCtx, createVNode, unref, useSSRContext } from 'vue';
import { ssrRenderStyle, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-DfPvutVI.mjs';
import { _ as _imports_0$1 } from './virtual_public-C_ve2a-U.mjs';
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
  __name: "mobile",
  __ssrInlineRender: true,
  setup(__props) {
    useRouter();
    const route = useRoute();
    route.query.redirect;
    useAuthStore();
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
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<!--[--><div class="position-absolute" style="${ssrRenderStyle({ "right": "10px", "top": "10px", "z-index": "9999" })}">`);
      _push(ssrRenderComponent(_component_nuxt_link, { to: "/" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img alt="Logo"${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "height": "40px" })}"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                alt: "Logo",
                src: _imports_0,
                style: { "height": "40px" }
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="w-100 vh-100 d-flex align-items-start justify-content-center"><div class="card border-0 w-600-px"><div class="card-body"><div class="row"><div class="col-sm-12"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-between my-2"><h5 class="m-0 text-center fw-bold">\u0648\u0631\u0648\u062F / \u062B\u0628\u062A \u0646\u0627\u0645</h5><img${ssrRenderAttr("src", _imports_0$1)} alt=""></div>`);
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
        _push(`<!--[--><div class="col-sm-12 my-2"><div class="row"><div class="col-sm-12 d-flex align-items-center justify-content-center"><button class="btn btn-light bg-light border-0 shadow-sm"><i class="material-symbols-outlined align-top font-size-20 text-dark" style="${ssrRenderStyle({ "cursor": "pointer" })}">edit_square</i> ${ssrInterpolate(unref(data).phone)}</button></div><div class="col-sm-12 d-flex align-items-center justify-content-center"><label class="my-2 my-3" for="number1"><span>\u06A9\u062F \u0627\u0631\u0633\u0627\u0644 \u0634\u062F\u0647 \u0631\u0627 \u0648\u0627\u0631\u062F \u0646\u0645\u0627\u06CC\u06CC\u062F.</span></label></div><div class="col-sm-12 m-auto"><div class="row"><div class="col d-flex align-items-center justify-content-center"><input id="number5"${ssrRenderAttr("value", unref(data).codeArray[5])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-100" maxlength="1" type="number"></div><div class="col d-flex align-items-center justify-content-center"><input id="number4"${ssrRenderAttr("value", unref(data).codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-100" maxlength="1" type="number"></div><div class="col d-flex align-items-center justify-content-center"><input id="number3"${ssrRenderAttr("value", unref(data).codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-100" maxlength="1" type="number"></div><div class="col d-flex align-items-center justify-content-center"><input id="number2"${ssrRenderAttr("value", unref(data).codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-100" maxlength="1" type="number"></div><div class="col d-flex align-items-center justify-content-center"><input id="number1"${ssrRenderAttr("value", unref(data).codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-100" maxlength="1" type="number"></div></div></div></div></div>`);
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
      _push(`</div></div></div></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/auth/login/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=mobile-BVUKZKS8.mjs.map
