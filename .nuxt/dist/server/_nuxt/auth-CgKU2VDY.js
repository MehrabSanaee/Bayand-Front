import { b as useNuxtApp } from "../server.mjs";
import { unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderSlot, ssrRenderAttr } from "vue/server-renderer";
import { publicAssetsURL } from "#internal/nuxt/paths";
import "ofetch";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "ufo";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
const _imports_0 = publicAssetsURL("/images/shapes/hand.png");
const _sfc_main = {
  __name: "auth",
  __ssrInlineRender: true,
  setup(__props) {
    const { $windowSize } = useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? void 0 : _a.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<div class="d-flex"><div style="${ssrRenderStyle({ "width": "70%" })}">`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div><div style="${ssrRenderStyle({ "width": "30%" })}"><div class="w-100 position-relative vh-100" style="${ssrRenderStyle({ "background": "url('/images/auth-bg.png')", "background-size": "cover" })}"><img${ssrRenderAttr("src", _imports_0)} class="position-absolute" style="${ssrRenderStyle({ "width": "120%", "top": "30%", "left": "0" })}" alt=""></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? void 0 : _b.widthCheck(["xs"])) {
        _push(`<div class="w-100 vh-100" style="${ssrRenderStyle({ "background": "url('/images/auth-bg-mobile.png')", "background-size": "cover" })}">`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/auth.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=auth-CgKU2VDY.js.map
