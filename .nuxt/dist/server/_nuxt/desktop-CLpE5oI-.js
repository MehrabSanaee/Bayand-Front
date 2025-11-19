import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { u as useRouter } from "../server.mjs";
import { mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_0 } from "./man-BrfA9mFu.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container mt-5" }, _attrs))} data-v-242254de><div class="row d-flex align-items-center justify-content-center" data-v-242254de><div class="col-md-10" data-v-242254de><div class="row" data-v-242254de><div class="col-sm-12 px-0 my-3 d-flex align-items-center justify-content-end" data-v-242254de>`);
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
            _push2(` بازگشت `);
          } else {
            return [
              createVNode(_component_font_icon, {
                color: "#3022BB",
                name: "angle-right-circle",
                size: "20",
                type: "regular"
              }),
              createTextVNode(" بازگشت ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="col-sm-12" data-v-242254de><div class="card" data-v-242254de><div class="card-body py-0" data-v-242254de><div class="row h-500-px" data-v-242254de><div class="col-md-6 py-5 d-flex flex-column justify-content-between" data-v-242254de><h5 class="card-title" data-v-242254de> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ </h5><p class="card-text" data-v-242254de> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. </p><address class="mt-3" data-v-242254de><p data-v-242254de>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "location-pin",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` تهران، خیابان تهران، کوچه تهران، پلاک 5 </p><p data-v-242254de>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "phone",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` 021-88442779 </p><p data-v-242254de>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "envelope",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` lendtech@gmail.com </p><p data-v-242254de>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "instagram",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` lendtech </p></address></div><div class="col-md-6 ps-0 position-relative" data-v-242254de><img alt="Image" class="rounded img-fluid position-absolute left-0-px bottom-0-px"${ssrRenderAttr("src", _imports_0)} data-v-242254de></div></div></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/about/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const desktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-242254de"]]);
export {
  desktop as default
};
//# sourceMappingURL=desktop-CLpE5oI-.js.map
