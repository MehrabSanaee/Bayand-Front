import { u as useState } from "./state-_I5XcLqc.js";
import { e as useAuthStore, b as useNuxtApp, u as useRouter } from "../server.mjs";
import { ref, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import AppHeader from "./AppHeader-C0TFTpRt.js";
import _sfc_main$1 from "./Sidebar-2fKC5xwC.js";
import _sfc_main$2 from "./AppFooter-DgQDdWIr.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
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
import "./nuxt-link-DRGY1ko4.js";
import "./fontIcon-BeCvtKS8.js";
import "./virtual_public-DfPvutVI.js";
const _sfc_main = {
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    const layoutTitle = useState("layoutTitle");
    const { $windowSize } = useNuxtApp();
    useRouter();
    ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-05068e82>`);
      _push(ssrRenderComponent(unref(AppHeader), { title: unref(layoutTitle) }, null, _parent));
      if ((_a = unref($windowSize)) == null ? void 0 : _a.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<div class="container-fluid" data-v-05068e82><div class="row" data-v-05068e82><div class="col-xl-2 col-sm-3" data-v-05068e82>`);
        _push(ssrRenderComponent(unref(_sfc_main$1), null, null, _parent));
        _push(`</div><div class="col-xl-10 col-sm-9" data-v-05068e82><div class="wrapper" data-v-05068e82>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? void 0 : _b.widthCheck(["xs"])) {
        _push(`<div class="container" data-v-05068e82><div class="row" data-v-05068e82><div class="col-sm-12" data-v-05068e82><div class="wrapper-mobile" data-v-05068e82>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(unref(_sfc_main$2), null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-05068e82"]]);
export {
  _default as default
};
//# sourceMappingURL=default-Dstz5Yr3.js.map
