import { reactive, unref, useSSRContext } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { u as useHead } from './index-C2merokO.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-BNjQ_uHS.mjs';
import _sfc_main$2 from './desktop-CB8jtgjp.mjs';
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
import './item-CyG2TuEO.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './fontIcon-BeCvtKS8.mjs';
import './nuxt-link-DRGY1ko4.mjs';
import './fetch-BlnRqqwB.mjs';
import './virtual_public-EcihYTCg.mjs';
import './detail-BK-yjUjv.mjs';
import './filter-BAeXCR_-.mjs';
import 'swiper/vue';
import 'moment-jalaali';
import './progressBar-DktRc8_R.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u0627\u0639\u062A\u0628\u0627\u0631"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "\u0627\u0639\u062A\u0628\u0627\u0631";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false,
      items: []
    });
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/wallet/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-e-DxsL0M.mjs.map
