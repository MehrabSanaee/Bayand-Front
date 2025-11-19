import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp, l as useRoute, e as useAuthStore, u as useRouter } from './server.mjs';
import { reactive, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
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
  __name: "Sidebar",
  __ssrInlineRender: true,
  props: {
    menu: {
      type: Boolean,
      default: false
    }
  },
  emits: ["update:menu"],
  setup(__props, { emit: __emit }) {
    const { $windowSize } = useNuxtApp();
    const route = useRoute();
    const meta = reactive({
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
          path: "/account/CPG",
          title: "\u0641\u0627\u06A9\u062A\u0648\u0631 \u0647\u0627",
          icon: "chats-dots",
          routes: ["/account/CPG"]
        }
      ]
    });
    const props = __props;
    const emit = __emit;
    const changeMenu = () => {
      emit("update:menu", !props.menu);
    };
    useAuthStore();
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "card border sidebar border-1 border-right-0 border-top-0 border-bottom-0 border- rounded-0",
        style: { "min-height": "100%", "top": "0" }
      }, _attrs))}><div class="card-body d-flex align-items-center flex-column py-3">`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["xs"])) {
        _push(`<ul class="list-group p-0 mb-4 w-100"><li class="list-group-item fw-bold border-0 rounded-0 py-3 px-0" style="${ssrRenderStyle({ "cursor": "pointer" })}">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          onClick: changeMenu,
          class: ["btn d-block w-100 text-end", [{ "btn-link": unref(route).path !== "/support" }, { "btn-primary": unref(route).path === "/support" }]],
          to: "/support"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<i class="${ssrRenderClass([[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "material-icons font-size-12 align-middle"])}"${_scopeId}>circle</i><span class="${ssrRenderClass([[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "me-1 font-size-14"])}"${_scopeId}>\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC</span>`);
            } else {
              return [
                createVNode("i", {
                  class: [[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "material-icons font-size-12 align-middle"]
                }, "circle", 2),
                createVNode("span", {
                  class: [[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "me-1 font-size-14"]
                }, "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC", 2)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li class="list-group-item fw-bold border-0 rounded-0 py-3 px-0" style="${ssrRenderStyle({ "cursor": "pointer" })}">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          onClick: changeMenu,
          class: ["btn d-block w-100 text-end", [{ "btn-link": unref(route).path !== "/contact" }, { "btn-prima  ry": unref(route).path === "/contact" }]],
          to: "/contact"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<i class="${ssrRenderClass([[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "material-icons font-size-12 align-middle"])}"${_scopeId}>circle</i><span class="${ssrRenderClass([[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "me-1 font-size-14"])}"${_scopeId}>\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0645\u0627</span>`);
            } else {
              return [
                createVNode("i", {
                  class: [[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "material-icons font-size-12 align-middle"]
                }, "circle", 2),
                createVNode("span", {
                  class: [[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "me-1 font-size-14"]
                }, "\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0645\u0627", 2)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li></ul>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<ul class="list-group p-0 w-100"><!--[-->`);
      ssrRenderList(unref(meta).navItems, (item, index) => {
        _push(`<li class="list-group-item fw-bold border-0 rounded-0 py-1 px-0" style="${ssrRenderStyle({ "cursor": "pointer" })}">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          onClick: changeMenu,
          style: { "height": "45px !important", "line-height": "1" },
          class: ["btn d-block w-100 text-end", [{ "btn-link": !item.routes.includes(unref(route).path) }, { "btn-primary": item.routes.includes(unref(route).path) }]],
          to: item.path
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_font_icon, {
                name: item.icon,
                type: "regular",
                size: "30",
                color: item.routes.includes(unref(route).path) ? "#FFF" : "#837AD6",
                class: "align-middle"
              }, null, _parent2, _scopeId));
              _push2(`<span class="${ssrRenderClass([[{ "text-white": item.routes.includes(unref(route).path) }, { "text-primary": !item.routes.includes(unref(route).path) }], "me-1 font-size-14"])}"${_scopeId}>${ssrInterpolate(item.title)}</span>`);
            } else {
              return [
                createVNode(_component_font_icon, {
                  name: item.icon,
                  type: "regular",
                  size: "30",
                  color: item.routes.includes(unref(route).path) ? "#FFF" : "#837AD6",
                  class: "align-middle"
                }, null, 8, ["name", "color"]),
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
      _push(`<!--]--></ul></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/components/Sidebar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=Sidebar-B0q5hFLz.mjs.map
