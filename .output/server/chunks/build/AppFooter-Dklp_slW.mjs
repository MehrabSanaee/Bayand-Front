import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, l as useRoute } from './server.mjs';
import { unref, withCtx, createVNode, openBlock, createBlock, Fragment, createTextVNode, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-DfPvutVI.mjs';
import { _ as _imports_1 } from './virtual_public-Bgid2a-x.mjs';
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
  __name: "AppFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const { $windowSize } = useNuxtApp();
    const route = useRoute();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<footer${ssrRenderAttrs(_attrs)}>`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["xs"])) {
        _push(`<div class="w-100" style="${ssrRenderStyle({ "margin-bottom": "100px" })}"><div class="card shadow border-0 fixed-bottom m-auto" style="${ssrRenderStyle({ "width": "100%", "bottom": "0", "border-radius": "40px 40px 0 0", "z-index": "1044" })}"><div class="card-body d-flex align-items-center justify-content-between py-2 px-4">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          class: [[{ "btn-primary w-165-px": unref(route).path === "/account/loan" }, { "btn-link w-50-px px-0": unref(route).path !== "/account/loan" }], "btn text-center font-size-12 d-block rounded-pill"],
          to: "/account/loan"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_font_icon, {
                name: "money-bills",
                type: "regular",
                color: unref(route).path === "/account/loan" ? "#FFF" : "#3022BB",
                class: "mx-2 align-middle",
                size: "25"
              }, null, _parent2, _scopeId));
              if (unref(route).path === "/account/loan") {
                _push2(`<!--[-->\u0648\u0627\u0645 \u0647\u0627\u06CC \u0645\u0646<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(_component_font_icon, {
                  name: "money-bills",
                  type: "regular",
                  color: unref(route).path === "/account/loan" ? "#FFF" : "#3022BB",
                  class: "mx-2 align-middle",
                  size: "25"
                }, null, 8, ["color"]),
                unref(route).path === "/account/loan" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createTextVNode("\u0648\u0627\u0645 \u0647\u0627\u06CC \u0645\u0646")
                ], 64)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_nuxt_link, {
          class: [[{ "btn-primary w-175-px": unref(route).path === "/account/install" }, { "btn-link w-50-px px-0": unref(route).path !== "/account/install" }], "btn text-center font-size-12 d-block rounded-pill"],
          to: "/account/install"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_font_icon, {
                name: "money-bill-minus",
                type: "regular",
                color: unref(route).path === "/account/install" ? "#FFF" : "#3022BB",
                class: "mx-2 align-middle",
                size: "25"
              }, null, _parent2, _scopeId));
              if (unref(route).path === "/account/install") {
                _push2(`<!--[-->\u0642\u0633\u0637 \u0647\u0627\u06CC \u0645\u0646<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(_component_font_icon, {
                  name: "money-bill-minus",
                  type: "regular",
                  color: unref(route).path === "/account/install" ? "#FFF" : "#3022BB",
                  class: "mx-2 align-middle",
                  size: "25"
                }, null, 8, ["color"]),
                unref(route).path === "/account/install" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createTextVNode("\u0642\u0633\u0637 \u0647\u0627\u06CC \u0645\u0646")
                ], 64)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_nuxt_link, {
          class: [[{ "btn-primary w-120-px": unref(route).path === "/account" }, { "btn-link w-50-px px-0": unref(route).path !== "/account" }], "btn text-center font-size-12 d-block rounded-pill"],
          to: "/account"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_font_icon, {
                name: "home",
                type: "regular",
                color: unref(route).path === "/account" ? "#FFF" : "#3022BB",
                class: "mx-2 align-middle",
                size: "25"
              }, null, _parent2, _scopeId));
              if (unref(route).path === "/account") {
                _push2(`<!--[-->\u062E\u0627\u0646\u0647<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(_component_font_icon, {
                  name: "home",
                  type: "regular",
                  color: unref(route).path === "/account" ? "#FFF" : "#3022BB",
                  class: "mx-2 align-middle",
                  size: "25"
                }, null, 8, ["color"]),
                unref(route).path === "/account" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createTextVNode("\u062E\u0627\u0646\u0647")
                ], 64)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_nuxt_link, {
          class: [[{ "btn-primary w-200-px": unref(route).path === "/account/request" }, { "btn-link w-50-px px-0": unref(route).path !== "/account/request" }], "btn text-center font-size-12 d-block rounded-pill"],
          to: "/account/request"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_font_icon, {
                name: "money-bill-plus",
                type: "regular",
                color: unref(route).path === "/account/request" ? "#FFF" : "#3022BB",
                class: "mx-2 align-middle",
                size: "25"
              }, null, _parent2, _scopeId));
              if (unref(route).path === "/account/request") {
                _push2(`<!--[-->\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(_component_font_icon, {
                  name: "money-bill-plus",
                  type: "regular",
                  color: unref(route).path === "/account/request" ? "#FFF" : "#3022BB",
                  class: "mx-2 align-middle",
                  size: "25"
                }, null, 8, ["color"]),
                unref(route).path === "/account/request" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createTextVNode("\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645")
                ], 64)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_nuxt_link, {
          class: [[{ "btn-primary w-180-px": unref(route).path === "/account/store" }, { "btn-link w-50-px px-0": unref(route).path !== "/account/store" }], "btn text-center font-size-12 d-block rounded-pill"],
          to: "/account/store"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_font_icon, {
                name: "store",
                type: "regular",
                color: unref(route).path === "/account/store" ? "#FFF" : "#3022BB",
                class: "mx-2 align-middle",
                size: "25"
              }, null, _parent2, _scopeId));
              if (unref(route).path === "/account/store") {
                _push2(`<!--[-->\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(_component_font_icon, {
                  name: "store",
                  type: "regular",
                  color: unref(route).path === "/account/store" ? "#FFF" : "#3022BB",
                  class: "mx-2 align-middle",
                  size: "25"
                }, null, 8, ["color"]),
                unref(route).path === "/account/store" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createTextVNode("\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627")
                ], 64)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<div class="border-1 border-top border-bottom-0 border-left-0 border-right-0 border-light py-3"><div class="container-fluid"><div class="row d-flex align-items-center justify-content-between"><div class="col-sm-2">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/",
          class: "mb-3 d-block"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img alt=""${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "height": "40px", "padding-right": "30px" })}"${_scopeId}>`);
            } else {
              return [
                createVNode("img", {
                  alt: "",
                  src: _imports_0,
                  style: { "height": "40px", "padding-right": "30px" }
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="col-sm-5"><p class="mb-0">\u0628\u0627\u06CC\u0646\u062F \u06CC\u06A9 \u067E\u0644\u062A\u0641\u0631\u0645 \u062F\u06CC\u062C\u06CC\u062A\u0627\u0644 \u0648 \u0647\u0648\u0634\u0645\u0646\u062F \u0627\u0633\u062A \u06A9\u0647 \u0628\u0627 \u0631\u0627\u0647 \u0627\u0646\u062F\u0627\u0632\u06CC \u06CC\u06A9 \u0628\u0633\u062A\u0631 \u0622\u0646\u0644\u0627\u06CC\u0646 \u0645\u0648\u062C\u0628 \u062A\u0633\u0647\u06CC\u0644 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0646\u0648\u0627\u0639 \u062E\u062F\u0645\u0627\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u06CC \u062C\u0647\u062A \u062E\u0631\u06CC\u062F \u06A9\u0627\u0644\u0627 \u0648 \u062E\u062F\u0645\u0627\u062A \u0634\u062F\u0647 \u0627\u0633\u062A.</p></div><div class="col-sm-3"><div class="row"><div class="col-sm-10 m-auto"><div class="row"><div class="col-6">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/credit",
          class: "my-2 d-block text-center text-sm-end text-dark fw-bold"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0627\u0632\u0645\u0627\u0646\u06CC`);
            } else {
              return [
                createTextVNode("\u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0627\u0632\u0645\u0627\u0646\u06CC")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/store/create",
          class: "my-2 d-block text-center text-sm-end text-dark fw-bold"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u062B\u0628\u062A \u0646\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647`);
            } else {
              return [
                createTextVNode("\u062B\u0628\u062A \u0646\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div class="col-6">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/about",
          class: "my-2 d-block text-center text-sm-end text-dark fw-bold"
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
        _push(`<a href="https://bayand.ir/mag/" class="my-2 d-block text-center text-sm-end text-dark fw-bold">\u0628\u0644\u0627\u06AF</a></div></div></div></div></div><div class="col-sm-2 d-flex align-items-center justify-content-center me-auto"><img${ssrRenderAttr("src", _imports_1)} alt=""></div></div><div class="row d-flex align-items-end justify-content-between"><div class="col-sm-5 offset-2 mb-3"></div><div class="col-sm-2 d-flex align-items-end justify-content-around"></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</footer>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/components/AppFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=AppFooter-Dklp_slW.mjs.map
