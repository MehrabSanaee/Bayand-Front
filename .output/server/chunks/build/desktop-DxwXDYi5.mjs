import { reactive, ref, unref, useSSRContext } from 'vue';
import { u as useHead } from './index-C2merokO.mjs';
import { b as useNuxtApp, u as useRouter, e as useAuthStore } from './server.mjs';
import { ssrRenderComponent } from 'vue/server-renderer';
import Step1 from './step1-DgH2batx.mjs';
import _sfc_main$1 from './step2-CRzNOz1V.mjs';
import _sfc_main$2 from './step3-DQP-pBuo.mjs';
import _sfc_main$3 from './step4-DXd3c0BH.mjs';
import _sfc_main$4 from './step5-NnWE41V-.mjs';
import _sfc_main$5 from './step6-BEJ7Ctzi.mjs';
import Step7 from './step7-BNvG5FBv.mjs';
import Step8 from './step8-Dic1LWM0.mjs';
import '@unhead/shared';
import '../runtime.mjs';
import 'node:http';
import 'node:https';
import 'node:fs';
import 'node:path';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import 'vue-router';
import 'axios';
import './fontIcon-BeCvtKS8.mjs';
import './fetch-BlnRqqwB.mjs';
import './addCard-wZEmVJ6n.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '@lottiefiles/dotlottie-vue';
import './range-PLd54eOe.mjs';
import './fileUpload-BO6Udtut.mjs';
import 'ldrs';
import 'moment-jalaali';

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
      title: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0648\u0627\u0645"
    });
    useNuxtApp();
    useRouter();
    const currentStep = ref(1);
    useAuthStore();
    const changeStep = (step) => {
      if (step >= currentStep.value) {
        meta.step = step;
      } else {
        console.warn("\u062F\u0633\u062A\u0631\u0633\u06CC \u0628\u0647 \u0627\u06CC\u0646 \u0645\u0631\u062D\u0644\u0647 \u0627\u0645\u06A9\u0627\u0646 \u067E\u0630\u06CC\u0631 \u0646\u06CC\u0633\u062A.");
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
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=desktop-DxwXDYi5.mjs.map
