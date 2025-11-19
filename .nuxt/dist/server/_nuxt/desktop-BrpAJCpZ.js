import { reactive, ref, unref, useSSRContext } from "vue";
import { u as useHead } from "./index-C2merokO.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore } from "../server.mjs";
import { ssrRenderComponent } from "vue/server-renderer";
import _sfc_main$1 from "./step1-D3HwwWMr.js";
import Step2 from "./step2-C-YwKEL0.js";
import _sfc_main$2 from "./step3-DF4aRwAc.js";
import _sfc_main$3 from "./step4-TAMjVnKh.js";
import _sfc_main$4 from "./step5-YPewDHSH.js";
import _sfc_main$5 from "./step6-BJSb13lI.js";
import "@unhead/shared";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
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
import "./fontIcon-BeCvtKS8.js";
import "./range-PLd54eOe.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fetch-BlnRqqwB.js";
import "./addCard-vouWxadL.js";
import "./fileUpload-BO6Udtut.js";
import "ldrs";
const _sfc_main = {
  __name: "desktop",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    const meta = reactive({
      step: 1,
      images: []
    });
    useHead({
      title: "درخواست وام"
    });
    useNuxtApp();
    useRouter();
    const currentStep = ref(1);
    useAuthStore();
    const changeStep = (step) => {
      if (step >= currentStep.value) {
        meta.step = step;
      } else {
        console.warn("دسترسی به این مرحله امکان پذیر نیست.");
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      if (unref(meta).step === 1 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(_sfc_main$1, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(meta).step === 2 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(Step2, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(meta).step === 3 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(_sfc_main$2, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(meta).step === 4 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(_sfc_main$3, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(meta).step === 5 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(_sfc_main$4, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(meta).step === 6 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(_sfc_main$5, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/create/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=desktop-BrpAJCpZ.js.map
