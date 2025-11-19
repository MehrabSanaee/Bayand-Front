import { u as useHead } from './index-C2merokO.mjs';
import { b as useNuxtApp } from './server.mjs';
import { reactive, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-Bj9WBcp-.mjs';
import _sfc_main$2 from './desktop-D66oChhp.mjs';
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
import './step1-B_cgLmuq.mjs';
import './fontIcon-BeCvtKS8.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './fetch-BlnRqqwB.mjs';
import './step2-D5t8vyk1.mjs';
import './step3-CSxDlJJO.mjs';
import './step4-0rk0hxDz.mjs';
import './fileUpload-C2X8rPPg.mjs';
import 'ldrs';
import './step6-a-VU_cp6.mjs';
import './step5-CwBXPxuR.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u0644\u0646\u062F \u062A\u06A9"
    });
    const { $windowSize } = useNuxtApp();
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-B_ROyckE.mjs.map
