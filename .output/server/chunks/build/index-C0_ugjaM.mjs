import { reactive, unref, useSSRContext } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { u as useHead } from './index-C2merokO.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-DIjLNyp0.mjs';
import _sfc_main$2 from './desktop-DmecqiKS.mjs';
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
import './fetch-BlnRqqwB.mjs';
import './virtual_public-EcihYTCg.mjs';
import 'moment-jalaali';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false,
      items: [
        {
          title: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 1,
            title: "\u067E\u0627\u0633\u062E \u062F\u0627\u062F\u0647 \u0634\u062F\u0647",
            slug: "wait"
          }
        },
        {
          title: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 2,
            title: "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC",
            slug: "pending"
          }
        },
        {
          title: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 3,
            title: "\u0628\u0633\u062A\u0647 \u0634\u062F\u0647",
            slug: "done"
          }
        },
        {
          title: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 3,
            title: "\u0628\u0633\u062A\u0647 \u0634\u062F\u0647",
            slug: "done"
          }
        },
        {
          title: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645",
          code: "123456",
          date: "1403/02/02",
          status: {
            id: 3,
            title: "\u0628\u0633\u062A\u0647 \u0634\u062F\u0647",
            slug: "done"
          }
        }
      ]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/ticket/index/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-C0_ugjaM.mjs.map
