import { u as useHead } from "./index-C2merokO.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore } from "../server.mjs";
import { reactive, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./mobile-C3PGtmkE.js";
import _sfc_main$2 from "./desktop-DxwXDYi5.js";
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
import "./step1-DgH2batx.js";
import "./fontIcon-BeCvtKS8.js";
import "./fetch-BlnRqqwB.js";
import "./addCard-wZEmVJ6n.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./step2-CRzNOz1V.js";
import "@lottiefiles/dotlottie-vue";
import "./step3-DQP-pBuo.js";
import "./range-PLd54eOe.js";
import "bootstrap";
import "./step4-DXd3c0BH.js";
import "./fileUpload-BO6Udtut.js";
import "ldrs";
import "./step5-NnWE41V-.js";
import "./step6-BEJ7Ctzi.js";
import "moment-jalaali";
import "./step7-BNvG5FBv.js";
import "./step8-Dic1LWM0.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "لند تک"
    });
    const { $windowSize } = useNuxtApp();
    useRouter();
    useAuthStore();
    const data = reactive({
      loaded: false,
      form: {
        range: 50
      }
    });
    useNuxtApp();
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-ZlYhK8mC.js.map
