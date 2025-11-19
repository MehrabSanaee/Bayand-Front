import { e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { withAsyncContext, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderList, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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
  __name: "loans",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  emits: ["update:selectedLoan"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/vendors/loansName", { baseURL: config.public.apiBaseUrl, headers: { "Authorization": "Bearer " + auth.getToken() } }, "$1q4dzNigFa")), __temp = await __temp, __restore(), __temp);
    const selectedLoan = ref(null);
    const isSelected = (id) => {
      return selectedLoan.value === id;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "modal fade",
        id: "loansModal",
        tabindex: "-1",
        "aria-labelledby": "categoryModalLabel",
        "aria-hidden": "true"
      }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-lg"><div class="modal-content"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 class="modal-title mx-2" id="categoryModalLabel">\u067E\u0630\u06CC\u0631\u0646\u062F\u0647 \u0648\u0627\u0645 \u0647\u0627\u06CC \u0641\u0639\u0627\u0644</h5><button type="button" class="btn-close mx-2" data-bs-dismiss="modal" aria-label="\u0628\u0633\u062A\u0646"></button></div><div class="modal-body"><div class="row mx-3 gap-3 d-flex align-items-center justify-content-center"><div style="${ssrRenderStyle({ "padding-left": "0" })}" class="${ssrRenderClass([{ "bg-info-subtle border-info": isSelected("all") }, "col-3 d-flex align-items-center justify-content-center border border-1 rounded"])}"><h6 class="fw-bold mt-2">\u0647\u0645\u0647 \u0648\u0627\u0645 \u0647\u0627</h6><button class="btn btn-link text-decoration-none p-0"></button><input type="checkbox" value="all"${ssrIncludeBooleanAttr(Array.isArray(_ctx.selectedLoans) ? ssrLooseContain(_ctx.selectedLoans, "all") : _ctx.selectedLoans) ? " checked" : ""} style="${ssrRenderStyle({ "display": "none" })}"></div><!--[-->`);
      ssrRenderList(unref(data), (item, index) => {
        _push(`<div style="${ssrRenderStyle({ "padding-left": "0" })}" class="${ssrRenderClass([{ "bg-info-subtle border-info": isSelected(item.id) }, "col-3 d-flex align-items-center justify-content-center border border-1 rounded"])}"><h6 class="fw-bold mt-2">${ssrInterpolate(item.name)}</h6><button class="btn btn-link text-decoration-none p-0"></button><input type="checkbox"${ssrRenderAttr("value", item.id)}${ssrIncludeBooleanAttr(Array.isArray(_ctx.selectedLoans) ? ssrLooseContain(_ctx.selectedLoans, item.id) : _ctx.selectedLoans) ? " checked" : ""} style="${ssrRenderStyle({ "display": "none" })}"></div>`);
      });
      _push(`<!--]--></div></div><div class="modal-footer border-none"><button type="button" data-bs-dismiss="modal" class="btn btn-primary d-block w-100 py-2">\u062A\u0627\u06CC\u06CC\u062F</button></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/index/includes/modal/loans.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=loans-C-gu3JPK.mjs.map
