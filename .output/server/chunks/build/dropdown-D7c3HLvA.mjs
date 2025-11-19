import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { useSSRContext, computed, ref, nextTick, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderStyle, ssrInterpolate, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = {
  __name: "dropdown",
  __ssrInlineRender: true,
  props: {
    modelValue: {
      required: false
    },
    items: {
      type: Array,
      default: () => []
    },
    searchInput: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    label: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md"
    },
    show: {
      type: Boolean,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const sizeComputed = computed(() => {
      let output = "";
      switch (props.size) {
        case "sm":
          output = "padding: 0.5rem 1.5rem 0.5rem 1rem;";
          break;
        case "md":
          output = "padding: 0.8rem 1.5rem 0.8rem 1rem;";
          break;
        case "lg":
          output = "padding: 1.2rem 1.5rem 1.2rem 1rem;";
          break;
      }
      return output;
    });
    const element = ref(null);
    const showData = ref(props.show);
    const model = computed(() => {
      const item = props.items.find((item2) => item2.value == props.modelValue);
      return props.modelValue !== "" && props.items.length > 0 && typeof item !== "undefined" ? item.title : props.label + " \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F. ";
    });
    const clickOutside = (event) => {
      if (element.value && !element.value.contains(event.target)) {
        showData.value = false;
      }
    };
    nextTick(() => {
      (undefined).addEventListener("click", clickOutside);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "element",
        ref: element,
        class: [{ "check-disable": __props.disabled }, "position-relative"],
        style: { "cursor": "pointer" }
      }, _attrs))} data-v-15171fd6><div class="row" data-v-15171fd6><div class="col-12 px-3" data-v-15171fd6><div class="${ssrRenderClass([[{ "rounded-top border-bottom-0": showData.value }, { "rounded": !showData.value }], "card border border-light shadow-sm"])}" data-v-15171fd6><div class="card-body" style="${ssrRenderStyle(sizeComputed.value)}" data-v-15171fd6><div class="row" data-v-15171fd6><div class="col-10 d-flex align-items-center justify-content-start p-0" data-v-15171fd6><span class="${ssrRenderClass([[{ "text-dark fw-bold": __props.modelValue !== "" }, { "text-light": __props.modelValue === "" }], "font-size-16 mt-1"])}" data-v-15171fd6>${ssrInterpolate(model.value)}</span></div><div class="col-2 d-flex align-items-center justify-content-center p-0" data-v-15171fd6>`);
      _push(ssrRenderComponent(_component_font_icon, {
        name: showData.value ? "angle-up" : "angle-down",
        class: "align-middle",
        size: "15",
        type: "regular",
        color: "#7F848D"
      }, null, _parent));
      _push(`</div></div></div></div><div style="${ssrRenderStyle([
        showData.value ? null : { display: "none" },
        { "overflow-y": "scroll", "z-index": "100", "width": "98.4%" }
      ])}" class="card border border-top-0 rounded-bottom position-absolute shadow-sm select-menu border-light max-h-200-px" data-v-15171fd6><div class="card-body p-0" data-v-15171fd6><ul class="list-group p-0" data-v-15171fd6><li class="list-group-item border-0 border-bottom" data-v-15171fd6>${ssrInterpolate(__props.label)} \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F </li>`);
      if (props.items.length > 0) {
        _push(`<!--[-->`);
        ssrRenderList(props.items, (item, index) => {
          _push(`<li class="${ssrRenderClass([[{ "border-bottom": index !== props.items.length - 1 }, { "active": item.value == __props.modelValue }], "list-group-item border-0"])}" data-v-15171fd6>${ssrInterpolate(item.title)}</li>`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ul></div></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/form/dropdown.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-15171fd6"]]);

export { __nuxt_component_0 as _ };
//# sourceMappingURL=dropdown-D7c3HLvA.mjs.map
