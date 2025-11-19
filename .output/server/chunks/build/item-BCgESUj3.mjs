import { useSSRContext, ref, provide, mergeProps, inject, computed } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot, ssrRenderClass, ssrRenderAttr, ssrRenderComponent, ssrRenderStyle, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';

const _sfc_main$1 = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    name: {
      type: String,
      required: false,
      default: ""
    }
  },
  setup(__props) {
    const activeIndex = ref(null);
    function toggle(index) {
      activeIndex.value = activeIndex.value === index ? null : index;
    }
    provide("accordion", {
      activeIndex,
      toggle
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "h-accordion" }, _attrs))} data-v-5e4651d3>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/faq/index.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : undefined;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-5e4651d3"]]);
const _sfc_main = {
  __name: "item",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      required: true
    },
    index: {
      type: Number,
      required: true
    },
    visible: {
      type: Boolean,
      default: false
      // به صورت پیش‌فرض بسته است
    }
  },
  setup(__props) {
    const props = __props;
    const { activeIndex, toggle } = inject("accordion");
    const isActive = computed(() => activeIndex.value === props.index);
    const content = ref(null);
    const contentStyle = computed(() => ({
      maxHeight: isActive.value ? `${content.value.scrollHeight}px` : "0",
      overflow: "hidden",
      transition: "max-height 0.3s ease"
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["h-accordion-item", [{ "border-1 border-dashed border-light rounded": isActive.value }, { "border-0": !isActive.value }]]
      }, _attrs))} data-v-62f58505><button class="${ssrRenderClass([[{ "py-3": isActive.value }, { "py-2": !isActive.value }], "h-accordion-header d-flex align-items-center fw-bold font-size-18"])}"${ssrRenderAttr("aria-expanded", isActive.value)} data-v-62f58505>`);
      _push(ssrRenderComponent(_component_font_icon, {
        color: "#3022BB",
        class: "ms-2",
        name: isActive.value ? "angle-up-circle" : "angle-down-circle",
        size: "25",
        type: isActive.value ? "filled" : "regular"
      }, null, _parent));
      _push(`<span style="${ssrRenderStyle({ "text-align": "right" })}" data-v-62f58505>${ssrInterpolate(__props.title)}</span></button><div class="h-accordion-content" style="${ssrRenderStyle(contentStyle.value)}" data-v-62f58505>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/faq/item.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-62f58505"]]);

export { __nuxt_component_2 as _, __nuxt_component_3 as a };
//# sourceMappingURL=item-BCgESUj3.mjs.map
