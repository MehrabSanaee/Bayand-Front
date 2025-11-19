import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, l as useRoute } from './server.mjs';
import { withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-DfPvutVI.mjs';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import 'unhead';
import '@unhead/shared';
import 'vue-router';
import 'axios';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';

const _imports_1 = publicAssetsURL("/images/enemad.png");
const _sfc_main = {
  __name: "MainFooter",
  __ssrInlineRender: true,
  setup(__props) {
    useNuxtApp();
    useRoute();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<footer${ssrRenderAttrs(_attrs)}><div class="rounded-top bg-light py-5"><div class="container"><div class="row d-flex align-items-center justify-content-between"><div class="col-sm-3">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/",
        class: "mb-3 d-block"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img alt=""${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "height": "40px" })}"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                alt: "",
                src: _imports_0,
                style: { "height": "40px" }
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<p>\u0628\u0627\u06CC\u0646\u062F \u06CC\u06A9 \u067E\u0644\u062A\u0641\u0631\u0645 \u062F\u06CC\u062C\u06CC\u062A\u0627\u0644 \u0648 \u0647\u0648\u0634\u0645\u0646\u062F \u0627\u0633\u062A \u06A9\u0647 \u0628\u0627 \u0631\u0627\u0647 \u0627\u0646\u062F\u0627\u0632\u06CC \u06CC\u06A9 \u0628\u0633\u062A\u0631 \u0622\u0646\u0644\u0627\u06CC\u0646 \u0645\u0648\u062C\u0628 \u062A\u0633\u0647\u06CC\u0644 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0646\u0648\u0627\u0639 \u062E\u062F\u0645\u0627\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u062C\u0647\u062A \u062E\u0631\u06CC\u062F \u06A9\u0627\u0644\u0627 \u0648 \u062E\u062F\u0645\u0627\u062A \u0634\u062F\u0647 \u0627\u0633\u062A.</p></div><div class="col-sm-5"><div class="row"><div class="col-sm-12"><div class="row"><div class="col-sm-6">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/",
        class: "my-2 d-block text-center text-sm-end text-black"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u062E\u0627\u0646\u0647`);
          } else {
            return [
              createTextVNode("\u062E\u0627\u0646\u0647")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="https://bayand.ir/mag/" class="my-2 d-block text-center text-sm-end text-black">\u0645\u062C\u0644\u0647</a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/condition",
        class: "my-2 d-block text-center text-sm-end text-black"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u0642\u0648\u0627\u0646\u06CC\u0646 \u0648 \u0645\u0642\u0631\u0631\u0627\u062A`);
          } else {
            return [
              createTextVNode("\u0642\u0648\u0627\u0646\u06CC\u0646 \u0648 \u0645\u0642\u0631\u0631\u0627\u062A")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="col-sm-6">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/contact",
        class: "my-2 d-block text-center text-sm-end text-black"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u062A\u0645\u0627\u0633 \u0628\u0627 \u0645\u0627`);
          } else {
            return [
              createTextVNode("\u062A\u0645\u0627\u0633 \u0628\u0627 \u0645\u0627")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account/about",
        class: "my-2 d-block text-center text-sm-end text-black"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0627`);
          } else {
            return [
              createTextVNode("\u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0627")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div></div><div class="col-sm-2"><h5 class="fw-bold text-primary-dark">\u0647\u0645\u0631\u0627\u0647 \u0645\u0627 \u0628\u0627\u0634\u06CC\u062F</h5><ul class="list-group p-0 list-group-horizontal"><li class="list-group-item bg-transparent border-0 text-white px-1 pe-0">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "instagram",
        color: "#3022BB",
        type: "regular",
        size: "30"
      }, null, _parent));
      _push(`</li><li class="list-group-item bg-transparent border-0 text-white px-1">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "telegram",
        color: "#3022BB",
        type: "regular",
        size: "30"
      }, null, _parent));
      _push(`</li><li class="list-group-item bg-transparent border-0 text-white px-1">`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: "linkedin",
        color: "#3022BB",
        type: "regular",
        size: "30"
      }, null, _parent));
      _push(`</li></ul></div><div class="col-sm-2 d-flex align-items-center justify-content-center me-auto"><img${ssrRenderAttr("src", _imports_1)} class="h-120-px" alt=""></div><div class="col-sm-12 mt-4"><h5 class="fw-bold text-primary-dark">\u0628\u0627\u06CC\u0646\u062F</h5></div><div class="col-sm-12 my-2"><p class="font-size-12"> \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A\u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A\u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A\u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A\u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A \u0644\u0648\u0631\u0645 \u0627\u06CC\u067E\u0633\u0648\u0645 \u0645\u062A\u0646 \u0633\u0627\u062E\u062A\u06AF\u06CC \u0628\u0627 \u062A\u0648\u0644\u06CC\u062F \u0633\u0627\u062F\u06AF\u06CC \u0646\u0627\u0645\u0641\u0647\u0648\u0645 \u0627\u0632 \u0635\u0646\u0639\u062A \u0686\u0627\u067E \u0648 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0637\u0631\u0627\u062D\u0627\u0646 \u06AF\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0633\u062A </p></div></div><div class="col-sm-12"><p class="heading-with-lines font-size-10">\u062A\u0645\u0627\u0645\u06CC \u062D\u0642\u0648\u0642 \u060C \u0645\u062A\u0639\u0644\u0642 \u0628\u0647 \u0634\u0631\u06A9\u062A \u0628\u0627\u06CC\u0646\u062F \u0627\u0633\u062A.</p></div></div></div></footer>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/components/MainFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=MainFooter-Z-qbFNTu.mjs.map
