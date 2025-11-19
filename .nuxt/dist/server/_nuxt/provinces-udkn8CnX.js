import { ref, watch, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderDynamicModel, ssrRenderClass, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { k as defineStore } from "../server.mjs";
const _sfc_main = {
  __name: "input",
  __ssrInlineRender: true,
  props: {
    label: { type: String, default: "" },
    type: { type: String, default: "text" },
    dir: { type: String, default: "rtl" },
    disabled: { type: Boolean, default: false },
    size: { type: String, default: "lg" },
    placeholder: { type: String, default: "" },
    maxlength: { type: String, default: "2000" },
    modelValue: { type: String, default: "" }
    // Use modelValue for v-model
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const internalValue = ref(props.modelValue);
    watch(() => props.modelValue, (newValue) => {
      internalValue.value = newValue;
    });
    watch(internalValue, (newValue) => {
      emit("update:modelValue", newValue);
    });
    const randomText = "input" + Math.ceil(Math.random() * 1e3);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ style: { "cursor": "pointer" } }, _attrs))} data-v-934482b4><div class="row" data-v-934482b4>`);
      if (__props.label !== "") {
        _push(`<div class="col-12 mb-2 px-2 font-size-14" data-v-934482b4><label${ssrRenderAttr("for", randomText)} data-v-934482b4>${ssrInterpolate(__props.label)}</label></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="col-12 px-3" data-v-934482b4><div class="card border border-light rounded shadow-sm" data-v-934482b4><div class="card-body" style="${ssrRenderStyle({ "padding": ".3rem .75rem" })}" data-v-934482b4><div class="row" data-v-934482b4><div class="col-12 d-flex align-items-center justify-content-start" data-v-934482b4><input${ssrRenderAttr("id", randomText)}${ssrRenderDynamicModel(__props.type, internalValue.value, null)} class="${ssrRenderClass([[{
        "form-control-lg": __props.size === "lg",
        "form-control-sm": __props.size === "sm",
        "pe-2 ps-3": __props.dir === "rtl",
        "px-1": __props.dir === "ltr",
        "text-dark fw-bold": internalValue.value !== ""
      }], "form-control font-size-16 border-0 rounded"])}"${ssrRenderAttr("dir", __props.dir)}${ssrRenderAttr("maxlength", __props.maxlength)}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("placeholder", __props.placeholder)}${ssrRenderAttr("type", __props.type)} data-v-934482b4></div></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/form/input.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-934482b4"]]);
const useProvincesStore = defineStore("provinces", {
  // State (replaces state function in Vuex)
  state: () => ({
    provinces: [
      { value: "تهران", title: "تهران" },
      { value: "اصفهان", title: "اصفهان" },
      { value: "خراسان رضوی", title: "خراسان رضوی" },
      { value: "مازندران", title: "مازندران" },
      { value: "گیلان", title: "گیلان" },
      { value: "مرکزی", title: "مرکزی" },
      { value: "هرمزگان", title: "هرمزگان" },
      { value: "همدان", title: "همدان" },
      { value: "یزد", title: "یزد" },
      { value: "لرستان", title: "لرستان" },
      { value: "گلستان", title: "گلستان" },
      { value: "کهگیلویه و بویراحمد", title: "کهگیلویه و بویراحمد" },
      { value: "کرمانشاه", title: "کرمانشاه" },
      { value: "کرمان", title: "کرمان" },
      { value: "کردستان", title: "کردستان" },
      { value: "قم", title: "قم" },
      { value: "قزوین", title: "قزوین" },
      { value: "فارس", title: "فارس" },
      { value: "سیستان و بلوچستان", title: "سیستان و بلوچستان" },
      { value: "سمنان", title: "سمنان" },
      { value: "زنجان", title: "زنجان" },
      { value: "خوزستان", title: "خوزستان" },
      { value: "خراسان شمالی", title: "خراسان شمالی" },
      { value: "خراسان جنوبی", title: "خراسان جنوبی" },
      { value: "چهارمحال و بختیاری", title: "چهارمحال و بختیاری" },
      { value: "بوشهر", title: "بوشهر" },
      { value: "ایلام", title: "ایلام" },
      { value: "البرز", title: "البرز" },
      { value: "اردبیل", title: "اردبیل" },
      { value: "آذربایجان غربی", title: "آذربایجان غربی" },
      { value: "آذربایجان شرقی", title: "آذربایجان شرقی" }
    ]
  }),
  // Getters (replaces getters in Vuex)
  getters: {
    getProvinces(state) {
      return state.provinces;
    }
  }
});
export {
  __nuxt_component_2 as _,
  useProvincesStore as u
};
//# sourceMappingURL=provinces-udkn8CnX.js.map
