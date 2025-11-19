import { u as useState } from './state-_I5XcLqc.mjs';
import { b as useNuxtApp, u as useRouter } from './server.mjs';
import { useSSRContext, unref } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import MainHeader from './MainHeader-DEDRiiOz.mjs';
import _sfc_main$1 from './MainFooter-Bwy46R5j.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
import './virtual_public-Bgid2a-x.mjs';

const _sfc_main = {
  __name: "main",
  __ssrInlineRender: true,
  setup(__props) {
    const layoutTitle = useState("layoutTitle");
    const { $windowSize } = useNuxtApp();
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-5e4cd35e>`);
      _push(ssrRenderComponent(MainHeader, { title: unref(layoutTitle) }, null, _parent));
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["sm", "md", "lg", "xl"])) {
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["xs"])) {
        _push(`<div class="container" data-v-5e4cd35e><div class="row" data-v-5e4cd35e><div class="col-sm-12" data-v-5e4cd35e><div class="wrapper-mobile" data-v-5e4cd35e>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/main.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const main = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5e4cd35e"]]);

export { main as default };
//# sourceMappingURL=main-awQ8OFeo.mjs.map
