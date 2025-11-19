import { u as useHead } from './index-C2merokO.mjs';
import { reactive, withAsyncContext, unref, useSSRContext } from 'vue';
import { b as useNuxtApp, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-DGv-_ZIA.mjs';
import _sfc_main$2 from './desktop-qwJUcdnA.mjs';
import '@unhead/shared';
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
import 'vue-router';
import 'axios';
import './fontIcon-BeCvtKS8.mjs';
import './virtual_public-Dx3FDll8.mjs';
import './address-AId4RkVv.mjs';
import './dropdown-D7c3HLvA.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './provinces-udkn8CnX.mjs';
import './image-eZFthw-d.mjs';
import './sana-CqyNn3nP.mjs';
import './phone-CneYjcqb.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useHead({
      title: "\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC";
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
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["xs"])) {
        _push(ssrRenderComponent(_sfc_main$1, { data: unref(data) }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["sm", "md", "lg", "xl"])) {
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
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-16afF6bG.mjs.map
