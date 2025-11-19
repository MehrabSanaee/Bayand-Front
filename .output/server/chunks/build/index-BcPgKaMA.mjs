import { u as useHead } from './index-C2merokO.mjs';
import { withAsyncContext, unref, useSSRContext } from 'vue';
import { b as useNuxtApp, e as useAuthStore, c as useRuntimeConfig } from './server.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { u as useFetch } from './fetch-BlnRqqwB.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-TbjMBnUb.mjs';
import _sfc_main$2 from './desktop-dRAw_fx_.mjs';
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
import './nuxt-link-DRGY1ko4.mjs';
import './virtual_public-D7D2gNDn.mjs';
import './detail-Dxyi6fGj.mjs';
import 'moment-jalaali';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useHead({
      title: "\u0642\u0633\u0637 \u0647\u0627\u06CC \u0645\u0646"
    });
    const { $windowSize } = useNuxtApp();
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "\u0642\u0633\u0637 \u0647\u0627\u06CC \u0645\u0646";
    const config = useRuntimeConfig();
    const auth = useAuthStore();
    const { data } = ([__temp, __restore] = withAsyncContext(() => useFetch("/loan/userInstallments", { baseURL: config.public.apiBaseUrl, headers: { "Authorization": "Bearer " + auth.getToken() } }, "$AzgJ60250q")), __temp = await __temp, __restore(), __temp);
    useNuxtApp();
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/install/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BcPgKaMA.mjs.map
