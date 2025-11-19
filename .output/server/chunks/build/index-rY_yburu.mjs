import { unref, useSSRContext } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { u as useHead } from './index-C2merokO.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import mobile from './mobile-S0OqXO2i.mjs';
import _sfc_main$1 from './desktop-VuNSGwE7.mjs';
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
import './fontIcon-BeCvtKS8.mjs';
import './loanItem-4bLdFMxP.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './nuxt-link-DRGY1ko4.mjs';
import './fetch-BlnRqqwB.mjs';
import 'swiper/vue';
import './virtual_public-D7D2gNDn.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u0628\u0627\u06CC\u0646\u062F"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645";
    const { $windowSize } = useNuxtApp();
    useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["xs"])) {
        _push(ssrRenderComponent(mobile, { data: _ctx.data }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["sm", "md", "lg", "xl"])) {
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
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-rY_yburu.mjs.map
