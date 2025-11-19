import { u as useHead } from './index-C2merokO.mjs';
import { reactive, unref, useSSRContext } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import mobile from './mobile-DIom5esM.mjs';
import _sfc_main$1 from './desktop-C3c6hsTj.mjs';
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
import './item-B02QSnSs.mjs';
import './fontIcon-BeCvtKS8.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './fetch-BlnRqqwB.mjs';
import 'swiper/vue';
import './progressBar-DktRc8_R.mjs';
import 'moment-jalaali';
import './nuxt-link-DRGY1ko4.mjs';
import './confirm-CE4wUoys.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u062E\u0627\u0646\u0647"
    });
    useState("layoutTitle");
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false
    });
    useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["xs"])) {
        _push(ssrRenderComponent(mobile, { data: unref(data) }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(ssrRenderComponent(_sfc_main$1, { data: unref(data) }, null, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/index/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BnpNJAAV.mjs.map
