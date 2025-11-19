import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { ref, computed, mergeProps, useSSRContext } from "vue";
import "hookable";
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { e as useAuthStore } from "../server.mjs";
import "ofetch";
import "#internal/nuxt/paths";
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
  __name: "addCard",
  __ssrInlineRender: true,
  props: {
    showModal: Boolean
  },
  emits: ["close-modal", "card-added"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    useAuthStore();
    const cardNumber = ref("");
    const bankName = ref("");
    const isValidCardNumber = computed(() => {
      const cleanNumber = cardNumber.value.replace(/\D/g, "");
      return cleanNumber.length === 16;
    });
    const closeModal = () => {
      emit("close-modal");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      if (__props.showModal) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "addCardModal",
          "aria-hidden": "true",
          "aria-labelledby": "addCardModalLabel",
          class: "modal fade show",
          tabindex: "1",
          style: { "display": "block" }
        }, _attrs))}><div class="modal-dialog modal-dialog-centered modal-md" style="${ssrRenderStyle({ "z-index": "9999" })}"><div class="modal-content border-0 shadow-sm"><div class="d-flex justify-content-between align-items-center mx-2 py-4"><h5 id="addCardModalLabel" class="modal-title mx-2">افزودن کارت جدید</h5>`);
        _push(ssrRenderComponent(_component_font_icon, {
          "aria-label": "بستن",
          class: "mx-2",
          color: "#837AD6",
          onClick: closeModal,
          name: "times-circle",
          size: "35",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-12"><div class="alert alert-warning border-0 d-flex align-items-start justify-content-center p-4" role="alert">`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#664d03",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-14" style="${ssrRenderStyle({ "text-align": "justify" })}"> لطفاً قبل از افزودن کارت، به نکات زیر توجه فرمایید: <br><br><ul class="font-size-13" style="${ssrRenderStyle({ "padding": "0" })}"><li>از کارت بانکی خودتان استفاده کنید.</li><li>کارتی که برای پرداخت انتخاب می کنید، باید با کد ملی و شماره تماسی که در هنگام ثبت نام در بایند وارد کرده اید، هماهنگ باشد.</li></ul></span></div></div><div class="col-sm-12 my-2">`);
        if (bankName.value) {
          _push(`<div class="mt-2 text-primary">${ssrInterpolate(bankName.value)}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="input-group"><input type="text" dir="ltr" class="form-control cardInput"${ssrRenderAttr("value", cardNumber.value)} placeholder="شماره کارت را وارد کنید" maxlength="19"></div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14"${ssrIncludeBooleanAttr(!isValidCardNumber.value) ? " disabled" : ""}> ثبت کارت </button></div></div></div></div></div><div class="modal-backdrop fade show"></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/modal/addCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=addCard-wZEmVJ6n.js.map
