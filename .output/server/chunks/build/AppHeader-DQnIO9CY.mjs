import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { useSSRContext, computed, reactive, unref, withCtx, createVNode, createTextVNode, toDisplayString } from 'vue';
import { e as useAuthStore, b as useNuxtApp, l as useRoute, u as useRouter } from './server.mjs';
import { ssrRenderComponent, ssrRenderAttr, ssrRenderStyle, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { _ as _imports_0 } from './virtual_public-DfPvutVI.mjs';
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
  __name: "AppHeader",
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
    const auth = useAuthStore();
    const user = computed(() => auth.fetchUser() || { fname: "", phone: "" });
    const { $helper, $windowSize } = useNuxtApp();
    const route = useRoute();
    const data = reactive({
      loaded: false,
      modalShow: false,
      menu: false,
      navItems: [
        {
          path: "/account",
          title: "\u062E\u0627\u0646\u0647",
          icon: "home",
          routes: ["/account"]
        },
        {
          path: "/account/request",
          title: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645",
          icon: "money-bill-plus",
          routes: ["/account/request", "/account/request/create"]
        },
        {
          path: "/account/loan",
          title: "\u0648\u0627\u0645 \u0647\u0627\u06CC \u0645\u0646",
          icon: "money-bills",
          routes: ["/account/loan"]
        },
        {
          path: "/account/install",
          title: "\u0642\u0633\u0637 \u0647\u0627\u06CC \u0645\u0646",
          icon: "money-bill-minus",
          routes: ["/account/install"]
        },
        {
          path: "/account/wallet",
          title: "\u0627\u0639\u062A\u0628\u0627\u0631",
          icon: "briefcase-money",
          routes: ["/account/wallet"]
        },
        {
          path: "/account/CPG",
          title: "\u0641\u0627\u06A9\u062A\u0648\u0631 \u0647\u0627",
          icon: "briefcase-money",
          routes: ["/account/CPG"]
        },
        {
          path: "/account/store",
          title: "\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0647\u0627",
          icon: "store",
          routes: ["/account/store"]
        },
        {
          path: "/account/transaction",
          title: "\u062A\u0631\u0627\u06A9\u0646\u0634 \u0647\u0627\u06CC \u0645\u0646",
          icon: "coin-card-transfer",
          routes: ["/account/transaction"]
        },
        {
          path: "/account/ticket",
          title: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC",
          icon: "chats-dots",
          routes: ["/account/ticket"]
        },
        {
          path: "/account/about",
          title: "\u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0627",
          icon: "check-circle",
          routes: ["/account/about"]
        }
      ]
    });
    const props = __props;
    const changeMenu = () => {
      let btn = (undefined).getElementsByClassName("menu-btn");
      btn[0].click();
    };
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<!--[-->`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<div data-v-9e56e1c3><header class="account" data-v-9e56e1c3><div class="container-fluid" data-v-9e56e1c3><div class="row d-flex align-items-center justify-content-between" data-v-9e56e1c3><div class="col d-flex align-items-center justify-content-start" data-v-9e56e1c3><nav class="navbar" data-v-9e56e1c3><div class="navbar-brand ms-5" data-v-9e56e1c3>`);
        _push(ssrRenderComponent(_component_nuxt_link, { to: "/" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<img alt="Logo"${ssrRenderAttr("src", _imports_0)} style="${ssrRenderStyle({ "height": "40px" })}" data-v-9e56e1c3${_scopeId}>`);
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
        _push(`</div></nav></div><div class="col d-flex align-items-center justify-content-end" data-v-9e56e1c3><nav class="navbar" data-v-9e56e1c3><div class="nav-item dropdown" data-v-9e56e1c3><a class="nav-link dropdown-toggle header-nav-item d-flex align-items-center text-dark" data-bs-toggle="dropdown" href="#" role="button" data-v-9e56e1c3>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-3",
          color: "#837AD6",
          name: "user-circle",
          size: "50",
          type: "regular"
        }, null, _parent));
        _push(`<div class="d-flex align-items-start justify-content-center flex-column" data-v-9e56e1c3><p class="mb-2" data-v-9e56e1c3><span data-v-9e56e1c3>${ssrInterpolate(unref(user).fname)} \u0639\u0632\u06CC\u0632 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC </span>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-1",
          name: "angle-down",
          size: "20",
          type: "filled"
        }, null, _parent));
        _push(`</p><p class="m-0 number-format" data-v-9e56e1c3>${ssrInterpolate(unref(user).phone)}</p></div></a><ul class="dropdown-menu dropdown-menu-end" data-v-9e56e1c3><li class="my-2" data-v-9e56e1c3>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          class: "dropdown-item text-end text-dark",
          to: "/account/edit"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_font_icon, {
                color: "#837AD6",
                name: "user-square",
                size: "25",
                type: "regular"
              }, null, _parent2, _scopeId));
              _push2(` \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC `);
            } else {
              return [
                createVNode(_component_font_icon, {
                  color: "#837AD6",
                  name: "user-square",
                  size: "25",
                  type: "regular"
                }),
                createTextVNode(" \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li class="my-4" data-v-9e56e1c3><button class="btn btn-outline-danger d-block w-100" data-v-9e56e1c3>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#D32F2F",
          name: "door-closed",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(` \u062E\u0631\u0648\u062C \u0627\u0632 \u062D\u0633\u0627\u0628 </button></li></ul></div></nav></div></div></div></header></div>`);
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["xs"])) {
        _push(`<div data-v-9e56e1c3><div class="container" data-v-9e56e1c3><div class="row fixed-top" style="${ssrRenderStyle({ "z-index": "1000" })}" data-v-9e56e1c3><div class="col-12" style="${ssrRenderStyle({ "z-index": "103" })}" data-v-9e56e1c3><div class="card border-bottom bg-primary" style="${ssrRenderStyle({ "border-radius": "0 0 1rem 1rem !important" })}" data-v-9e56e1c3><div class="card-body d-flex align-items-center justify-content-start py-4" data-v-9e56e1c3><span aria-controls="offcanvasRight" class="text-white d-flex align-items-center justify-content-center w-50-px menu-btn" data-bs-target="#offcanvasRight" data-bs-toggle="offcanvas" data-v-9e56e1c3>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#FFF",
          name: "menu-right",
          size: "30",
          type: "regular"
        }, null, _parent));
        _push(`</span><span class="text-white font-size-18 fw-bold px-1" data-v-9e56e1c3>${ssrInterpolate(props.title)}</span></div></div></div></div></div><div id="offcanvasRight" aria-labelledby="offcanvasRightLabel" class="offcanvas offcanvas-end shadow-sm" tabindex="-1" data-v-9e56e1c3><div class="offcanvas-body px-3" data-v-9e56e1c3><div class="row" style="${ssrRenderStyle({ "overflow-y": "scroll" })}" data-v-9e56e1c3><div class="col-12 my-2" data-v-9e56e1c3><a class="d-flex align-items-center text-dark" href="#" data-v-9e56e1c3>`);
        _push(ssrRenderComponent(_component_font_icon, {
          class: "mx-3",
          color: "#837AD6",
          name: "user-circle",
          size: "50",
          type: "regular"
        }, null, _parent));
        _push(`<div class="d-flex align-items-start justify-content-center flex-column" data-v-9e56e1c3><p class="mb-2" data-v-9e56e1c3><span data-v-9e56e1c3>${ssrInterpolate(unref(user).fname)} \u0639\u0632\u06CC\u0632 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC </span></p><p class="m-0 number-format" data-v-9e56e1c3>${ssrInterpolate(unref(user).phone)}</p></div></a></div><div class="col-12 my-2" data-v-9e56e1c3><ul class="list-group p-0 w-100" data-v-9e56e1c3><!--[-->`);
        ssrRenderList(unref(data).navItems, (item, index) => {
          _push(`<li class="list-group-item fw-bold border-0 rounded-0 px-2 p-0" style="${ssrRenderStyle({ "cursor": "pointer" })}" data-v-9e56e1c3>`);
          _push(ssrRenderComponent(_component_nuxt_link, {
            class: [[{ "btn-link": !item.routes.includes(unref(route).path) }, { "btn-primary": item.routes.includes(unref(route).path) }], "btn d-block w-100 text-end"],
            to: item.path,
            onClick: changeMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_font_icon, {
                  color: item.routes.includes(unref(route).path) ? "#FFF" : "#837AD6",
                  name: item.icon,
                  class: "align-middle",
                  size: "30",
                  type: "regular"
                }, null, _parent2, _scopeId));
                _push2(`<span class="${ssrRenderClass([[{ "text-white": item.routes.includes(unref(route).path) }, { "text-primary": !item.routes.includes(unref(route).path) }], "me-1 font-size-14"])}" data-v-9e56e1c3${_scopeId}>${ssrInterpolate(item.title)}</span>`);
              } else {
                return [
                  createVNode(_component_font_icon, {
                    color: item.routes.includes(unref(route).path) ? "#FFF" : "#837AD6",
                    name: item.icon,
                    class: "align-middle",
                    size: "30",
                    type: "regular"
                  }, null, 8, ["color", "name"]),
                  createVNode("span", {
                    class: [[{ "text-white": item.routes.includes(unref(route).path) }, { "text-primary": !item.routes.includes(unref(route).path) }], "me-1 font-size-14"]
                  }, toDisplayString(item.title), 3)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--><li class="list-group-item border-0" data-v-9e56e1c3><button class="btn btn-outline-danger d-block w-100" data-v-9e56e1c3>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#D32F2F",
          name: "door-closed",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(` \u062E\u0631\u0648\u062C \u0627\u0632 \u062D\u0633\u0627\u0628 </button></li></ul></div></div></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/components/AppHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const AppHeader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9e56e1c3"]]);

export { AppHeader as default };
//# sourceMappingURL=AppHeader-DQnIO9CY.mjs.map
