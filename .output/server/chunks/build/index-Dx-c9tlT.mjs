import { reactive, unref, useSSRContext } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { u as useHead } from './index-C2merokO.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-BKHyOKCr.mjs';
import _sfc_main$2 from './desktop-DneHR7TS.mjs';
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
import './nuxt-link-DRGY1ko4.mjs';
import './virtual_public-D7D2gNDn.mjs';
import './detail-BK-yjUjv.mjs';
import './filter-BAeXCR_-.mjs';
import './dropdown-D7c3HLvA.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u062A\u0631\u0627\u06A9\u0646\u0634 \u0647\u0627\u06CC \u0645\u0646"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "\u062A\u0631\u0627\u06A9\u0646\u0634 \u0647\u0627\u06CC \u0645\u0646";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false,
      items: []
    });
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/transaction/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Dx-c9tlT.mjs.map
