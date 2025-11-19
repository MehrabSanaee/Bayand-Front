import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { ref, withAsyncContext, mergeProps, unref, useSSRContext } from 'vue';
import { l as useRoute, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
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
  __name: "step2",
  __ssrInlineRender: true,
  props: {
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const isAgreed = ref(false);
    const route = useRoute();
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const loanId = ref(route.query.id);
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/loanRequest/validationCost", {
      method: "POST",
      query: { loanId: loanId.value },
      baseURL: config.public.apiBaseUrl,
      headers: {
        authorization: `Bearer ${auth.getToken()}`
      }
    }, "$PFdZMdjVZ2")), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-5"><div class="row"><div class="col-sm-11 my-2 mx-auto"><div class="row"><div class="col px-1"><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}">`);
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
      _push(` 4 - \u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div></div></div><div class="col-sm-12 my-2"><div class="card"><div class="card-header py-3 d-flex align-items-center justify-content-between"><h5 class="fw-bold">\u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC</h5></div><div class="card-body"><div class="row"><div class="col-sm-12"><div class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#03A9F4",
        name: "info-circle",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(`<span class="px-3 font-size-15" style="${ssrRenderStyle({ "text-align": "justify" })}">\u0644\u0637\u0641\u0627\u064B \u0642\u0628\u0644 \u0627\u0632 \u067E\u0631\u062F\u0627\u062E\u062A \u0647\u0632\u06CC\u0646\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC\u060C \u0628\u0647 \u0646\u06A9\u0627\u062A \u0632\u06CC\u0631 \u062A\u0648\u062C\u0647 \u0641\u0631\u0645\u0627\u06CC\u06CC\u062F: <br><br><ul class="font-size-13" style="${ssrRenderStyle({ "padding": "0" })}"><li> \u0627\u0632 \u06A9\u0644 \u0645\u0628\u0644\u063A \u067E\u0631\u062F\u0627\u062E\u062A\u06CC\u060C \u062F\u0631 \u0627\u06CC\u0646 \u0645\u0631\u062D\u0644\u0647 \u0628\u062E\u0634\u06CC \u0628\u0627\u0628\u062A \u062A\u0627\u0645\u06CC\u0646 \u0647\u0632\u06CC\u0646\u0647 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0628\u0647 \u0633\u0627\u0645\u0627\u0646\u0647 \u0645\u0634\u0627\u0648\u0631\u0647 \u0631\u062A\u0628\u0647 \u0628\u0646\u062F\u06CC \u0627\u06CC\u0631\u0627\u0646\u06CC\u0627\u0646 \u0648 \u0645\u0627\u0628\u0642\u06CC \u0628\u0647 \u0633\u0627\u06CC\u0631 \u0633\u0627\u0645\u0627\u0646\u0647 \u0647\u0627\u06CC \u0645\u0631\u0628\u0648\u0637 \u062C\u0647\u062A \u0627\u062E\u0630 \u0627\u0633\u062A\u0639\u0644\u0627\u0645\u0627\u062A \u0647\u0648\u06CC\u062A\u06CC \u0648 \u0628\u0627\u0646\u06A9\u06CC \u067E\u0631\u062F\u0627\u062E\u062A \u0645\u06CC\u200C\u06AF\u0631\u062F\u062F \u0648 \u063A\u06CC\u0631 \u0642\u0627\u0628\u0644 \u0628\u0627\u0632\u06AF\u0634\u062A \u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F. </li><li>\u0627\u0639\u0637\u0627\u06CC \u062A\u0633\u0647\u06CC\u0644\u0627\u062A \u0628\u0647 \u0627\u0641\u0631\u0627\u062F\u06CC \u06A9\u0647 \u062F\u0627\u0631\u0627\u06CC \u0627\u0642\u0633\u0627\u0637 \u0645\u0639\u0648\u0642 \u0648 \u06CC\u0627 \u0686\u06A9 \u0628\u0631\u06AF\u0634\u062A\u06CC \u062F\u0631 \u0633\u0627\u0645\u0627\u0646\u0647 \u0628\u0627\u0646\u06A9\u06CC \u06A9\u0634\u0648\u0631 \u0628\u0627\u0634\u0646\u062F\u060C \u0645\u0642\u062F\u0648\u0631 \u0646\u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F.</li><li>\u0627\u06AF\u0631 \u0641\u0631\u0627\u06CC\u0646\u062F \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0645\u062A\u0642\u0627\u0636\u06CC \u0628\u06CC\u0634 \u0627\u0632 30 \u0631\u0648\u0632 \u0628\u0647 \u0637\u0648\u0644 \u0627\u0646\u062C\u0627\u0645\u062F \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0645\u062C\u062F\u062F \u0645\u06CC \u0628\u0627\u0634\u062F.</li></ul><br> <b class="font-size-14">\u0647\u0632\u06CC\u0646\u0647 \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC: ${ssrInterpolate(_ctx.$helper.getCurrency(unref(data).data))} \u0631\u06CC\u0627\u0644 </b></span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-start"><input${ssrIncludeBooleanAttr(Array.isArray(unref(isAgreed)) ? ssrLooseContain(unref(isAgreed), null) : unref(isAgreed)) ? " checked" : ""} type="checkbox" class="form-check-input mx-1"><label for="" class="font-size-12 mx-1">\u062A\u0645\u0627\u0645\u06CC <a href="https://bayand.ir/terms" target="_blank" class="text-info">\u0634\u0631\u0627\u06CC\u0637 \u0648 \u0636\u0648\u0627\u0628\u0637</a> \u0633\u0627\u0645\u0627\u0646\u0647 \u0631\u0627 \u0645\u0637\u0627\u0644\u0639\u0647 \u0646\u0645\u0648\u062F\u0647 \u0648 \u0628\u0627 \u0622\u0646\u0647\u0627 \u0645\u0648\u0627\u0641\u0642\u0645.</label></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14"${ssrIncludeBooleanAttr(!unref(isAgreed)) ? " disabled" : ""}>\u067E\u0631\u062F\u0627\u062E\u062A</button></div></div></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/steps/step2.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=step2-D5t8vyk1.mjs.map
