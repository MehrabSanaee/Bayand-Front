import { u as useHead } from './index-C2merokO.mjs';
import { reactive, unref, useSSRContext } from 'vue';
import { b as useNuxtApp } from './server.mjs';
import { u as useState } from './state-_I5XcLqc.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './mobile-jz0BbBpJ.mjs';
import _sfc_main$2 from './desktop-C4MWJLX-.mjs';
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
import './item-Bw-byYu3.mjs';
import './fontIcon-BeCvtKS8.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './nuxt-link-DRGY1ko4.mjs';
import './fetch-BlnRqqwB.mjs';
import './virtual_public-EcihYTCg.mjs';
import 'swiper/vue';
import 'moment-jalaali';
import './confirm-CE4wUoys.mjs';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u0644\u0646\u062F \u062A\u06A9"
    });
    const layoutTitle = useState("layoutTitle");
    layoutTitle.value = "\u0648\u0627\u0645 \u0647\u0627\u06CC \u0645\u0646";
    const { $windowSize } = useNuxtApp();
    const data = reactive({
      loaded: false,
      items: [
        {
          name: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0628\u0627\u0646\u06A9 \u0645\u0644\u062A",
          number: 1,
          per: 11e6,
          date: "1403/02/02",
          penalty: {
            type: 1,
            value: 1e6
          },
          price: 1e7,
          status: {
            id: 1,
            title: "\u067E\u0631\u062F\u0627\u062E\u062A \u0634\u062F\u0647",
            slug: "complete"
          }
        },
        {
          name: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0628\u0627\u0646\u06A9 \u0645\u0644\u062A",
          number: 2,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: "",
            value: "-"
          },
          price: 1e7,
          status: {
            id: 2,
            title: "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A",
            slug: "pending"
          }
        },
        {
          name: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0628\u0627\u0646\u06A9 \u0645\u0644\u062A",
          number: 3,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: 0,
            value: 1e6
          },
          price: 11e6,
          status: {
            id: 3,
            title: "\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0634\u062F\u0647",
            slug: "error"
          }
        },
        {
          name: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0628\u0627\u0646\u06A9 \u0645\u0644\u062A",
          number: 4,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: 0,
            value: 1e6
          },
          price: 11e6,
          status: {
            id: 3,
            title: "\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0634\u062F\u0647",
            slug: "error"
          }
        },
        {
          name: "\u0645\u0647\u0631\u0628\u0627\u0646\u06CC \u0628\u0627\u0646\u06A9 \u0645\u0644\u062A",
          number: 5,
          per: 1e7,
          date: "1403/02/02",
          penalty: {
            type: 0,
            value: 1e6
          },
          price: 11e6,
          status: {
            id: 3,
            title: "\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0634\u062F\u0647",
            slug: "error"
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/loan/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CcMn7dMj.mjs.map
