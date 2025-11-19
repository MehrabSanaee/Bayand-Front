import { u as useHead } from "./index-C2merokO.js";
import { reactive, unref, useSSRContext } from "vue";
import { b as useNuxtApp } from "../server.mjs";
import { u as useState } from "./state-_I5XcLqc.js";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./mobile-BagYuwqT.js";
import _sfc_main$2 from "./desktop-BRpCZXMr.js";
import "@unhead/shared";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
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
import "./shop-oOnDvKFb.js";
import "swiper/vue";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fetch-BlnRqqwB.js";
import "./category-ZwJ-3ltQ.js";
import "./filter-BnfnHL0d.js";
import "./category-BeTzfW8w.js";
import "./loans-C-gu3JPK.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "فروشگاه ها"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "فروشگاه ها";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? void 0 : _a.widthCheck(["xs"])) {
        _push(ssrRenderComponent(_sfc_main$1, { data: unref(data) }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? void 0 : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(ssrRenderComponent(_sfc_main$2, { data: unref(data) }, null, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/index/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-Dryfj1k6.js.map
