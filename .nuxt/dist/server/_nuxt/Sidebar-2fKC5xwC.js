import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { b as useNuxtApp, l as useRoute, e as useAuthStore, u as useRouter } from "../server.mjs";
import { reactive, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrRenderClass, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import "ufo";
import "hookable";
import "ofetch";
import "#internal/nuxt/paths";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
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
          title: "خانه",
          icon: "home",
          routes: ["/account"]
        },
        {
          path: "/account/request",
          title: "درخواست وام",
          icon: "money-bill-plus",
          routes: ["/account/request", "/account/request/create", "/account/request/balon"]
        },
        {
          path: "/account/loan",
          title: "وام های من",
          icon: "money-bills",
          routes: ["/account/loan"]
        },
        {
          path: "/account/install",
          title: "قسط های من",
          icon: "money-bill-minus",
          routes: ["/account/install"]
        },
        {
          path: "/account/wallet",
          title: "اعتبار",
          icon: "briefcase-money",
          routes: ["/account/wallet"]
        },
        {
          path: "/account/CPG",
          title: "فاکتور ها",
          icon: "money-bills",
          routes: ["/account/CPG"]
        },
        {
          path: "/account/store",
          title: "فروشگاه ها",
          icon: "store",
          routes: ["/account/store"]
        },
        {
          path: "/account/transaction",
          title: "تراکنش های من",
          icon: "coin-card-transfer",
          routes: ["/account/transaction"]
        },
        {
          path: "/account/ticket",
          title: "پشتیبانی",
          icon: "chats-dots",
          routes: ["/account/ticket"]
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
      if ((_a = unref($windowSize)) == null ? void 0 : _a.widthCheck(["xs"])) {
        _push(`<ul class="list-group p-0 mb-4 w-100"><li class="list-group-item fw-bold border-0 rounded-0 py-3 px-0" style="${ssrRenderStyle({ "cursor": "pointer" })}">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          onClick: changeMenu,
          class: ["btn d-block w-100 text-end", [{ "btn-link": unref(route).path !== "/support" }, { "btn-primary": unref(route).path === "/support" }]],
          to: "/support"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<i class="${ssrRenderClass([[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "material-icons font-size-12 align-middle"])}"${_scopeId}>circle</i><span class="${ssrRenderClass([[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "me-1 font-size-14"])}"${_scopeId}>پشتیبانی</span>`);
            } else {
              return [
                createVNode("i", {
                  class: [[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "material-icons font-size-12 align-middle"]
                }, "circle", 2),
                createVNode("span", {
                  class: [[{ "text-white": unref(route).path === "/support" }, { "text-primary": unref(route).path !== "/support" }], "me-1 font-size-14"]
                }, "پشتیبانی", 2)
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
              _push2(`<i class="${ssrRenderClass([[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "material-icons font-size-12 align-middle"])}"${_scopeId}>circle</i><span class="${ssrRenderClass([[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "me-1 font-size-14"])}"${_scopeId}>ارتباط با ما</span>`);
            } else {
              return [
                createVNode("i", {
                  class: [[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "material-icons font-size-12 align-middle"]
                }, "circle", 2),
                createVNode("span", {
                  class: [[{ "text-white": unref(route).path === "/contact" }, { "text-primary": unref(route).path !== "/contact" }], "me-1 font-size-14"]
                }, "ارتباط با ما", 2)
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
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=Sidebar-2fKC5xwC.js.map
