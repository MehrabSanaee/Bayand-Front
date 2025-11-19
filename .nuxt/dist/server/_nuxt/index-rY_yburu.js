import { unref, useSSRContext } from "vue";
import { b as useNuxtApp } from "../server.mjs";
import { u as useHead } from "./index-C2merokO.js";
import { u as useState } from "./state-_I5XcLqc.js";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import mobile from "./mobile-S0OqXO2i.js";
import _sfc_main$1 from "./desktop-VuNSGwE7.js";
import "ofetch";
import "#internal/nuxt/paths";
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
import "./fontIcon-BeCvtKS8.js";
import "./loanItem-4bLdFMxP.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./nuxt-link-DRGY1ko4.js";
import "./fetch-BlnRqqwB.js";
import "swiper/vue";
import "./virtual_public-D7D2gNDn.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "بایند"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "درخواست وام";
    const { $windowSize } = useNuxtApp();
    useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? void 0 : _a.widthCheck(["xs"])) {
        _push(ssrRenderComponent(mobile, { data: _ctx.data }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? void 0 : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(ssrRenderComponent(_sfc_main$1, { data: _ctx.data }, null, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/index/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-rY_yburu.js.map
