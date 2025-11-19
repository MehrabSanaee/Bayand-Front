import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { mergeProps, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "ufo";
import "hookable";
import "../server.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_nuxt_link = __nuxt_component_0;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "vh-100 d-flex align-items-center justify-content-center" }, _attrs))}><div class="w-200-px"><h1>404</h1><h4>متاسفانه مسیر را اشتباه آمدید!</h4>`);
  _push(ssrRenderComponent(_component_nuxt_link, {
    class: "btn btn-dark m-auto",
    to: "/"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`صفحه اصلی`);
      } else {
        return [
          createTextVNode("صفحه اصلی")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/404/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const desktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  desktop as default
};
//# sourceMappingURL=desktop-Bt1sgfeC.js.map
