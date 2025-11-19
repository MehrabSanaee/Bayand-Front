import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, l as useRoute, e as useAuthStore, u as useRouter } from './server.mjs';
import { useSSRContext, reactive, unref, withCtx, createVNode, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrRenderAttr, ssrRenderStyle, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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

const _imports_0 = publicAssetsURL("/images/logo-dark.png");
const _sfc_main = {
  __name: "MainHeader",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      default: "\u062E\u0627\u0646\u0647"
    },
    back: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    const { $helper, $windowSize } = useNuxtApp();
    const route = useRoute();
    const data = reactive({
      loaded: false,
      modalShow: false,
      menu: false,
      navItems: [
        {
          path: "/account/edit",
          title: "\u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC",
          icon: "home"
        },
        {
          path: "/account/wallet",
          title: "\u0627\u0639\u062A\u0628\u0627\u0631",
          icon: "briefcase-money"
        },
        {
          path: "/account/store",
          title: "\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627",
          icon: "store"
        },
        {
          path: "/account/transaction",
          title: "\u062A\u0631\u0627\u06A9\u0646\u0634 \u0647\u0627\u06CC \u0645\u0646",
          icon: "coin-card-transfer"
        },
        {
          path: "/account/ticket",
          title: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC",
          icon: "chats-dots"
        },
        {
          path: "/account/about",
          title: "\u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0627",
          icon: "check-circle"
        }
      ]
    });
    const props = __props;
    useAuthStore();
    const changeMenu = () => {
      data.menu = !data.menu;
    };
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<!--[-->`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<div data-v-e07adc7c><header class="main" data-v-e07adc7c><div class="container" data-v-e07adc7c><div class="row" data-v-e07adc7c><div class="col" data-v-e07adc7c><nav class="navbar navbar-expand-lg navbar-light bg-transparent" data-v-e07adc7c><div class="container-fluid" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/",
          class: "navbar-brand"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img alt="Logo"${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "height": "40px" })}" data-v-e07adc7c${_scopeId}>`);
            } else {
              return [
                createVNode("img", {
                  alt: "Logo",
                  src: _imports_0,
                  style: { "height": "40px" }
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation" data-v-e07adc7c><span class="navbar-toggler-icon" data-v-e07adc7c></span></button><div class="collapse navbar-collapse d-flex align-items-center justify-content-between" id="navbarNav" data-v-e07adc7c><ul class="navbar-nav" data-v-e07adc7c><li class="nav-item" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/",
          class: "nav-link font-size-14 text-black",
          "aria-current": "page"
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
        _push(`</li><li class="nav-item" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/mag",
          class: "nav-link font-size-14 text-black",
          "aria-current": "page"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u0645\u062C\u0644\u0647`);
            } else {
              return [
                createTextVNode("\u0645\u062C\u0644\u0647")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li class="nav-item" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/condition",
          class: "nav-link font-size-14 text-black",
          "aria-current": "page"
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
        _push(`</li><li class="nav-item" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/contact",
          class: "nav-link font-size-14 text-black",
          "aria-current": "page"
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
        _push(`</li><li class="nav-item" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/about",
          class: "nav-link font-size-14 text-black",
          "aria-current": "page"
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
        _push(`</li><li class="nav-item me-auto" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/about",
          class: "nav-link font-size-14 text-black",
          "aria-current": "page"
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
        _push(`</li></ul><ul class="navbar-nav" data-v-e07adc7c><li class="nav-item me-auto" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/about",
          class: "btn btn-primary font-size-14 py-2",
          "aria-current": "page"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC`);
            } else {
              return [
                createTextVNode("\u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li></ul></div></div></nav></div></div></div></header></div>`);
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["xs"])) {
        _push(`<div data-v-e07adc7c><div class="container" data-v-e07adc7c><div class="row fixed-top" style="${ssrRenderStyle({ "z-index": "1000" })}" data-v-e07adc7c><div class="col-12" style="${ssrRenderStyle({ "z-index": "103" })}" data-v-e07adc7c><div class="card border-bottom bg-primary" style="${ssrRenderStyle({ "border-radius": "0 0 1rem 1rem !important" })}" data-v-e07adc7c><div class="card-body d-flex align-items-center justify-content-start py-4" data-v-e07adc7c><span aria-controls="offcanvasRight" class="text-white d-flex align-items-center justify-content-center w-50-px" data-bs-target="#offcanvasRight" data-bs-toggle="offcanvas" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#FFF",
          name: "menu-right",
          size: "30",
          type: "regular"
        }, null, _parent));
        _push(`</span><span class="text-white font-size-18 fw-bold px-1" data-v-e07adc7c>${ssrInterpolate(props.title)}</span></div></div></div></div></div><div id="offcanvasRight" aria-labelledby="offcanvasRightLabel" class="offcanvas offcanvas-end shadow-sm" tabindex="-1" data-v-e07adc7c><div class="offcanvas-body" data-v-e07adc7c><div class="row" data-v-e07adc7c><div class="col-12 my-2" data-v-e07adc7c><a class="d-flex align-items-center text-dark" href="#" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-3",
          color: "#837AD6",
          name: "user-circle",
          size: "50",
          type: "regular"
        }, null, _parent));
        _push(`<div class="d-flex align-items-start justify-content-center flex-column" data-v-e07adc7c><p class="mb-2" data-v-e07adc7c><span data-v-e07adc7c> \u0627\u0645\u06CC\u062F \u0639\u0632\u06CC\u0632 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC. </span></p><p class="m-0 number-format" data-v-e07adc7c>09121234567</p></div></a></div></div><div class="col-12 px-2 my-2" data-v-e07adc7c><div class="alert alert-info border border-1 border-info border-dashed bg-info-subtle d-flex align-items-start justify-content-center" role="alert" data-v-e07adc7c><div class="row" data-v-e07adc7c><div class="col-12 mb-2 d-flex align-items-center justify-content-between" data-v-e07adc7c><span class="font-size-15 text-primary fw-bold" data-v-e07adc7c>\u0627\u0639\u062A\u0628\u0627\u0631 \u062E\u0631\u06CC\u062F \u0628\u062F\u0648\u0646 \u0628\u0647\u0631\u0647</span><span class="font-size-10 text-primary" data-v-e07adc7c> \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F <i class="fa fa-chevron-left align-middle font-size-8" data-v-e07adc7c></i></span></div><div class="col-12 d-flex align-items-center justify-content-center" data-v-e07adc7c><span class="font-size-20 fw-bold text-dark" data-v-e07adc7c>${ssrInterpolate(unref($helper).getCurrency(1e8))} \u0631\u06CC\u0627\u0644 </span></div></div></div></div><div class="col-12 px-2 my-2" data-v-e07adc7c><div class="alert alert-success border border-1 border-success border-dashed bg-success-subtle d-flex align-items-start justify-content-center" role="alert" data-v-e07adc7c><div class="row" data-v-e07adc7c><div class="col-12 mb-2 d-flex align-items-center justify-content-between" data-v-e07adc7c><span class="font-size-15 text-primary fw-bold" data-v-e07adc7c>\u0627\u0639\u062A\u0628\u0627\u0631 \u0648\u0627\u0645</span><span class="font-size-10 text-primary" data-v-e07adc7c> \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F <i class="fa fa-chevron-left align-middle font-size-8" data-v-e07adc7c></i></span></div><div class="col-12 d-flex align-items-center justify-content-center" data-v-e07adc7c><span class="font-size-20 fw-bold text-dark" data-v-e07adc7c>${ssrInterpolate(unref($helper).getCurrency(1e8))} \u0631\u06CC\u0627\u0644 </span></div></div></div></div><div class="col-12 my-2" data-v-e07adc7c><ul class="list-group p-0 w-100" data-v-e07adc7c><!--[-->`);
        ssrRenderList(unref(data).navItems, (item, index) => {
          _push(`<li class="list-group-item fw-bold border-0 rounded-0 px-2" style="${ssrRenderStyle({ "cursor": "pointer" })}" data-v-e07adc7c>`);
          _push(ssrRenderComponent(_component_nuxt_link, {
            class: [[{ "btn-link": unref(route).path !== item.path }, { "btn-primary": unref(route).path === item.path }], "btn d-block w-100 text-end"],
            to: item.path,
            onClick: changeMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_font_icon, {
                  color: unref(route).path === item.path ? "#FFF" : "#837AD6",
                  name: item.icon,
                  class: "align-middle",
                  size: "30",
                  type: "regular"
                }, null, _parent2, _scopeId));
                _push2(`<span class="${ssrRenderClass([[{ "text-white": unref(route).path === item.path }, { "text-primary": unref(route).path !== item.path }], "me-1 font-size-14"])}" data-v-e07adc7c${_scopeId}>${ssrInterpolate(item.title)}</span>`);
              } else {
                return [
                  createVNode(_component_font_icon, {
                    color: unref(route).path === item.path ? "#FFF" : "#837AD6",
                    name: item.icon,
                    class: "align-middle",
                    size: "30",
                    type: "regular"
                  }, null, 8, ["color", "name"]),
                  createVNode("span", {
                    class: [[{ "text-white": unref(route).path === item.path }, { "text-primary": unref(route).path !== item.path }], "me-1 font-size-14"]
                  }, toDisplayString(item.title), 3)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--><li class="list-group-item border-0" data-v-e07adc7c><button class="btn btn-outline-danger d-block w-100" data-v-e07adc7c>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#D32F2F",
          name: "door-closed",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(` \u062E\u0631\u0648\u062C \u0627\u0632 \u062D\u0633\u0627\u0628 </button></li></ul></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/components/MainHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const MainHeader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e07adc7c"]]);

export { MainHeader as default };
//# sourceMappingURL=MainHeader-DEDRiiOz.mjs.map
