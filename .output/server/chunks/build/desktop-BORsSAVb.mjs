import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { u as useRouter } from './server.mjs';
import { mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './man-BrfA9mFu.mjs';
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

const _sfc_main = {
  __name: "desktop",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mt-5" }, _attrs))} data-v-164358e1><div class="row d-flex align-items-center justify-content-center" data-v-164358e1><div class="col-md-10" data-v-164358e1><div class="row" data-v-164358e1><div class="col-sm-12 px-0 my-3 d-flex align-items-center justify-content-end" data-v-164358e1>`);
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
            _push2(` \u0628\u0627\u0632\u06AF\u0634\u062A `);
          } else {
            return [
              createVNode(_component_font_icon, {
                color: "#3022BB",
                name: "angle-right-circle",
                size: "20",
                type: "regular"
              }),
              createTextVNode(" \u0628\u0627\u0632\u06AF\u0634\u062A ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="col-sm-12" data-v-164358e1><div class="card" data-v-164358e1><div class="card-body py-0" data-v-164358e1><div class="row h-500-px" data-v-164358e1><div class="col-md-6 py-5 d-flex flex-column justify-content-between" data-v-164358e1><h5 class="card-title" data-v-164358e1> \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E </h5><p class="card-text" data-v-164358e1> \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A. \u0686\u0627\u067E\u06AF\u0631\u0647\u0627 \u0648 \u0645\u062A\u0648\u0646 \u0628\u0644\u06A9\u0647 \u0631\u0648\u0632\u0646\u0627\u0645\u0647 \u0648 \u0645\u062C\u0644\u0647 \u062F\u0631 \u0633\u062A\u0648\u0646 \u0648 \u0633\u0637\u0631\u0622\u0646\u0686\u0646\u0627\u0646 \u06A9\u0647 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A \u0648 \u0628\u0631\u0627\u06CC \u0634\u0631\u0627\u06CC\u0637 \u0641\u0639\u0644\u06CC \u062A\u06A9\u0646\u0648\u0644\u0648\u0698\u06CC \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632 \u0648 \u06A9\u0627\u0631\u0628\u0631\u062F\u0647\u0627\u06CC \u0645\u062A\u0646\u0648\u0639 \u0628\u0627 \u0647\u062F\u0641 \u0628\u0647\u0628\u0648\u062F \u0627\u0628\u0632\u0627\u0631\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u062F\u06CC \u0645\u06CC \u0628\u0627\u0634\u062F. </p><address class="mt-3" data-v-164358e1><p data-v-164358e1>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "location-pin",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` \u062A\u0647\u0631\u0627\u0646\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u062A\u0647\u0631\u0627\u0646\u060C \u06A9\u0648\u0686\u0647 \u062A\u0647\u0631\u0627\u0646\u060C \u067E\u0644\u0627\u06A9 5 </p><p data-v-164358e1>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "phone",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` 021-12345678 </p><p data-v-164358e1>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "envelope",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` lendtech@gmail.com </p><p data-v-164358e1>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "instagram",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` lendtech </p></address></div><div class="col-md-6 ps-0 position-relative" data-v-164358e1><img alt="Image" class="rounded img-fluid position-absolute left-0-px bottom-0-px"${ssrRenderAttr("src", _imports_0)} data-v-164358e1></div></div></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/about/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const desktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-164358e1"]]);

export { desktop as default };
//# sourceMappingURL=desktop-BORsSAVb.mjs.map
