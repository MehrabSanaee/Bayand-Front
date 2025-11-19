import { reactive, ref, unref, useSSRContext } from "vue";
import { u as useHead } from "./index-C2merokO.js";
import { b as useNuxtApp, u as useRouter, e as useAuthStore } from "../server.mjs";
import { ssrRenderComponent } from "vue/server-renderer";
import Step1 from "./step1-DgH2batx.js";
import _sfc_main$1 from "./step2-CRzNOz1V.js";
import _sfc_main$2 from "./step3-DQP-pBuo.js";
import _sfc_main$3 from "./step4-DXd3c0BH.js";
import _sfc_main$4 from "./step5-NnWE41V-.js";
import _sfc_main$5 from "./step6-BEJ7Ctzi.js";
import Step7 from "./step7-BNvG5FBv.js";
import Step8 from "./step8-Dic1LWM0.js";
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
import "./fetch-BlnRqqwB.js";
import "./addCard-wZEmVJ6n.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@lottiefiles/dotlottie-vue";
import "./range-PLd54eOe.js";
import "bootstrap";
import "./fileUpload-BO6Udtut.js";
import "ldrs";
import "moment-jalaali";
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
        _push(ssrRenderComponent(Step1, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(meta).step === 2 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(_sfc_main$1, {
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
      if (unref(meta).step === 7 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(Step7, {
          data: __props.data,
          meta: unref(meta),
          onChangeStep: changeStep
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(meta).step === 8 && unref(meta).step >= unref(currentStep)) {
        _push(ssrRenderComponent(Step8, {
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=desktop-DxwXDYi5.js.map
