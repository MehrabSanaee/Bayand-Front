import { _ as __nuxt_component_0 } from "./nuxt-link-DRGY1ko4.js";
import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { u as useRouter } from "../server.mjs";
import { mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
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
  __name: "mobile",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-12 px-4">`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account",
        class: "text-primary font-size-16 fw-bold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_font_icon, {
              name: "angle-right-circle",
              color: "#3022BB",
              size: "25",
              type: "regular"
            }, null, _parent2, _scopeId));
            _push2(` بازگشت به خانه `);
          } else {
            return [
              createVNode(_component_font_icon, {
                name: "angle-right-circle",
                color: "#3022BB",
                size: "25",
                type: "regular"
              }),
              createTextVNode(" بازگشت به خانه ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="col-12"><form><div class="row g-3 mt-1 px-4"><div class="col-md-3"><label for="storeName" class="form-label">نام فروشگاه *</label><input type="text" class="form-control py-3 border border-1" id="storeName"></div><div class="col-md-3"><label for="agentName" class="form-label">نام نماینده فروشگاه *</label><input type="text" class="form-control py-3 border border-1" id="agentName"></div><div class="col-md-3"><label for="agentPosition" class="form-label">سمت نماینده فروشگاه *</label><input type="text" class="form-control py-3 border border-1" id="agentPosition"></div><div class="col-md-3"><label for="contactNumber" class="form-label">شماره تماس نماینده فروشگاه *</label><input type="text" class="form-control py-3 border border-1" id="contactNumber"></div></div><div class="row g-3 mt-1 px-4"><div class="col-md-6"><label for="email" class="form-label">ایمیل</label><input type="email" class="form-control py-3 border border-1 text-center" id="email" placeholder="LandTech@example.com"></div><div class="col-md-6"><label for="storeField" class="form-label">حوزه فعالیت فروشگاه *</label><input type="text" class="form-control py-3 border border-1" id="storeField"></div></div><div class="row g-3 mt-1 px-4"><div class="col-12"><label for="storeAddress" class="form-label">آدرس فروشگاه</label><input type="text" class="form-control py-3 border border-1" id="storeAddress" placeholder="آدرس"></div></div><div class="row g-3 mt-3 px-4"><div class="col-12"><label for="description" class="form-label">توضیحات *</label><textarea class="form-control border border-1" id="description" rows="3"></textarea></div></div><div class="mt-4 mb-4 px-4"><button type="submit" class="btn btn-primary py-2 d-block w-100">ثبت درخواست</button></div></form></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/create/includes/mobile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=mobile-Co0lCvrY.js.map
