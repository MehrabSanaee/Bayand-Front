import { useSSRContext, ref, provide, mergeProps, inject, computed, unref } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot, ssrRenderAttr, ssrInterpolate, ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp } from './server.mjs';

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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "h-accordion" }, _attrs))} data-v-e97f30da>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/accordion/index.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : undefined;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-e97f30da"]]);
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
    const { $windowSize } = useNuxtApp();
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
      var _a, _b;
      const _component_font_icon = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["h-accordion-item", [{ "border-primary": isActive.value }, { "border-light": !isActive.value }]]
      }, _attrs))} data-v-bc613f79><button class="h-accordion-header d-flex align-items-center justify-content-between fw-bold font-size-18 bg-light"${ssrRenderAttr("aria-expanded", isActive.value)} data-v-bc613f79><span data-v-bc613f79>${ssrInterpolate(__props.title)}</span>`);
      if ((_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<!--[-->`);
        if (!isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "angle-down",
            size: "20",
            color: "#222",
            type: "filled"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "angle-up",
            size: "20",
            color: "#222",
            type: "filled"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if ((_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["xs"])) {
        _push(`<!--[-->`);
        if (!isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "angle-down-circle",
            size: "30",
            color: "#837AD6",
            type: "regular"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            name: "angle-up-circle",
            size: "30",
            color: "#3022BB",
            type: "filled"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button><div class="h-accordion-content" style="${ssrRenderStyle(contentStyle.value)}" data-v-bc613f79>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/accordion/item.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bc613f79"]]);

export { __nuxt_component_0 as _, __nuxt_component_1 as a };
//# sourceMappingURL=item-CyG2TuEO.mjs.map
