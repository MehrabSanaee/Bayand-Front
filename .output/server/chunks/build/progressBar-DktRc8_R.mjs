import { ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {
  __name: "progressBar",
  __ssrInlineRender: true,
  props: {
    value: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    const props = __props;
    const progress = ref(props.value);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "progress-circle-container" }, _attrs))} data-v-ea6e589c><svg viewBox="0 0 36 36" class="circular-chart" data-v-ea6e589c><path class="circle remain" d="M18 2.0845
           a 15.9155 15.9155 0 0 1 0 31.831
           a 15.9155 15.9155 0 0 1 0 -31.831" style="${ssrRenderStyle(`transform: rotate(-${360 - parseFloat(unref(progress)) / 100 * 360}deg)`)}"${ssrRenderAttr("stroke-dasharray", `${100 - parseFloat(unref(progress))}, 100`)}${ssrRenderAttr("stroke-dashoffset", unref(progress))} data-v-ea6e589c></path><path class="circle done" d="M18 2.0845
           a 15.9155 15.9155 0 0 1 0 31.831
           a 15.9155 15.9155 0 0 1 0 -31.831"${ssrRenderAttr("stroke-dasharray", `${unref(progress)}, 100`)} data-v-ea6e589c></path><text x="18" y="20.35" class="percentage" data-v-ea6e589c>${ssrInterpolate(unref(progress))}%</text></svg></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/progressBar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const ProgressBar = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ea6e589c"]]);

export { ProgressBar as P };
//# sourceMappingURL=progressBar-DktRc8_R.mjs.map
