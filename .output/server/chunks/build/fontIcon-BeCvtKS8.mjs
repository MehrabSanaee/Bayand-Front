import { useSSRContext, reactive, watch, unref } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';

const _sfc_main = {
  __name: "fontIcon",
  __ssrInlineRender: true,
  props: {
    name: {
      type: String
    },
    size: {
      type: String,
      default: "20"
    },
    color: {
      type: String,
      default: "black"
    },
    textColor: {
      type: String,
      default: "black"
    },
    type: {
      type: String,
      default: "filled"
    }
  },
  setup(__props) {
    const props = __props;
    const data = reactive({
      template: ""
    });
    const getData = () => {
      const svgFilePath = "/icons/" + props.type + "/" + props.name + ".svg";
      fetch(svgFilePath).then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.text();
      }).then((svgData) => {
        data.template = svgData.replaceAll('width="24" height="24"', 'width="' + props.size + '" height="' + props.size + '"').replaceAll('fill="black"', 'fill="' + props.color + '"');
      }).catch((error) => {
        console.error("Error fetching the SVG file:", error);
      });
    };
    getData();
    watch(() => props.color, () => {
      getData();
    });
    watch(() => props.type, () => {
      getData();
    });
    watch(() => props.size, () => {
      getData();
    });
    watch(() => props.name, (newVal) => {
      getData();
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<span${ssrRenderAttrs(_attrs)}>${(_a = unref(data).template) != null ? _a : ""}</span>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/fontIcon.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as _ };
//# sourceMappingURL=fontIcon-BeCvtKS8.mjs.map
