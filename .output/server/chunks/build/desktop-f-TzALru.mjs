import { _ as _sfc_main$1 } from './fontIcon-BeCvtKS8.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DRGY1ko4.mjs';
import { e as useAuthStore } from './server.mjs';
import { ref, computed, mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { useRouter } from 'vue-router';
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
import 'axios';

const _sfc_main = {
  __name: "desktop",
  __ssrInlineRender: true,
  props: {
    data: Object
  },
  setup(__props) {
    useAuthStore();
    useRouter();
    const isSubmitting = ref(false);
    const showAlert = ref(false);
    const alertMessage = ref("");
    const alertType = ref("");
    const alertClass = computed(() => ({
      "alert-success": alertType.value === "success",
      "alert-danger": alertType.value === "danger",
      "d-flex justify-content-between align-items-center": true
    }));
    const alertIcon = computed(
      () => alertType.value === "success" ? "check-circle" : "times-circle"
    );
    const alertIconColor = computed(
      () => alertType.value === "success" ? "#28a745" : "#dc3545"
    );
    const formData = ref({
      storeName: "",
      agentName: "",
      agentPosition: "",
      contactNumber: "",
      email: "",
      storeField: "",
      storeAddress: "",
      description: ""
    });
    const errors = ref({
      storeName: "",
      agentName: "",
      agentPosition: "",
      contactNumber: "",
      storeField: "",
      description: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_font_icon = _sfc_main$1;
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container" }, _attrs))} data-v-2d7f28a4><div class="mx-5" data-v-2d7f28a4>`);
      if (showAlert.value) {
        _push(`<div class="${ssrRenderClass([alertClass.value, "alert"])}" role="alert" data-v-2d7f28a4><div class="d-flex align-items-center" data-v-2d7f28a4>`);
        _push(ssrRenderComponent(_component_font_icon, {
          name: alertIcon.value,
          size: "24",
          color: alertIconColor.value
        }, null, _parent));
        _push(`<span class="me-2" data-v-2d7f28a4>${ssrInterpolate(alertMessage.value)}</span></div><button type="button" class="btn-close" data-v-2d7f28a4></button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="row mb-3" data-v-2d7f28a4><div class="col-12 d-flex justify-content-end align-items-center" data-v-2d7f28a4><div class="d-flex align-items-center justify-content-center" data-v-2d7f28a4>`);
      _push(ssrRenderComponent(_component_nuxt_link, {
        to: "/account",
        class: "text-primary fs-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_font_icon, {
              color: "#3022BB",
              name: "angle-right-circle",
              size: "20",
              type: "regular"
            }, null, _parent2, _scopeId));
            _push2(` \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062E\u0627\u0646\u0647`);
          } else {
            return [
              createVNode(_component_font_icon, {
                color: "#3022BB",
                name: "angle-right-circle",
                size: "20",
                type: "regular"
              }),
              createTextVNode(" \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u062E\u0627\u0646\u0647")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="rounded" style="${ssrRenderStyle({ "border": "1px solid #e3e6ff" })}" data-v-2d7f28a4><div class="bg-info-subtle p-3" data-v-2d7f28a4><h5 class="mb-0 fw-bold" data-v-2d7f28a4>\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u062B\u0628\u062A \u0641\u0631\u0648\u0634\u06AF\u0627\u0647</h5></div><form data-v-2d7f28a4><div class="row g-3 mt-1 px-4" data-v-2d7f28a4><div class="col-md-3" data-v-2d7f28a4><label for="storeName" class="form-label" data-v-2d7f28a4>\u0646\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 *</label><input type="text" id="storeName"${ssrRenderAttr("value", formData.value.storeName)} class="${ssrRenderClass([{ "is-invalid": errors.value.storeName }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.storeName) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.storeName)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-3" data-v-2d7f28a4><label for="agentName" class="form-label" data-v-2d7f28a4>\u0646\u0627\u0645 \u0646\u0645\u0627\u06CC\u0646\u062F\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 *</label><input type="text" id="agentName"${ssrRenderAttr("value", formData.value.agentName)} class="${ssrRenderClass([{ "is-invalid": errors.value.agentName }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.agentName) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.agentName)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-3" data-v-2d7f28a4><label for="agentPosition" class="form-label" data-v-2d7f28a4>\u0633\u0645\u062A \u0646\u0645\u0627\u06CC\u0646\u062F\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 *</label><input type="text" id="agentPosition"${ssrRenderAttr("value", formData.value.agentPosition)} class="${ssrRenderClass([{ "is-invalid": errors.value.agentPosition }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.agentPosition) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.agentPosition)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="col-md-3" data-v-2d7f28a4><label for="contactNumber" class="form-label" data-v-2d7f28a4>\u0634\u0645\u0627\u0631\u0647 \u062A\u0645\u0627\u0633 \u0646\u0645\u0627\u06CC\u0646\u062F\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 *</label><input type="text" id="contactNumber"${ssrRenderAttr("value", formData.value.contactNumber)} class="${ssrRenderClass([{ "is-invalid": errors.value.contactNumber }, "form-control py-3 border border-1"])}" maxlength="11" placeholder="09123456789" data-v-2d7f28a4>`);
      if (errors.value.contactNumber) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.contactNumber)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="row g-3 mt-1 px-4" data-v-2d7f28a4><div class="col-md-6" data-v-2d7f28a4><label for="email" class="form-label" data-v-2d7f28a4>\u0627\u06CC\u0645\u06CC\u0644</label><input type="email" class="form-control py-3 border border-1 text-start" id="email" placeholder="LandTech@example.com"${ssrRenderAttr("value", formData.value.email)} data-v-2d7f28a4></div><div class="col-md-6" data-v-2d7f28a4><label for="storeField" class="form-label" data-v-2d7f28a4>\u062D\u0648\u0632\u0647 \u0641\u0639\u0627\u0644\u06CC\u062A \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 *</label><input type="text" id="storeField"${ssrRenderAttr("value", formData.value.storeField)} class="${ssrRenderClass([{ "is-invalid": errors.value.storeField }, "form-control py-3 border border-1"])}" data-v-2d7f28a4>`);
      if (errors.value.storeField) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.storeField)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="row g-3 mt-1 px-4" data-v-2d7f28a4><div class="col-12" data-v-2d7f28a4><label for="storeAddress" class="form-label" data-v-2d7f28a4>\u0622\u062F\u0631\u0633 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647</label><input type="text" class="form-control py-3 border border-1" id="storeAddress" placeholder="\u0622\u062F\u0631\u0633"${ssrRenderAttr("value", formData.value.storeAddress)} data-v-2d7f28a4></div></div><div class="row g-3 mt-3 px-4" data-v-2d7f28a4><div class="col-12" data-v-2d7f28a4><label for="description" class="form-label" data-v-2d7f28a4>\u062A\u0648\u0636\u06CC\u062D\u0627\u062A *</label><textarea id="description" rows="3" class="${ssrRenderClass([{ "is-invalid": errors.value.description }, "form-control border border-1"])}" data-v-2d7f28a4>${ssrInterpolate(formData.value.description)}</textarea>`);
      if (errors.value.description) {
        _push(`<div class="invalid-feedback" data-v-2d7f28a4>${ssrInterpolate(errors.value.description)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mt-4 mb-4 px-4" data-v-2d7f28a4><button type="submit" class="btn btn-primary py-2 d-block w-100"${ssrIncludeBooleanAttr(isSubmitting.value) ? " disabled" : ""} data-v-2d7f28a4>${ssrInterpolate(isSubmitting.value ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644..." : "\u062B\u0628\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A")}</button></div></form></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/create/includes/desktop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : undefined;
};
const desktop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2d7f28a4"]]);

export { desktop as default };
//# sourceMappingURL=desktop-f-TzALru.mjs.map
