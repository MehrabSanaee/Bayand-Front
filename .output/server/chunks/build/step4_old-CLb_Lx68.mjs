import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { ref, computed, unref, useSSRContext } from 'vue';
import { l as useRoute, e as useAuthStore } from './server.mjs';
import { ssrRenderStyle, ssrRenderClass, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
import '@unhead/shared';
import 'vue-router';
import 'axios';

const _sfc_main = {
  __name: "step4_old",
  __ssrInlineRender: true,
  props: {
    data: Object,
    meta: Object
  },
  emits: ["changeStep"],
  setup(__props, { emit: __emit }) {
    const isAgreed = ref(false);
    const route = useRoute();
    useAuthStore();
    ref(route.query.id);
    ref(0);
    ref([]);
    ref(false);
    ref(false);
    const isLoading = ref(false);
    ref("");
    const showOtpModal = ref(false);
    const otp = ref({
      codeArray: ["", "", "", "", ""]
    });
    const isOtpComplete = computed(() => {
      return otp.value.codeArray.every((code) => code !== "");
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      _push(`<!--[--><div class="row" data-v-4cd076d2>`);
      if (unref(isLoading)) {
        _push(`<div class="d-flex justify-content-center align-items-center" style="${ssrRenderStyle({ "min-height": "450px" })}" data-v-4cd076d2><span class="loader" data-v-4cd076d2></span></div>`);
      } else {
        _push(`<div class="col-sm-5" data-v-4cd076d2><div class="row" data-v-4cd076d2><div class="col-sm-11 my-2 mx-auto" data-v-4cd076d2><div class="row" data-v-4cd076d2><div class="col px-1" data-v-4cd076d2><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 1 }, { "btn-outline-light bg-white": __props.meta.step != 1 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-4cd076d2>`);
        if (__props.meta.step == 1) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 1- \u062F\u0631\u062E\u0648\u0627\u0633\u062A </button></div><div class="col px-1" data-v-4cd076d2><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 2 }, { "btn-outline-light bg-white": __props.meta.step != 2 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-4cd076d2>`);
        if (__props.meta.step == 2) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 2 - \u067E\u0631\u0648\u0646\u062F\u0647 </button></div><div class="col px-1" data-v-4cd076d2><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 4 }, { "btn-outline-light bg-white": __props.meta.step != 4 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-4cd076d2>`);
        if (__props.meta.step == 4) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 3 - \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC </button></div><div class="col px-1" data-v-4cd076d2><button style="${ssrRenderStyle({ "height": "100% !important", "line-height": "1" })}" class="${ssrRenderClass([[{ "btn-outline-primary bg-primary-subtle": __props.meta.step == 5 }, { "btn-outline-light bg-white": __props.meta.step != 5 }], "btn border-1 mx-1 btn-sm font-size-8 h-100 w-100"])}" data-v-4cd076d2>`);
        if (__props.meta.step == 5) {
          _push(ssrRenderComponent(_component_font_icon, {
            color: "#3022BB",
            name: "check-circle",
            size: "20"
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(` 4 - \u062B\u0628\u062A </button></div></div></div><div class="col-sm-12 my-2" data-v-4cd076d2><div class="card" data-v-4cd076d2><div class="card-header py-3 d-flex align-items-center justify-content-between" data-v-4cd076d2><h5 class="fw-bold" data-v-4cd076d2>\u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC</h5></div><div class="card-body" data-v-4cd076d2><div class="row" data-v-4cd076d2><div class="col-sm-12" data-v-4cd076d2><div class="alert alert-info border-0 d-flex align-items-start justify-content-center p-4" role="alert" data-v-4cd076d2>`);
        _push(ssrRenderComponent(_component_font_icon, {
          color: "#03A9F4",
          name: "info-circle",
          size: "25",
          type: "regular"
        }, null, _parent));
        _push(`<span class="px-3 font-size-14" style="${ssrRenderStyle({ "text-align": "justify" })}" data-v-4cd076d2>\u0644\u0637\u0641\u0627\u064B \u0642\u0628\u0644 \u0627\u0632 \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC\u060C \u0628\u0647 \u0646\u06A9\u0627\u062A \u0632\u06CC\u0631 \u062A\u0648\u062C\u0647 \u0641\u0631\u0645\u0627\u06CC\u06CC\u062F: <br data-v-4cd076d2><br data-v-4cd076d2><ul class="font-size-13" style="${ssrRenderStyle({ "padding": "0" })}" data-v-4cd076d2><li data-v-4cd076d2> \u062F\u0631 \u0627\u062F\u0627\u0645\u0647 \u06A9\u062F\u06CC \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 \u0645\u0648\u0628\u0627\u06CC\u0644 \u0634\u0645\u0627 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC \u0634\u0648\u062F \u06A9\u0647 \u0628\u0627\u06CC\u062F \u0622\u0646 \u0631\u0627 \u0648\u0627\u0631\u062F \u0646\u0645\u0627\u06CC\u06CC\u062F. </li><li data-v-4cd076d2>\u0627\u0639\u0637\u0627\u06CC \u062A\u0633\u0647\u06CC\u0644\u0627\u062A \u0628\u0647 \u0627\u0641\u0631\u0627\u062F\u06CC \u06A9\u0647 \u062F\u0627\u0631\u0627\u06CC \u0627\u0642\u0633\u0627\u0637 \u0645\u0639\u0648\u0642 \u0648 \u06CC\u0627 \u0686\u06A9 \u0628\u0631\u06AF\u0634\u062A\u06CC \u062F\u0631 \u0633\u0627\u0645\u0627\u0646\u0647 \u0628\u0627\u0646\u06A9\u06CC \u06A9\u0634\u0648\u0631 \u0628\u0627\u0634\u0646\u062F\u060C \u0645\u0642\u062F\u0648\u0631 \u0646\u062E\u0648\u0627\u0647\u062F \u0628\u0648\u062F.</li><li data-v-4cd076d2>\u0627\u06AF\u0631 \u0641\u0631\u0627\u06CC\u0646\u062F \u0627\u0631\u0633\u0627\u0644 \u0645\u062F\u0627\u0631\u06A9 \u062A\u0648\u0633\u0637 \u0645\u062A\u0642\u0627\u0636\u06CC \u0628\u06CC\u0634 \u0627\u0632 30 \u0631\u0648\u0632 \u0628\u0647 \u0637\u0648\u0644 \u0627\u0646\u062C\u0627\u0645\u062F \u0646\u06CC\u0627\u0632\u0645\u0646\u062F \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0645\u062C\u062F\u062F \u0645\u06CC \u0628\u0627\u0634\u062F.</li></ul></span></div></div><div class="col-sm-12 d-flex align-items-center justify-content-start" data-v-4cd076d2><input${ssrIncludeBooleanAttr(Array.isArray(unref(isAgreed)) ? ssrLooseContain(unref(isAgreed), null) : unref(isAgreed)) ? " checked" : ""} type="checkbox" class="form-check-input mx-1" data-v-4cd076d2><label for="" class="font-size-12 mx-1" data-v-4cd076d2>\u062A\u0645\u0627\u0645\u06CC <a href="https://bayand.ir/terms" target="_blank" class="text-info" data-v-4cd076d2>\u0634\u0631\u0627\u06CC\u0637 \u0648 \u0636\u0648\u0627\u0628\u0637</a> \u0633\u0627\u0645\u0627\u0646\u0647 \u0631\u0627 \u0645\u0637\u0627\u0644\u0639\u0647 \u0646\u0645\u0648\u062F\u0647 \u0648 \u0628\u0627 \u0622\u0646\u0647\u0627 \u0645\u0648\u0627\u0641\u0642\u0645.</label></div><div class="col-sm-12 my-2" data-v-4cd076d2><div class="col-sm-12 my-2" data-v-4cd076d2><button${ssrIncludeBooleanAttr(!unref(isAgreed)) ? " disabled" : ""} class="btn btn-primary btn-lg py-2 d-block w-100 font-size-14" data-v-4cd076d2>\u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC </button></div></div></div></div></div></div></div></div>`);
      }
      _push(`</div><div class="${ssrRenderClass([{ "show d-block": unref(showOtpModal) }, "modal fade"])}" tabindex="-1" role="dialog" data-v-4cd076d2><div class="modal-dialog modal-dialog-centered" role="document" data-v-4cd076d2><div class="modal-content" data-v-4cd076d2><div class="modal-header" data-v-4cd076d2><h5 class="modal-title" data-v-4cd076d2>\u06A9\u062F \u062A\u0627\u06CC\u06CC\u062F \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC</h5></div><div class="modal-body" data-v-4cd076d2><div class="row" data-v-4cd076d2><div class="col-sm-12 d-flex align-items-center justify-content-center" data-v-4cd076d2><label class="my-2 my-3" for="number1" data-v-4cd076d2><span data-v-4cd076d2>\u06A9\u062F \u0627\u0631\u0633\u0627\u0644 \u0634\u062F\u0647 \u0628\u0647 \u0634\u0645\u0627\u0631\u0647 \u0645\u0648\u0628\u0627\u06CC\u0644 \u062E\u0648\u062F \u0631\u0627 \u062C\u0647\u062A \u0627\u0639\u062A\u0628\u0627\u0631 \u0633\u0646\u062C\u06CC \u0648\u0627\u0631\u062F \u0646\u0645\u0627\u06CC\u06CC\u062F</span></label></div><div class="col-sm-12 m-auto" data-v-4cd076d2><div class="row" style="${ssrRenderStyle({ "direction": "ltr" })}" data-v-4cd076d2><div class="col p-0 d-flex align-items-center justify-content-center" data-v-4cd076d2><input id="number1"${ssrRenderAttr("value", unref(otp).codeArray[0])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number" data-v-4cd076d2></div><div class="col p-0 d-flex align-items-center justify-content-center" data-v-4cd076d2><input id="number2"${ssrRenderAttr("value", unref(otp).codeArray[1])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number" data-v-4cd076d2></div><div class="col p-0 d-flex align-items-center justify-content-center" data-v-4cd076d2><input id="number3"${ssrRenderAttr("value", unref(otp).codeArray[2])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number" data-v-4cd076d2></div><div class="col p-0 d-flex align-items-center justify-content-center" data-v-4cd076d2><input id="number4"${ssrRenderAttr("value", unref(otp).codeArray[3])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number" data-v-4cd076d2></div><div class="col px-2 d-flex align-items-center justify-content-center" data-v-4cd076d2><input id="number5"${ssrRenderAttr("value", unref(otp).codeArray[4])} autocomplete="off" class="form-control py-2 text-center font-size-30 w-70-px" maxlength="1" type="number" data-v-4cd076d2></div></div></div></div></div><div class="modal-footer" data-v-4cd076d2><button type="button" class="btn btn-primary"${ssrIncludeBooleanAttr(!unref(isOtpComplete)) ? " disabled" : ""} data-v-4cd076d2> \u062A\u0627\u06CC\u06CC\u062F </button></div></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/request/balon/includes/steps/step4_old.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const step4_old = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4cd076d2"]]);

export { step4_old as default };
//# sourceMappingURL=step4_old-CLb_Lx68.mjs.map
