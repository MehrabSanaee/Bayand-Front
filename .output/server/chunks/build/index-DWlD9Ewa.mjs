import { unref, useSSRContext } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { u as useHead } from './index-C2merokO.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-BVUKZKS8.mjs';
import _sfc_main$2 from './desktop-DUbKJq-h.mjs';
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
import './nuxt-link-DRGY1ko4.mjs';
import './fontIcon-BeCvtKS8.mjs';
import './virtual_public-DfPvutVI.mjs';
import './virtual_public-C_ve2a-U.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { $windowSize } = useNuxtApp();
    useHead({
      title: "\u0648\u0631\u0648\u062F"
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["xs"])) {
        _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/auth/login/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DWlD9Ewa.mjs.map
