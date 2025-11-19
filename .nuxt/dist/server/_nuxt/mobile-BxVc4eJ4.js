import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { u as useRouter } from "../server.mjs";
import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _imports_0 } from "./man-BrfA9mFu.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "defu";
import "ufo";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
const _sfc_main = {
  __name: "mobile",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))} data-v-de50a214><div class="col-md-12 my-2" data-v-de50a214><div class="row" data-v-de50a214><div class="col-12 my-3" data-v-de50a214><h5 class="card-title" data-v-de50a214> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ </h5></div><div class="col-12 my-3" data-v-de50a214><p class="card-text" data-v-de50a214> لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد. </p></div><div class="col-12 my-3" data-v-de50a214><address class="mt-3" data-v-de50a214><p data-v-de50a214>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "location-pin",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` تهران، خیابان تهران، کوچه تهران، پلاک 5 </p><p data-v-de50a214>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "phone",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` 021-88442779 </p><p data-v-de50a214>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "envelope",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` lendtech@gmail.com </p><p data-v-de50a214>`);
      _push(ssrRenderComponent(_component_font_icon, {
        class: "align-middle ms-1",
        color: "#837AD6",
        name: "instagram",
        size: "25",
        type: "regular"
      }, null, _parent));
      _push(` lendtech </p></address></div></div></div><div class="col-md-12" data-v-de50a214><img${ssrRenderAttr("src", _imports_0)} alt="Image" class="img-fluid" data-v-de50a214></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/about/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const mobile = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-de50a214"]]);
export {
  mobile as default
};
//# sourceMappingURL=mobile-BxVc4eJ4.js.map
