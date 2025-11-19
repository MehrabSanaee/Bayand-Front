import { _ as _sfc_main$2 } from "./fontIcon-BeCvtKS8.js";
import { _ as __nuxt_component_0 } from "./dropdown-D7c3HLvA.js";
import { u as useProvincesStore, _ as __nuxt_component_2 } from "./provinces-udkn8CnX.js";
import { useSSRContext, computed, mergeProps, reactive, unref } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderClass, ssrIncludeBooleanAttr, ssrRenderComponent } from "vue/server-renderer";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "../server.mjs";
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
const _sfc_main$1 = {
  __name: "description",
  __ssrInlineRender: true,
  props: {
    value: {
      required: true
    },
    label: {
      type: String,
      default: ""
    },
    dir: {
      type: String,
      default: "rtl"
    },
    row: {
      type: String,
      default: "3"
    },
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      default: "lg"
    },
    placeholder: String,
    icon: {
      type: Boolean,
      default: true
    }
  },
  setup(__props) {
    const props = __props;
    const randomText = "input" + Math.random().toString(36).substr(2, 9);
    const model = computed({
      get() {
        return props.value;
      },
      set(value) {
        emit("update:modelValue", value);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ style: { "cursor": "pointer" } }, _attrs))}><div class="row">`);
      if (__props.label !== "") {
        _push(`<div class="col-12 mb-2 px-2 font-size-14"><label${ssrRenderAttr("for", randomText)}>${ssrInterpolate(__props.label)}</label></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="col-12 px-3"><div class="card border border-light rounded shadow-sm"><div class="card-body" style="${ssrRenderStyle({ "padding": ".1rem .75rem" })}"><div class="row"><div class="col-12 d-flex align-items-center justify-content-start"><textarea autocomplete="off"${ssrRenderAttr("id", randomText)} class="${ssrRenderClass([[
        { "form-control-lg": __props.size === "lg" },
        { "form-control-sm": __props.size === "sm" },
        { "pe-2 ps-3": __props.dir === "rtl" },
        { "px-1": __props.dir === "ltr" }
      ], "form-control font-size-14 border-0 rounded"])}"${ssrRenderAttr("dir", __props.dir)}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("placeholder", __props.placeholder)}${ssrRenderAttr("rows", __props.row)}>${ssrInterpolate(model.value)}</textarea></div></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/form/description.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "address",
  __ssrInlineRender: true,
  setup(__props) {
    const provinces = new useProvincesStore();
    const data = reactive({
      provinces: provinces.provinces,
      form: {
        province_id: "",
        city_id: "",
        postal_code: "",
        address: "",
        plack: "",
        vahed: ""
      }
    });
    const validatePostalCode = (event) => {
      data.form.postal_code = event.target.value.replace(/\D/g, "").substring(0, 10);
    };
    const validateNumberField = (field, event) => {
      data.form[field] = event.target.value.replace(/\D/g, "").substring(0, 5);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      const _component_form_dropdown = __nuxt_component_0;
      const _component_form_input = __nuxt_component_2;
      const _component_form_description = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        id: "addressModal",
        "aria-labelledby": "addressModalLabel",
        class: "offcanvas offcanvas-item offcanvas-bottom",
        style: { "width": "100% !important" },
        tabindex: "-1"
      }, _attrs))}><div class="offcanvas-header border-0 d-flex align-items-center justify-content-between"><h6 id="addressModalLabel" class="offcanvas-title fw-bold">افزودن آدرس محل سکونت</h6>`);
      _push(ssrRenderComponent(_component_font_icon, {
        "aria-label": "Close",
        color: "#837AD6",
        "data-bs-dismiss": "offcanvas",
        name: "times-circle",
        size: "30",
        type: "regular"
      }, null, _parent));
      _push(`</div><div class="offcanvas-body"><div class="row mx-2 my-3"><div class="col-sm-6 my-2"><div class="form-group"><label for="province_id" class="mx-2 mb-1 fw-bold">استان</label>`);
      _push(ssrRenderComponent(_component_form_dropdown, {
        size: "sm",
        modelValue: unref(data).form.province_id,
        "onUpdate:modelValue": ($event) => unref(data).form.province_id = $event,
        items: unref(data).provinces,
        label: "استان"
      }, null, _parent));
      _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="city_id" class="mx-2 mb-1 fw-bold">شهر</label>`);
      _push(ssrRenderComponent(_component_form_dropdown, {
        size: "sm",
        modelValue: unref(data).form.city_id,
        "onUpdate:modelValue": ($event) => unref(data).form.city_id = $event,
        items: unref(data).provinces,
        label: "شهر"
      }, null, _parent));
      _push(`</div></div><div class="col-sm-12 my-2"><div class="form-group"><label for="postal_code" class="mx-2 mb-1 fw-bold">کد پستی</label>`);
      _push(ssrRenderComponent(_component_form_input, {
        size: "sm",
        id: "postal_code",
        modelValue: unref(data).form.postal_code,
        "onUpdate:modelValue": ($event) => unref(data).form.postal_code = $event,
        placeholder: "کد پستی خود را به صورت دقیق وارد کنید.",
        onInput: validatePostalCode
      }, null, _parent));
      _push(`</div></div><div class="col-sm-12 my-2"><div class="form-group"><label for="address" class="mx-2 mb-1 fw-bold">آدرس</label>`);
      _push(ssrRenderComponent(_component_form_description, {
        size: "sm",
        id: "address",
        modelValue: unref(data).form.address,
        "onUpdate:modelValue": ($event) => unref(data).form.address = $event,
        placeholder: "آدرس خود را به صورت دقیق وارد کنید."
      }, null, _parent));
      _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="plack" class="mx-2 mb-1 fw-bold">پلاک</label>`);
      _push(ssrRenderComponent(_component_form_input, {
        size: "sm",
        id: "plack",
        modelValue: unref(data).form.plack,
        "onUpdate:modelValue": ($event) => unref(data).form.plack = $event,
        placeholder: "",
        onInput: ($event) => validateNumberField("plack", $event)
      }, null, _parent));
      _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="vahed" class="mx-2 mb-1 fw-bold">واحد</label>`);
      _push(ssrRenderComponent(_component_form_input, {
        size: "sm",
        id: "vahed",
        modelValue: unref(data).form.vahed,
        "onUpdate:modelValue": ($event) => unref(data).form.vahed = $event,
        placeholder: "",
        onInput: ($event) => validateNumberField("vahed", $event)
      }, null, _parent));
      _push(`</div></div><div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14"> افزودن </button></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/offcanvas/address.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=address-q2lq_lDJ.js.map
