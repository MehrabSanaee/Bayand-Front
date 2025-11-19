import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_0 } from './dropdown-D7c3HLvA.mjs';
import { u as useProvincesStore, _ as __nuxt_component_2 } from './provinces-udkn8CnX.mjs';
import { ref, reactive, unref, mergeProps, useSSRContext } from 'vue';
import { e as useAuthStore } from './server.mjs';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
  __name: "address",
  __ssrInlineRender: true,
  emits: ["send"],
  setup(__props, { emit: __emit }) {
    const showModal = ref(true);
    const provinces = new useProvincesStore();
    useAuthStore();
    const data = reactive({
      provinces: provinces.provinces,
      form: {
        province_id: "",
        city: "",
        postal_code: "",
        address: "",
        plack: "",
        vahed: ""
      },
      error: false
    });
    const validatePostalCode = (event) => {
      data.form.postal_code = event.target.value.replace(/\D/g, "").substring(0, 10);
    };
    const validateNumberField = (field, event) => {
      data.form[field] = event.target.value.replace(/\D/g, "").substring(0, 5);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_form_dropdown = __nuxt_component_0;
      const _component_form_input = __nuxt_component_2;
      if (unref(showModal)) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          id: "addressModal",
          "aria-hidden": "true",
          "aria-labelledby": "addressModalLabel",
          class: "modal fade",
          tabindex: "-1"
        }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content shadow-sm border-0"><div class="modal-header border-0 d-flex align-items-center justify-content-between"><h6 id="addressModalLabel" class="modal-title fw-bold">\u0627\u0641\u0632\u0648\u062F\u0646 \u0622\u062F\u0631\u0633 \u0645\u062D\u0644 \u0633\u06A9\u0648\u0646\u062A</h6>`);
        _push(ssrRenderComponent(_component_font_icon, {
          "aria-label": "Close",
          color: "#837AD6",
          "data-bs-dismiss": "modal",
          name: "times-circle",
          size: "30",
          type: "regular"
        }, null, _parent));
        _push(`</div><div class="modal-body"><div class="row"><div class="col-sm-6 my-2"><div class="form-group"><label for="province_id" class="mx-2 mb-1 fw-bold">\u0627\u0633\u062A\u0627\u0646<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_dropdown, {
          size: "sm",
          modelValue: unref(data).form.province_id,
          "onUpdate:modelValue": ($event) => unref(data).form.province_id = $event,
          items: unref(data).provinces,
          label: "\u0627\u0633\u062A\u0627\u0646"
        }, null, _parent));
        _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="city_id" class="mx-2 mb-1 fw-bold">\u0634\u0647\u0631<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "city",
          modelValue: unref(data).form.city,
          "onUpdate:modelValue": ($event) => unref(data).form.city = $event,
          placeholder: "\u0646\u0627\u0645 \u0634\u0647\u0631 \u062E\u0648\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F"
        }, null, _parent));
        _push(`</div></div><div class="col-sm-12 my-2"><div class="form-group"><label for="postal_code" class="mx-2 mb-1 fw-bold">\u06A9\u062F \u067E\u0633\u062A\u06CC<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "postal_code",
          modelValue: unref(data).form.postal_code,
          "onUpdate:modelValue": ($event) => unref(data).form.postal_code = $event,
          placeholder: "\u06A9\u062F \u067E\u0633\u062A\u06CC \u062E\u0648\u062F \u0631\u0627 \u0628\u0647 \u0635\u0648\u0631\u062A \u062F\u0642\u06CC\u0642 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.",
          onInput: validatePostalCode
        }, null, _parent));
        _push(`</div></div><div class="col-sm-12 my-2"><div class="form-group"><label for="address" class="mx-2 mb-1 fw-bold">\u0622\u062F\u0631\u0633<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "address",
          modelValue: unref(data).form.address,
          "onUpdate:modelValue": ($event) => unref(data).form.address = $event,
          placeholder: "\u0622\u062F\u0631\u0633 \u062E\u0648\u062F \u0631\u0627 \u0628\u0647 \u0635\u0648\u0631\u062A \u062F\u0642\u06CC\u0642 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F."
        }, null, _parent));
        _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="plack" class="mx-2 mb-1 fw-bold">\u067E\u0644\u0627\u06A9<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "plack",
          modelValue: unref(data).form.plack,
          "onUpdate:modelValue": ($event) => unref(data).form.plack = $event,
          placeholder: "1",
          onInput: ($event) => validateNumberField("plack", $event)
        }, null, _parent));
        _push(`</div></div><div class="col-sm-6 my-2"><div class="form-group"><label for="vahed" class="mx-2 mb-1 fw-bold">\u0648\u0627\u062D\u062F<span class="text-danger">*</span></label>`);
        _push(ssrRenderComponent(_component_form_input, {
          size: "sm",
          id: "vahed",
          modelValue: unref(data).form.vahed,
          "onUpdate:modelValue": ($event) => unref(data).form.vahed = $event,
          placeholder: "1",
          onInput: ($event) => validateNumberField("vahed", $event)
        }, null, _parent));
        _push(`</div></div>`);
        if (unref(data).error === true) {
          _push(`<div class="col-sm-12"><span class="invalid-feedback text-justify d-block"><i class="fa fa-info-circle"></i> \u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u062A\u0645\u0627\u0645\u06CC \u0641\u06CC\u0644\u062F \u0647\u0627 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A </span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="col-sm-12 my-2"><button class="btn btn-primary btn-lg d-block w-100 font-size-14"> \u0627\u0641\u0632\u0648\u062F\u0646 </button></div></div></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/edit/includes/modal/address.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};

export { _sfc_main as default };
//# sourceMappingURL=address-AId4RkVv.mjs.map
