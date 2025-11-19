import { e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { withAsyncContext, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderStyle, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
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
  __name: "category",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  emits: ["update:selectedCategories"],
  async setup(__props, { emit: __emit }) {
    let __temp, __restore;
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/vendors/category", { baseURL: config.public.apiBaseUrl, headers: { "Authorization": "Bearer " + auth.getToken() } }, "$KzcUIOuNr0")), __temp = await __temp, __restore(), __temp);
    const selectedCategories = ref([]);
    const isSelected = (id) => {
      return selectedCategories.value.includes(id);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "modal fade",
        id: "categoryModal",
        tabindex: "-1",
        "aria-labelledby": "categoryModalLabel",
        "aria-hidden": "true"
      }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-lg"><div class="modal-content"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 class="modal-title mx-2" id="categoryModalLabel">\u062F\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC\u200C\u0647\u0627</h5><button type="button" class="btn-close mx-2" data-bs-dismiss="modal" aria-label="\u0628\u0633\u062A\u0646"></button></div><div class="modal-body"><div class="row mx-3 gap-3 d-flex align-items-center justify-content-center"><!--[-->`);
      ssrRenderList(unref(data), (item, index) => {
        _push(`<div style="${ssrRenderStyle({ "padding-left": "0" })}" class="${ssrRenderClass([{ "bg-info-subtle border-info": isSelected(item.id) }, "col-3 d-flex align-items-center justify-content-between border border-1 rounded"])}"><h6 class="fw-bold mt-2">${ssrInterpolate(item.name)}</h6><button class="btn btn-link text-decoration-none p-0">`);
        if (item.pic) {
          _push(`<img${ssrRenderAttr("src", "https://admin.bayand.ir/" + item.pic)} width="97px" height="54px" alt="">`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button><input type="checkbox"${ssrRenderAttr("value", item.id)}${ssrIncludeBooleanAttr(Array.isArray(selectedCategories.value) ? ssrLooseContain(selectedCategories.value, item.id) : selectedCategories.value) ? " checked" : ""} style="${ssrRenderStyle({ "display": "none" })}"></div>`);
      });
      _push(`<!--]--></div></div><div class="modal-footer border-none"><button type="button" class="btn btn-primary d-block w-100 py-2">\u062A\u0627\u06CC\u06CC\u062F</button></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/index/includes/modal/category.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=category-BeTzfW8w.mjs.map
