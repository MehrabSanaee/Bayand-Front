import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { u as useRouter } from './server.mjs';
import { mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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

const _sfc_main = {
  __name: "mobile",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row d-flex align-items-center justify-content-center" }, _attrs))}><div class="col-12 d-flex align-items-center justify-content-start">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account",
        class: "text-primary fs-6 mx-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_font_icon, {
              color: "#3022BB",
              name: "angle-right-circle",
              size: "20",
              type: "regular"
            }, null, _parent2, _scopeId));
            _push2(` \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062A\u06CC\u06A9\u062A \u0647\u0627 `);
          } else {
            return [
              createVNode(_component_font_icon, {
                color: "#3022BB",
                name: "angle-right-circle",
                size: "20",
                type: "regular"
              }),
              createTextVNode(" \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062A\u06CC\u06A9\u062A \u0647\u0627 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="col-12"><form><div class="row g-3 mt-1 px-4"><div class="col-md-6"><label for="orgName" class="form-label">\u0646\u0627\u0645 \u0633\u0627\u0632\u0645\u0627\u0646*</label><input type="text" class="form-control py-3 border border-1" id="orgName"></div><div class="col-md-6"><label for="agentName" class="form-label">\u0646\u0627\u0645 \u0646\u0645\u0627\u06CC\u0646\u062F\u0647 \u0633\u0627\u0632\u0645\u0627\u0646*</label><input type="text" class="form-control py-3 border border-1" id="agentName"></div></div><div class="row g-3 mt-1 px-4"><div class="col-md-6"><label for="agentPosition" class="form-label">\u0633\u0645\u062A \u0646\u0645\u0627\u06CC\u0646\u062F\u0647 \u0633\u0627\u0632\u0645\u0627\u0646*</label><input type="text" class="form-control py-3 border border-1" id="agentPosition"></div><div class="col-md-6"><label for="agentContact" class="form-label">\u0634\u0645\u0627\u0631\u0647 \u062A\u0645\u0627\u0633 \u0646\u0645\u0627\u06CC\u0646\u062F\u0647 \u0633\u0627\u0632\u0645\u0627\u0646*</label><input type="text" class="form-control py-3 border border-1" id="agentContact"></div></div><div class="row g-3 mt-1 px-4"><div class="col-md-6"><label for="email" class="form-label">\u0627\u06CC\u0645\u06CC\u0644</label><input type="email" class="form-control py-3 border border-1 text-center" id="email" placeholder="LandTech@example.com"></div><div class="col-md-6"><label for="orgContact" class="form-label">\u0634\u0645\u0627\u0631\u0647 \u062A\u0645\u0627\u0633 \u0633\u0627\u0632\u0645\u0627\u0646</label><input type="text" class="form-control py-3 border border-1"></div></div><div class="row g-3 mt-2 px-4"><div class="col-12"><label for="description" class="form-label">\u062A\u0648\u0636\u06CC\u062D\u0627\u062A*</label><textarea class="form-control py-3 border border-1" id="description" rows="3"></textarea></div></div><div class="mt-3 mb-3 px-4"><button type="submit" class="btn btn-primary d-block py-2 w-100">\u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A</button></div></form></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/credit/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=mobile-C9NhcdwF.mjs.map
