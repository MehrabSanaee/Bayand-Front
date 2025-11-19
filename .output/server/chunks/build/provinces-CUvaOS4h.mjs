import { useSSRContext, ref, watch, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderDynamicModel, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { k as defineStore } from './server.mjs';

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
    required: { type: Boolean, default: false },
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
      _push(`<div${ssrRenderAttrs(mergeProps({ style: { "cursor": "pointer" } }, _attrs))} data-v-101bc9ea><div class="row" data-v-101bc9ea>`);
      if (__props.label !== "") {
        _push(`<div class="col-12 mb-2 px-2 font-size-14" data-v-101bc9ea><label${ssrRenderAttr("for", randomText)} data-v-101bc9ea>${ssrInterpolate(__props.label)}</label></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="col-12 px-3" data-v-101bc9ea><div class="card border border-light rounded shadow-sm" data-v-101bc9ea><div class="card-body" style="${ssrRenderStyle({ "padding": ".3rem .75rem" })}" data-v-101bc9ea><div class="row" data-v-101bc9ea><div class="col-12 d-flex align-items-center justify-content-start" data-v-101bc9ea><input${ssrRenderAttr("id", randomText)}${ssrRenderDynamicModel(__props.type, internalValue.value, null)} class="${ssrRenderClass([[{
        "form-control-lg": __props.size === "lg",
        "form-control-sm": __props.size === "sm",
        "pe-2 ps-3": __props.dir === "rtl",
        "px-1": __props.dir === "ltr",
        "text-dark fw-bold": internalValue.value !== ""
      }], "form-control font-size-16 border-0 rounded"])}"${ssrRenderAttr("dir", __props.dir)}${ssrRenderAttr("maxlength", __props.maxlength)}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("placeholder", __props.placeholder)}${ssrRenderAttr("type", __props.type)} required data-v-101bc9ea></div></div></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/form/input.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-101bc9ea"]]);
const useProvincesStore = defineStore("provinces", {
  // State (replaces state function in Vuex)
  state: () => ({
    provinces: [
      { value: "\u062A\u0647\u0631\u0627\u0646", title: "\u062A\u0647\u0631\u0627\u0646" },
      { value: "\u0627\u0635\u0641\u0647\u0627\u0646", title: "\u0627\u0635\u0641\u0647\u0627\u0646" },
      { value: "\u062E\u0631\u0627\u0633\u0627\u0646 \u0631\u0636\u0648\u06CC", title: "\u062E\u0631\u0627\u0633\u0627\u0646 \u0631\u0636\u0648\u06CC" },
      { value: "\u0645\u0627\u0632\u0646\u062F\u0631\u0627\u0646", title: "\u0645\u0627\u0632\u0646\u062F\u0631\u0627\u0646" },
      { value: "\u06AF\u06CC\u0644\u0627\u0646", title: "\u06AF\u06CC\u0644\u0627\u0646" },
      { value: "\u0645\u0631\u06A9\u0632\u06CC", title: "\u0645\u0631\u06A9\u0632\u06CC" },
      { value: "\u0647\u0631\u0645\u0632\u06AF\u0627\u0646", title: "\u0647\u0631\u0645\u0632\u06AF\u0627\u0646" },
      { value: "\u0647\u0645\u062F\u0627\u0646", title: "\u0647\u0645\u062F\u0627\u0646" },
      { value: "\u06CC\u0632\u062F", title: "\u06CC\u0632\u062F" },
      { value: "\u0644\u0631\u0633\u062A\u0627\u0646", title: "\u0644\u0631\u0633\u062A\u0627\u0646" },
      { value: "\u06AF\u0644\u0633\u062A\u0627\u0646", title: "\u06AF\u0644\u0633\u062A\u0627\u0646" },
      { value: "\u06A9\u0647\u06AF\u06CC\u0644\u0648\u06CC\u0647 \u0648 \u0628\u0648\u06CC\u0631\u0627\u062D\u0645\u062F", title: "\u06A9\u0647\u06AF\u06CC\u0644\u0648\u06CC\u0647 \u0648 \u0628\u0648\u06CC\u0631\u0627\u062D\u0645\u062F" },
      { value: "\u06A9\u0631\u0645\u0627\u0646\u0634\u0627\u0647", title: "\u06A9\u0631\u0645\u0627\u0646\u0634\u0627\u0647" },
      { value: "\u06A9\u0631\u0645\u0627\u0646", title: "\u06A9\u0631\u0645\u0627\u0646" },
      { value: "\u06A9\u0631\u062F\u0633\u062A\u0627\u0646", title: "\u06A9\u0631\u062F\u0633\u062A\u0627\u0646" },
      { value: "\u0642\u0645", title: "\u0642\u0645" },
      { value: "\u0642\u0632\u0648\u06CC\u0646", title: "\u0642\u0632\u0648\u06CC\u0646" },
      { value: "\u0641\u0627\u0631\u0633", title: "\u0641\u0627\u0631\u0633" },
      { value: "\u0633\u06CC\u0633\u062A\u0627\u0646 \u0648 \u0628\u0644\u0648\u0686\u0633\u062A\u0627\u0646", title: "\u0633\u06CC\u0633\u062A\u0627\u0646 \u0648 \u0628\u0644\u0648\u0686\u0633\u062A\u0627\u0646" },
      { value: "\u0633\u0645\u0646\u0627\u0646", title: "\u0633\u0645\u0646\u0627\u0646" },
      { value: "\u0632\u0646\u062C\u0627\u0646", title: "\u0632\u0646\u062C\u0627\u0646" },
      { value: "\u062E\u0648\u0632\u0633\u062A\u0627\u0646", title: "\u062E\u0648\u0632\u0633\u062A\u0627\u0646" },
      { value: "\u062E\u0631\u0627\u0633\u0627\u0646 \u0634\u0645\u0627\u0644\u06CC", title: "\u062E\u0631\u0627\u0633\u0627\u0646 \u0634\u0645\u0627\u0644\u06CC" },
      { value: "\u062E\u0631\u0627\u0633\u0627\u0646 \u062C\u0646\u0648\u0628\u06CC", title: "\u062E\u0631\u0627\u0633\u0627\u0646 \u062C\u0646\u0648\u0628\u06CC" },
      { value: "\u0686\u0647\u0627\u0631\u0645\u062D\u0627\u0644 \u0648 \u0628\u062E\u062A\u06CC\u0627\u0631\u06CC", title: "\u0686\u0647\u0627\u0631\u0645\u062D\u0627\u0644 \u0648 \u0628\u062E\u062A\u06CC\u0627\u0631\u06CC" },
      { value: "\u0628\u0648\u0634\u0647\u0631", title: "\u0628\u0648\u0634\u0647\u0631" },
      { value: "\u0627\u06CC\u0644\u0627\u0645", title: "\u0627\u06CC\u0644\u0627\u0645" },
      { value: "\u0627\u0644\u0628\u0631\u0632", title: "\u0627\u0644\u0628\u0631\u0632" },
      { value: "\u0627\u0631\u062F\u0628\u06CC\u0644", title: "\u0627\u0631\u062F\u0628\u06CC\u0644" },
      { value: "\u0622\u0630\u0631\u0628\u0627\u06CC\u062C\u0627\u0646 \u063A\u0631\u0628\u06CC", title: "\u0622\u0630\u0631\u0628\u0627\u06CC\u062C\u0627\u0646 \u063A\u0631\u0628\u06CC" },
      { value: "\u0622\u0630\u0631\u0628\u0627\u06CC\u062C\u0627\u0646 \u0634\u0631\u0642\u06CC", title: "\u0622\u0630\u0631\u0628\u0627\u06CC\u062C\u0627\u0646 \u0634\u0631\u0642\u06CC" }
    ]
  }),
  // Getters (replaces getters in Vuex)
  getters: {
    getProvinces(state) {
      return state.provinces;
    }
  }
});

export { __nuxt_component_2 as _, useProvincesStore as u };
//# sourceMappingURL=provinces-CUvaOS4h.mjs.map
