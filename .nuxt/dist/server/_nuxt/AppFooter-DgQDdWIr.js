import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { b as useNuxtApp, l as useRoute } from "../server.mjs";
import { unref, withCtx, createVNode, openBlock, createBlock, Fragment, createTextVNode, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent } from "vue/server-renderer";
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
      if ((_a = unref($windowSize)) == null ? void 0 : _a.widthCheck(["xs"])) {
        _push(`<div class="w-100" style="${ssrRenderStyle({ "margin-bottom": "100px" })}"><div class="card shadow border-0 fixed-bottom m-auto" style="${ssrRenderStyle({ "background": "#ECEDEF", "width": "100%", "bottom": "0", "border-radius": "40px 40px 0 0", "z-index": "1044" })}"><div class="card-body d-flex align-items-center justify-content-between py-2 px-4">`);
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
                _push2(`<!--[-->وام های من<!--]-->`);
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
                  createTextVNode("وام های من")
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
                _push2(`<!--[-->قسط های من<!--]-->`);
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
                  createTextVNode("قسط های من")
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
                _push2(`<!--[-->خانه<!--]-->`);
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
                  createTextVNode("خانه")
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
                _push2(`<!--[-->درخواست وام<!--]-->`);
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
                  createTextVNode("درخواست وام")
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
                _push2(`<!--[-->فروشگاه ها<!--]-->`);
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
                  createTextVNode("فروشگاه ها")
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
      if ((_b = unref($windowSize)) == null ? void 0 : _b.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<div class="border-1 border-top border-bottom-0 border-left-0 border-right-0 border-light py-3"><div class="container-fluid"><div class="row d-flex align-items-center justify-content-between"><div class="col-sm-5 mr-2"><p class="mb-0" style="${ssrRenderStyle({ "margin-right": "30px" })}">بایند یک پلتفرم دیجیتال و هوشمند است که با راه اندازی یک بستر آنلاین موجب تسهیل در دریافت انواع خدمات اعتباری جهت خرید کالا و خدمات شده است.</p></div><div class="col-sm-5"><div class="row"><div class="col-sm-10 m-auto"><div class="row"><div class="col-6">`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: "/account/credit",
          class: "my-2 d-block text-center text-sm-end text-dark fw-bold"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` اعتبار سازمانی `);
            } else {
              return [
                createTextVNode(" اعتبار سازمانی ")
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
              _push2(`ثبت نام فروشگاه `);
            } else {
              return [
                createTextVNode("ثبت نام فروشگاه ")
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
              _push2(` درباره ما `);
            } else {
              return [
                createTextVNode(" درباره ما ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<a href="https://bayand.ir/mag/" class="my-2 d-block text-center text-sm-end text-dark fw-bold">بلاگ</a></div></div></div></div></div><div class="col-sm-2 d-flex align-items-center justify-content-center me-auto"><a referrerpolicy="origin" target="_blank" href="https://trustseal.enamad.ir/?id=589245&amp;Code=Sm8yvpKPVTeGeGsk4L7nbH8SHLGdQ1dh"><img referrerpolicy="origin" src="https://trustseal.enamad.ir/logo.aspx?id=589245&amp;Code=Sm8yvpKPVTeGeGsk4L7nbH8SHLGdQ1dh" alt="" style="${ssrRenderStyle({ "cursor": "pointer" })}" code="Sm8yvpKPVTeGeGsk4L7nbH8SHLGdQ1dh"></a></div></div><div class="row d-flex align-items-end justify-content-between"><div class="col-sm-5 offset-2 mb-3"></div><div class="col-sm-2 d-flex align-items-end justify-content-around"></div></div></div></div>`);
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
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=AppFooter-DgQDdWIr.js.map
