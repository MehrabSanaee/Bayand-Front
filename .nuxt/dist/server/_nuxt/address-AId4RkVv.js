import { _ as _sfc_main$1 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./dropdown-D7c3HLvA.js";
import { u as useProvincesStore, _ as __nuxt_component_2 } from "./provinces-udkn8CnX.js";
import { ref, reactive, unref, mergeProps, useSSRContext } from "vue";
import "hookable";
import { e as useAuthStore } from "../server.mjs";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import "defu";
import "#internal/nuxt/paths";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "ofetch";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "radix3";
import "ufo";
import "devalue";
import "@vue/devtools-api";
import "destr";
import "klona";
import "cookie-es";
import "ohash";
import "axios";
const _sfc_main = {
  __name: "address",
  __ssrInlineRender: true,
  emits: ["send"],
  setup(__props, { emit: __emit }) {
    const showModal = ref(true);
    const provinces = new useProvincesStore();
    useAuthStore();
    const data = reactive({
      provinces: provinces.provinces,
      form: {
        province_id: "",
        city: "",
        postal_code: "",
        address: "",
        plack: "",
        vahed: ""
      },
      error: false
    });
    const validatePostalCode = (event) => {
      data.form.postal_code = event.target.value.replace(/\D/g, "").substring(0, 10);
    };
    const validateNumberField = (field, event) => {
      data.form[field] = event.target.value.replace(/\D/g, "").substring(0, 5);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_form_dropdown = __nuxt_component_0;
      const _component_form_input = __nuxt_component_2;
      if (unref(showModal)) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "addressModal",
          "aria-hidden": "true",
          "aria-labelledby": "addressModalLabel",
          class: "modal fade",
          tabindex: "-1"
        }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content shadow-sm border-0"><div class="modal-header border-0 d-flex align-items-center justify-content-between"><h6 id="addressModalLabel" class="modal-title fw-bold">افزودن آدرس محل سکونت</h6>`);
        _push(ssrRenderComponent(_component_font_icon, {
          "aria-label": "Close",
          color: "#837AD6",
          "data-bs-dismiss": "modal",
          name: "times-circle",
          size: "30",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-6 my-2"><div class="form-group"><label for="province_id" class="mx-2 mb-1 fw-bold">استان<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_dropdown, {
          size: "sm",
          modelValue: unref(data).form.province_id,
          "onUpdate:modelValue": ($event) => unref(data).form.province_id = $event,
          items: unref(data).provinces,
          label: "استان"
        }, null, _parent));
        _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="city_id" class="mx-2 mb-1 fw-bold">شهر<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "city",
          modelValue: unref(data).form.city,
          "onUpdate:modelValue": ($event) => unref(data).form.city = $event,
          placeholder: "نام شهر خود را وارد کنید"
        }, null, _parent));
        _push(`</div></div><div class="col-sm-12 my-2"><div class="form-group"><label for="postal_code" class="mx-2 mb-1 fw-bold">کد پستی<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "postal_code",
          modelValue: unref(data).form.postal_code,
          "onUpdate:modelValue": ($event) => unref(data).form.postal_code = $event,
          placeholder: "کد پستی خود را به صورت دقیق وارد کنید.",
          onInput: validatePostalCode
        }, null, _parent));
        _push(`</div></div><div class="col-sm-12 my-2"><div class="form-group"><label for="address" class="mx-2 mb-1 fw-bold">آدرس<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "address",
          modelValue: unref(data).form.address,
          "onUpdate:modelValue": ($event) => unref(data).form.address = $event,
          placeholder: "آدرس خود را به صورت دقیق وارد کنید."
        }, null, _parent));
        _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="plack" class="mx-2 mb-1 fw-bold">پلاک<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "plack",
          modelValue: unref(data).form.plack,
          "onUpdate:modelValue": ($event) => unref(data).form.plack = $event,
          placeholder: "1",
          onInput: ($event) => validateNumberField("plack", $event)
        }, null, _parent));
        _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="vahed" class="mx-2 mb-1 fw-bold">واحد<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "vahed",
          modelValue: unref(data).form.vahed,
          "onUpdate:modelValue": ($event) => unref(data).form.vahed = $event,
          placeholder: "1",
          onInput: ($event) => validateNumberField("vahed", $event)
        }, null, _parent));
        _push(`</div></div>`);
        if (unref(data).error === true) {
          _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> وارد کردن تمامی فیلد ها الزامی است </span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14"> افزودن </button></div></div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/modal/address.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=address-AId4RkVv.js.map
