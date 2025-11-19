import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { b as useNuxtApp, l as useRoute } from "../server.mjs";
import { withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderStyle } from "vue/server-renderer";
import { _ as _imports_0 } from "./virtual_public-DfPvutVI.js";
import { publicAssetsURL } from "#internal/nuxt/paths";
import "ufo";
import "hookable";
import "ofetch";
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
      _push(`<p>بایند یک پلتفرم دیجیتال و هوشمند است که با راه اندازی یک بستر آنلاین موجب تسهیل در دریافت انواع خدمات اعتباری جهت خرید کالا و خدمات شده است.</p></div><div class="col-sm-5"><div class="row"><div class="col-sm-12"><div class="row"><div class="col-sm-6">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/",
        class: "my-2 d-block text-center text-sm-end text-black"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`خانه`);
          } else {
            return [
              createTextVNode("خانه")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="https://bayand.ir/mag/" class="my-2 d-block text-center text-sm-end text-black">مجله</a>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/condition",
        class: "my-2 d-block text-center text-sm-end text-black"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`قوانین و مقررات`);
          } else {
            return [
              createTextVNode("قوانین و مقررات")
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
            _push2(`تماس با ما`);
          } else {
            return [
              createTextVNode("تماس با ما")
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
            _push2(`درباره ما`);
          } else {
            return [
              createTextVNode("درباره ما")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div></div><div class="col-sm-2"><h5 class="fw-bold text-primary-dark">همراه ما باشید</h5><ul class="list-group p-0 list-group-horizontal"><li class="list-group-item bg-transparent border-0 text-white px-1 pe-0">`);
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
      _push(`</li></ul></div><div class="col-sm-2 d-flex align-items-center justify-content-center me-auto"><img${ssrRenderAttr("src", _imports_1)} class="h-120-px" alt=""></div><div class="col-sm-12 mt-4"><h5 class="fw-bold text-primary-dark">بایند</h5></div><div class="col-sm-12 my-2"><p class="font-size-12"> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک استلورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است </p></div></div><div class="col-sm-12"><p class="heading-with-lines font-size-10">تمامی حقوق ، متعلق به شرکت بایند است.</p></div></div></div></footer>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/components/MainFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=MainFooter-Z-qbFNTu.js.map
