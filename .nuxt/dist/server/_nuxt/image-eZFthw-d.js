import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { ref, mergeProps, useSSRContext } from "vue";
import "hookable";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr } from "vue/server-renderer";
import { e as useAuthStore } from "../server.mjs";
import "destr";
import "klona";
import "devalue";
import "defu";
import "#internal/nuxt/paths";
import "ofetch";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "ufo";
import "@vue/devtools-api";
import "cookie-es";
import "ohash";
import "axios";
const _sfc_main = {
  __name: "image",
  __ssrInlineRender: true,
  emits: ["done"],
  setup(__props, { emit: __emit }) {
    ref(null);
    ref(null);
    const frontImageUrl = ref(null);
    const backImageUrl = ref(null);
    const showModal = ref(true);
    useAuthStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      if (showModal.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "imageModal",
          "aria-hidden": "true",
          "aria-labelledby": "imageModalLabel",
          class: "modal fade",
          tabindex: "-1"
        }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content shadow-sm border-0"><div class="modal-header border-0 d-flex align-items-center justify-content-between"><h6 id="imageModalLabel" class="modal-title fw-bold">ارسال تصویر رو و پشت کارت ملی</h6>`);
        _push(ssrRenderComponent(_component_font_icon, {
          "aria-label": "Close",
          color: "#837AD6",
          "data-bs-dismiss": "modal",
          name: "times-circle",
          size: "30",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="card"><div style="${ssrRenderStyle({ "cursor": "pointer" })}" class="card-body py-4 d-flex align-items-center justify-content-center">`);
        if (frontImageUrl.value) {
          _push(`<div class="mt-2"><img${ssrRenderAttr("src", frontImageUrl.value)} alt="Front Image" class="img-fluid"></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<input type="file" accept="image/*" style="${ssrRenderStyle({ "display": "none" })}">`);
        if (!frontImageUrl.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "plus-circle",
            color: "#837AD6",
            type: "regular",
            size: "25"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div><div class="col-sm-12 d-flex align-items-center justify-content-center my-1"><span class="font-size-10">تصویر روی کارت ملی به صورت کامل</span></div></div></div><div class="col-sm-6"><div class="row"><div class="col-sm-12 my-2"><div class="card"><div style="${ssrRenderStyle({ "cursor": "pointer" })}" class="card-body py-4 d-flex align-items-center justify-content-center">`);
        if (backImageUrl.value) {
          _push(`<div class="mt-2"><img${ssrRenderAttr("src", backImageUrl.value)} alt="Back Image" class="img-fluid"></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<input type="file" accept="image/*" style="${ssrRenderStyle({ "display": "none" })}">`);
        if (!backImageUrl.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "plus-circle",
            color: "#837AD6",
            type: "regular",
            size: "25"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div><div class="col-sm-12 d-flex align-items-center justify-content-center my-1"><span class="font-size-10">تصویر پشت کارت ملی به صورت کامل</span></div></div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14">ارسال</button></div><div class="col-sm-12 my-2"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-center" role="alert">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#F57C00",
          class: "mt-1",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-14">تصاویر به صورت واضح و با کیفیت مطلوب ارسال شوند. حداکثر حجم عکس ها 5Mb باشد.</span></div></div></div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/modal/image.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=image-eZFthw-d.js.map
