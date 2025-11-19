import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { withAsyncContext, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderStyle } from 'vue/server-renderer';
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
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/vendors/category", { baseURL: config.public.apiBaseUrl, headers: { "Authorization": "Bearer " + auth.getToken() } }, "$bGBepjvJvH")), __temp = await __temp, __restore(), __temp);
    const selectedCategories = ref([]);
    const isSelected = (id) => {
      return selectedCategories.value.includes(id);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "offcanvas offcanvas-bottom offcanvas-item fade",
        id: "categoryModal",
        tabindex: "-1",
        "aria-labelledby": "categoryModalLabel",
        style: { "width": "100% !important" }
      }, _attrs))}><div class="d-flex justify-content-between align-items-center mx-2 py-4 px-2"><h6 class="offcanvas-title mx-2" id="categoryModalLabel">\u062F\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC\u200C\u0647\u0627</h6>`);
      _push(ssrRenderComponent(_component_font_icon, {
        "aria-label": "Close",
        color: "#837AD6",
        "data-bs-dismiss": "offcanvas",
        name: "times-circle",
        size: "30",
        type: "regular"
      }, null, _parent));
      _push(`</div><div class="offcanvas-body"><div class="row my-3 mx-3 gap-3 d-flex align-items-center justify-content-center"><!--[-->`);
      ssrRenderList(unref(data), (item, index) => {
        _push(`<div class="${ssrRenderClass([{ "bg-info-subtle border-info": isSelected(item.id) }, "col-12 d-flex align-items-center justify-content-between border border-1 rounded mx-2 ps-0"])}"><h6 class="fw-bold mt-2">${ssrInterpolate(item.name)}</h6>`);
        if (item.pic) {
          _push(`<img${ssrRenderAttr("src", item.pic)} width="97px" height="54px" alt="">`);
        } else {
          _push(`<!---->`);
        }
        _push(`<input type="checkbox"${ssrRenderAttr("value", item.id)}${ssrIncludeBooleanAttr(Array.isArray(selectedCategories.value) ? ssrLooseContain(selectedCategories.value, item.id) : selectedCategories.value) ? " checked" : ""} style="${ssrRenderStyle({ "display": "none" })}"></div>`);
      });
      _push(`<!--]--><div class="col-sm-12 p-0"><button class="btn btn-primary py-2 d-block w-100" data-bs-dismiss="offcanvas" type="button"> \u062A\u0627\u06CC\u06CC\u062F </button></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/index/includes/offcanvas/category.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=category-ZwJ-3ltQ.mjs.map
