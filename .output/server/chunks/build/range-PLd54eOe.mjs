import { useSSRContext, computed, mergeProps } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {
  __name: "range",
  __ssrInlineRender: true,
  props: {
    modelValue: {
      type: Number,
      default: 50
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 100
    },
    step: {
      type: Number,
      default: 1
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const sliderBackground = computed(() => {
      const percentage = (props.modelValue - props.min) / (props.max - props.min) * 100;
      return {
        background: `linear-gradient(to left, #3b2ddb ${percentage}%, #e9ecef ${percentage}%)`
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<input${ssrRenderAttrs(mergeProps({
        type: "range",
        min: __props.min,
        max: __props.max,
        step: __props.step,
        value: __props.modelValue,
        class: "slider",
        style: sliderBackground.value
      }, _attrs))} data-v-9689163d>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/form/range.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9689163d"]]);

export { __nuxt_component_1 as _ };
//# sourceMappingURL=range-PLd54eOe.mjs.map
