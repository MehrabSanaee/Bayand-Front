import { ssrRenderAttrs, ssrRenderSlot, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderStyle, ssrRenderComponent } from 'vue/server-renderer';
import { useSSRContext, ref, provide, inject, computed, mergeProps, unref } from 'vue';
import { _ as _sfc_main$2 } from './fontIcon-BeCvtKS8.mjs';
import { b as useNuxtApp } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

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
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dashBox/index.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : undefined;
};
const _sfc_main = {
  __name: "item",
  __ssrInlineRender: true,
  props: {
    text: { type: String, default: "\u0646\u0627\u0634\u0646\u0627\u0633" },
    isActive: { type: Boolean, default: false },
    index: {
      type: Number,
      required: true
    },
    color: { type: String, default: "#ECEDEF" },
    image: { type: String, default: "/images/shapes/hand-mobile.png" },
    image_top: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const { activeIndex, toggle } = inject("accordion");
    const isActive = computed(() => activeIndex.value === props.index);
    const { $windowSize } = useNuxtApp();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_font_icon = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({
        style: `background-color: ${__props.color};`,
        class: "card rounded position-relative"
      }, _attrs))} data-v-53055825><div class="card-body p-0" data-v-53055825><div class="${ssrRenderClass([[{ "h-120-px": (_a = unref($windowSize)) == null ? undefined : _a.widthCheck(["sm", "md", "lg", "xl"]) }, { "h-60-px": (_b = unref($windowSize)) == null ? undefined : _b.widthCheck(["xs"]) }], "dash-box d-flex align-items-center justify-content-between"])}" data-v-53055825><span class="fw-bold mx-5 font-size-22" data-v-53055825>${ssrInterpolate(__props.text)}</span>`);
      if ((_c = unref($windowSize)) == null ? undefined : _c.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<img${ssrRenderAttr("src", __props.image)} alt="" class="rounded-start" style="${ssrRenderStyle([{ "height": "100%" }, __props.image_top ? "transform: translateY(0px);" : ""])}" data-v-53055825>`);
      } else {
        _push(`<!---->`);
      }
      if ((_d = unref($windowSize)) == null ? undefined : _d.widthCheck(["sm", "md", "lg", "xl"])) {
        _push(`<button class="${ssrRenderClass([[{ "bg-primary": isActive.value }, { "border-primary-subtle": !isActive.value }], "btn btn-outline-primary position-absolute text-center top-105-px w-30-px h-30-px rounded-circle d-flex align-items-center justify-content-center m-auto left-0-px right-0-px"])}"${ssrRenderAttr("aria-expanded", isActive.value)} style="${ssrRenderStyle(!isActive.value ? "background-color:" + __props.color + " !important;" : "")}" data-v-53055825>`);
        if (!isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            class: "",
            color: "#ACA7E4",
            name: "angle-down",
            size: "20",
            type: "regular"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#FFF",
            name: "angle-up",
            size: "20",
            style: { "left": "0", "right": "0" },
            type: "regular"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      if ((_e = unref($windowSize)) == null ? undefined : _e.widthCheck(["xs"])) {
        _push(`<!--[-->`);
        if (!isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            class: "position-absolute text-center top-15-px",
            color: "#837AD6",
            name: "angle-down-circle",
            size: "30",
            style: { "left": "20px" },
            type: "regular"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        if (isActive.value) {
          _push(ssrRenderComponent(_component_font_icon, {
            class: "position-absolute text-center top-15-px",
            color: "#3022BB",
            name: "angle-up-circle",
            size: "30",
            style: { "left": "20px" },
            type: "filled"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div style="${ssrRenderStyle(isActive.value ? null : { display: "none" })}" class="content rounded-bottom bg-white p-3 pt-4" data-v-53055825>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/dashBox/item.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-53055825"]]);

export { _sfc_main$1 as _, __nuxt_component_1 as a };
//# sourceMappingURL=item-B02QSnSs.mjs.map
