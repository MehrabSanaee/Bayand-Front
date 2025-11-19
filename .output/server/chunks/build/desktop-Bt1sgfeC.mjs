import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { mergeProps, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'vue-router';
import 'axios';

const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_nuxt_link = __nuxt_component_0;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "vh-100 d-flex align-items-center justify-content-center" }, _attrs))}><div class="w-200-px"><h1>404</h1><h4>\u0645\u062A\u0627\u0633\u0641\u0627\u0646\u0647 \u0645\u0633\u06CC\u0631 \u0631\u0627 \u0627\u0634\u062A\u0628\u0627\u0647 \u0622\u0645\u062F\u06CC\u062F!</h4>`);
  _push(ssrRenderComponent(_component_nuxt_link, {
    class: "btn btn-dark m-auto",
    to: "/"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`\u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC`);
      } else {
        return [
          createTextVNode("\u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/404/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const desktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { desktop as default };
//# sourceMappingURL=desktop-Bt1sgfeC.mjs.map
