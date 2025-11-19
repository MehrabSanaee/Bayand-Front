import { u as useHead } from "./index-C2merokO.js";
import { reactive, withAsyncContext, unref, useSSRContext } from "vue";
import { b as useNuxtApp, e as useAuthStore, c as useRuntimeConfig } from "../server.mjs";
import { u as useState } from "./state-_I5XcLqc.js";
import { u as useFetch } from "./fetch-BlnRqqwB.js";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./mobile-DGv-_ZIA.js";
import _sfc_main$2 from "./desktop-qwJUcdnA.js";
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
import "./virtual_public-Dx3FDll8.js";
import "./address-AId4RkVv.js";
import "./dropdown-D7c3HLvA.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./provinces-udkn8CnX.js";
import "./image-eZFthw-d.js";
import "./sana-CqyNn3nP.js";
import "./phone-CneYjcqb.js";
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useHead({
      title: "حساب کاربری"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "حساب کاربری";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false,
      data: {}
    });
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const response = ([__temp, __restore] = withAsyncContext(() => useFetch("/profile/userData", {
      baseURL: config.public.apiBaseUrl,
      headers: {
        Authorization: `Bearer ${auth.getToken()}`
      }
    }, "$EfuGoFNmks")), __temp = await __temp, __restore(), __temp);
    data.data = response.data;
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-16afF6bG.js.map
